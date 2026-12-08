"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { addToast } from "@heroui/toast";
import { Tooltip } from "@heroui/tooltip";

import { CopyIcon, ExternalLinkIcon, SearchIcon } from "@/components/icons";
import { useTranslation } from "@/i18n/client";
import { trackQuickMenuAction, trackQuickMenuOpened } from "@/lib/analytics";

export interface QuickMenuItem {
  /** Stable id, also the analytics label. */
  id: string;
  label: string;
  icon?: ReactNode;
  /** Extra search terms: synonyms, the other language's words. */
  keywords?: string;
  /** The page or section on screen right now. */
  isCurrent?: boolean;
  /** Short text on the right, e.g. "FR" or an arrow for external links. */
  hint?: string;
  perform: () => void;
}

export interface QuickMenuGroup {
  id: string;
  heading: string;
  items: QuickMenuItem[];
}

type QuickMenuTriggerSource = "shortcut" | "context" | "button";

type QuickMenuState =
  | { mode: "palette" }
  | { mode: "context"; x: number; y: number; linkHref: string | null };

/** Window event that opens the palette (the header buttons fire it). */
export const QUICK_MENU_OPEN_EVENT = "quick-menu:open";

export function openQuickMenu() {
  window.dispatchEvent(new Event(QUICK_MENU_OPEN_EVENT));
}

const EDITABLE_SELECTOR =
  "input, textarea, select, [contenteditable='true'], [contenteditable='']";

const isEditable = (element: Element) =>
  Boolean(element.closest(EDITABLE_SELECTOR));

const hasTextSelection = () =>
  Boolean(window.getSelection()?.toString().trim());

/**
 * Another layer owns the screen: a modal or drawer (their focus traps would
 * fight the menu), the experience gate, the modern preloader or the
 * experience transition.
 */
function isScreenBusy() {
  const layers = document.querySelectorAll<HTMLElement>(
    "[role='dialog'], [aria-modal='true'], [data-preloader], [data-experience-transition]",
  );

  return Array.from(layers).some(
    (layer) =>
      !layer.closest("[data-quick-menu]") && layer.getClientRects().length > 0,
  );
}

/** Ctrl+K, or Cmd+K on Apple keyboards; by key, or by position on layouts without Latin letters. */
function isQuickMenuShortcut(event: KeyboardEvent) {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) {
    return false;
  }

  return /^[a-z]$/i.test(event.key)
    ? event.key.toLowerCase() === "k"
    : event.code === "KeyK";
}

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function filterGroups(groups: QuickMenuGroup[], query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return groups
    .map((group) => ({
      ...group,
      items: words.length
        ? group.items.filter((item) => {
            const haystack = normalize(
              `${item.label} ${item.keywords ?? ""} ${group.heading}`,
            );

            return words.every((word) => haystack.includes(word));
          })
        : group.items,
    }))
    .filter((group) => group.items.length > 0);
}

/** Copies text and confirms with a toast. */
export async function copyWithToast(
  text: string,
  successTitle: string,
  errorTitle: string,
) {
  try {
    await navigator.clipboard.writeText(text);
    addToast({ title: successTitle, color: "success", variant: "bordered" });
  } catch {
    addToast({ title: errorTitle, color: "danger", variant: "bordered" });
  }
}

const subscribeToNothing = () => () => {};

/** "⌘K" on Apple devices, "Ctrl K" elsewhere; null while server rendering. */
export function useQuickMenuShortcutLabel() {
  return useSyncExternalStore(
    subscribeToNothing,
    () =>
      /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
        ? "⌘K"
        : "Ctrl K",
    () => null,
  );
}

const useIsClient = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

/**
 * Site-wide quick access: Ctrl/Cmd+K (or the header button) opens a command
 * palette; a right-click opens the same menu at the pointer, with link
 * actions when the click lands on a link. Shift+right-click, editable fields,
 * selected text and touch long-presses keep the browser's own menu.
 *
 * Each experience mounts one instance with its own groups (classic pages or
 * modern sections). The menu portals to <body> so it stacks above both
 * layouts; only the custom cursor sits higher.
 */
export default function QuickMenu({ groups }: { groups: QuickMenuGroup[] }) {
  const { t } = useTranslation("common");
  const pathname = usePathname();
  const isClient = useIsClient();
  const reducedMotion = Boolean(useReducedMotion());
  const [state, setState] = useState<QuickMenuState | null>(null);
  const [openCount, setOpenCount] = useState(0);
  // Mirrors `state !== null` synchronously, for the window listeners.
  const isOpenRef = useRef(false);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const open = useCallback(
    (next: QuickMenuState, source: QuickMenuTriggerSource) => {
      if (!isOpenRef.current) {
        const active = document.activeElement;

        restoreFocusRef.current =
          active instanceof HTMLElement && active !== document.body
            ? active
            : null;
      }
      isOpenRef.current = true;
      setOpenCount((count) => count + 1);
      setState(next);
      trackQuickMenuOpened(source);
    },
    [],
  );

  const close = useCallback(() => {
    if (!isOpenRef.current) return;
    isOpenRef.current = false;
    setState(null);

    const previous = restoreFocusRef.current;

    restoreFocusRef.current = null;
    if (previous?.isConnected) previous.focus({ preventScroll: true });
  }, []);

  const run = useCallback(
    (item: QuickMenuItem) => {
      trackQuickMenuAction(item.id);
      // Close first: focus goes back where it was, then the action may move
      // it (a modal it opens takes it from there).
      close();
      item.perform();
    },
    [close],
  );

  // Triggers: right-click, Ctrl/Cmd+K and the header buttons.
  useEffect(() => {
    let lastPointerType = "mouse";

    const handlePointerDown = (event: PointerEvent) => {
      lastPointerType = event.pointerType || "mouse";
    };

    const handleContextMenu = (event: MouseEvent) => {
      if (event.defaultPrevented || event.shiftKey) return;

      const target = event.target instanceof Element ? event.target : null;

      if (target && isEditable(target)) return;

      // No menu inside the menu.
      if (target?.closest("[data-quick-menu]")) {
        event.preventDefault();

        return;
      }

      // Long-press on touch screens keeps its native meaning.
      if (lastPointerType === "touch" || lastPointerType === "pen") return;
      if (hasTextSelection() || isScreenBusy()) return;

      event.preventDefault();

      // The keyboard's menu key gives no pointer position: use the palette.
      if (event.clientX === 0 && event.clientY === 0) {
        open({ mode: "palette" }, "context");

        return;
      }

      const link = target?.closest<HTMLAnchorElement>("a[href]");

      open(
        {
          mode: "context",
          x: event.clientX,
          y: event.clientY,
          linkHref: link?.href ?? null,
        },
        "context",
      );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isQuickMenuShortcut(event)) return;

      if (isOpenRef.current) {
        event.preventDefault();
        close();

        return;
      }

      const target = event.target instanceof Element ? event.target : null;

      // Rich text editors use Ctrl+K for links.
      if (target && isEditable(target)) return;
      if (isScreenBusy()) return;

      event.preventDefault();
      open({ mode: "palette" }, "shortcut");
    };

    const handleOpenRequest = () => {
      if (isOpenRef.current || isScreenBusy()) return;
      open({ mode: "palette" }, "button");
    };

    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener(QUICK_MENU_OPEN_EVENT, handleOpenRequest);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener(QUICK_MENU_OPEN_EVENT, handleOpenRequest);
    };
  }, [close, open]);

  // A context menu closes like a native one: click elsewhere, wheel outside,
  // resize or leaving the window.
  const mode = state?.mode;

  useEffect(() => {
    if (mode !== "context") return;

    const isOutside = (target: EventTarget | null) =>
      !(target instanceof Element && target.closest("[data-quick-menu]"));

    const handlePointerDown = (event: PointerEvent) => {
      if (isOutside(event.target)) close();
    };
    const handleWheel = (event: WheelEvent) => {
      if (isOutside(event.target)) close();
    };

    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("resize", close);
    window.addEventListener("blur", close);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", close);
      window.removeEventListener("blur", close);
    };
  }, [close, mode]);

  // Browser back/forward while it is open.
  useEffect(() => {
    close();
  }, [close, pathname]);

  const linkGroup = useMemo<QuickMenuGroup | null>(() => {
    if (state?.mode !== "context" || !state.linkHref) return null;

    const href = state.linkHref;
    const items: QuickMenuItem[] = [];

    if (/^https?:/i.test(href)) {
      items.push({
        id: "link-new-tab",
        label: t("quickMenu.items.openInNewTab"),
        icon: <ExternalLinkIcon size={16} />,
        perform: () => window.open(href, "_blank", "noopener,noreferrer"),
      });
    }
    items.push({
      id: "link-copy",
      label: t("quickMenu.items.copyLinkAddress"),
      icon: <CopyIcon size={16} />,
      perform: () =>
        void copyWithToast(
          href.replace(/^mailto:/i, ""),
          t("quickMenu.items.copied"),
          t("quickMenu.items.copyFailed"),
        ),
    });

    return { id: "link", heading: t("quickMenu.groups.link"), items };
  }, [state, t]);

  const allGroups = useMemo(
    () => (linkGroup ? [linkGroup, ...groups] : groups),
    [groups, linkGroup],
  );

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {state ? (
        <QuickMenuLayer
          key={openCount}
          groups={allGroups}
          reducedMotion={reducedMotion}
          state={state}
          onClose={close}
          onRun={run}
        />
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

interface QuickMenuLayerProps {
  state: QuickMenuState;
  groups: QuickMenuGroup[];
  reducedMotion: boolean;
  onClose: () => void;
  onRun: (item: QuickMenuItem) => void;
}

function QuickMenuLayer({
  state,
  groups,
  reducedMotion,
  onClose,
  onRun,
}: QuickMenuLayerProps) {
  const { t } = useTranslation("common");
  const baseId = useId();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isContext = state.mode === "context";

  const visibleGroups = useMemo(
    () => filterGroups(groups, query),
    [groups, query],
  );
  const flatItems = useMemo(
    () => visibleGroups.flatMap((group) => group.items),
    [visibleGroups],
  );
  const active = Math.min(activeIndex, Math.max(flatItems.length - 1, 0));
  const optionId = (index: number) => `${baseId}-option-${index}`;
  const listId = `${baseId}-list`;

  // Context mode: open at the pointer like a native menu, flipping left or
  // up near the viewport edges. Set before paint, outside React's style prop
  // so re-renders keep it.
  useLayoutEffect(() => {
    const panel = panelRef.current;

    if (!panel || state.mode !== "context") return;

    const margin = 8;
    const width = panel.offsetWidth;
    const height = panel.offsetHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const flipX = state.x + width + margin > viewportWidth;
    const fitsBelow = state.y + height + margin <= viewportHeight;
    const fitsAbove = state.y - height - margin >= 0;
    const left = flipX ? Math.max(margin, state.x - width) : state.x;

    panel.style.left = `${left}px`;
    if (fitsBelow || !fitsAbove) {
      // Anchored by its top edge so filtering shrinks it toward the pointer.
      panel.style.top = `${
        fitsBelow ? state.y : Math.max(margin, viewportHeight - height - margin)
      }px`;
      panel.style.transformOrigin = `${flipX ? "right" : "left"} top`;
    } else {
      panel.style.bottom = `${viewportHeight - state.y}px`;
      panel.style.transformOrigin = `${flipX ? "right" : "left"} bottom`;
    }
    panel.style.visibility = "visible";
  }, [state]);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  // The wheel scrolls the list, never the page behind the menu.
  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const handleWheel = (event: WheelEvent) => {
      const list = listRef.current;

      if (list && event.target instanceof Node && list.contains(event.target)) {
        const canScrollUp = list.scrollTop > 0;
        const canScrollDown =
          list.scrollTop + list.clientHeight < list.scrollHeight - 1;

        if (
          (event.deltaY < 0 && canScrollUp) ||
          (event.deltaY > 0 && canScrollDown)
        ) {
          return;
        }
      }
      event.preventDefault();
    };

    root.addEventListener("wheel", handleWheel, { passive: false });

    return () => root.removeEventListener("wheel", handleWheel);
  }, []);

  // Keep the active option in view while moving with the keyboard.
  useEffect(() => {
    const list = listRef.current;
    const option = list?.querySelector<HTMLElement>(`[data-index="${active}"]`);

    if (!list || !option) return;

    if (active === 0) {
      list.scrollTop = 0;

      return;
    }

    const padding = 8;
    const top = option.offsetTop - padding;
    const bottom = option.offsetTop + option.offsetHeight + padding;

    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = bottom - list.clientHeight;
    }
  }, [active]);

  const move = (delta: number) => {
    if (!flatItems.length) return;
    setActiveIndex((active + delta + flatItems.length) % flatItems.length);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        move(-1);
        break;
      case "Tab":
        // Focus stays in the dialog; Tab walks the list like the arrows.
        event.preventDefault();
        move(event.shiftKey ? -1 : 1);
        break;
      case "Enter": {
        event.preventDefault();
        const item = flatItems[active];

        if (item) onRun(item);
        break;
      }
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        onClose();
        break;
    }
  };

  const panelMotion = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : isContext
      ? {
          initial: { opacity: 0, scale: 0.96 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: 0.98 },
        }
      : {
          initial: { opacity: 0, scale: 0.98, y: -8 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.98, y: -4 },
        };

  let index = -1;

  return (
    <div
      ref={rootRef}
      data-lenis-prevent
      data-quick-menu
      className={`fixed inset-0 z-[9990] ${
        isContext
          ? "pointer-events-none"
          : "flex items-start justify-center px-3 pt-[12vh]"
      }`}
    >
      {/* Pressing the backdrop closes the palette without moving focus, so
          focus returns where it was. */}
      {isContext ? null : (
        <motion.div
          aria-hidden
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(event) => event.preventDefault()}
          onPointerDown={onClose}
        />
      )}

      <motion.div
        ref={panelRef}
        {...panelMotion}
        aria-label={t("quickMenu.title")}
        aria-modal="true"
        className={`pointer-events-auto flex flex-col overflow-hidden border border-default-200 bg-content1/95 text-foreground shadow-2xl backdrop-blur-xl ${
          isContext
            ? "invisible fixed w-72 rounded-xl"
            : "relative w-full max-w-xl rounded-2xl"
        }`}
        role="dialog"
        transition={{ duration: 0.14, ease: "easeOut" }}
      >
        <div
          className={`flex items-center gap-2 border-b border-default-200 ${
            isContext ? "h-10 px-3" : "h-12 px-4"
          }`}
        >
          <SearchIcon className="h-4 w-4 shrink-0 text-default-400" />
          <input
            ref={inputRef}
            aria-activedescendant={
              flatItems.length ? optionId(active) : undefined
            }
            aria-autocomplete="list"
            aria-controls={listId}
            aria-expanded="true"
            aria-label={t("quickMenu.placeholder")}
            autoComplete="off"
            className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-default-400 ${
              isContext ? "text-sm" : "text-base"
            }`}
            placeholder={t("quickMenu.placeholder")}
            role="combobox"
            spellCheck={false}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          {isContext ? null : <Kbd>{t("quickMenu.keys.escape")}</Kbd>}
        </div>

        {/* Focus stays in the search field, which points at the active
            option (aria-activedescendant): pressing an option must not
            take focus from it. */}
        <div
          ref={listRef}
          aria-label={t("quickMenu.title")}
          className={`relative overflow-y-auto overscroll-contain p-1.5 ${
            isContext ? "max-h-[min(50vh,20rem)]" : "max-h-[min(60vh,26rem)]"
          }`}
          id={listId}
          role="listbox"
          tabIndex={-1}
          onMouseDown={(event) => event.preventDefault()}
        >
          {flatItems.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-default-500">
              {t("quickMenu.empty", { query: query.trim() })}
            </p>
          ) : (
            visibleGroups.map((group) => {
              const headingId = `${baseId}-group-${group.id}`;

              return (
                <div
                  key={group.id}
                  aria-labelledby={headingId}
                  className="pb-1"
                  role="group"
                >
                  <div
                    className="px-2.5 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wider text-default-400"
                    id={headingId}
                    role="presentation"
                  >
                    {group.heading}
                  </div>
                  {group.items.map((item) => {
                    index += 1;
                    const itemIndex = index;
                    const isActive = itemIndex === active;

                    return (
                      // Keyboard selection happens in the search field
                      // (arrows, Enter), not on the options themselves.
                      // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                      <div
                        key={item.id}
                        aria-current={item.isCurrent ? "true" : undefined}
                        aria-selected={isActive}
                        className={`flex cursor-pointer select-none items-center gap-3 rounded-lg px-2.5 text-sm transition-colors ${
                          isContext ? "py-1.5" : "py-2"
                        } ${
                          isActive
                            ? "bg-default-100 text-foreground"
                            : "text-default-700"
                        }`}
                        data-index={itemIndex}
                        id={optionId(itemIndex)}
                        role="option"
                        tabIndex={-1}
                        onClick={() => onRun(item)}
                        onPointerMove={() => {
                          if (itemIndex !== active) setActiveIndex(itemIndex);
                        }}
                      >
                        <span
                          aria-hidden
                          className={`flex shrink-0 items-center justify-center rounded-md border border-default-200 bg-default-50 text-default-500 [&_svg]:h-4 [&_svg]:w-4 ${
                            isContext ? "h-6 w-6 text-xs" : "h-7 w-7 text-sm"
                          }`}
                        >
                          {item.icon}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          {item.label}
                        </span>
                        {item.isCurrent ? (
                          <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary-600">
                            {t("quickMenu.current")}
                          </span>
                        ) : null}
                        {item.hint ? (
                          <span className="text-xs text-default-400">
                            {item.hint}
                          </span>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div
          className={`flex items-center gap-3 border-t border-default-200 text-[11px] text-default-400 ${
            isContext ? "px-3 py-1.5" : "px-4 py-2"
          }`}
        >
          {isContext ? (
            <span>{t("quickMenu.hints.browserMenu")}</span>
          ) : (
            <>
              <span className="flex items-center gap-1">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
                {t("quickMenu.hints.navigate")}
              </span>
              <span className="flex items-center gap-1">
                <Kbd>↵</Kbd>
                {t("quickMenu.hints.select")}
              </span>
              <span className="flex items-center gap-1">
                <Kbd>{t("quickMenu.keys.escape")}</Kbd>
                {t("quickMenu.hints.close")}
              </span>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-default-200 bg-default-100 px-1.5 py-px font-sans text-[10px] font-medium text-default-500">
      {children}
    </kbd>
  );
}

/**
 * Header button for the quick menu. "classic" matches the HeroUI icon
 * buttons of the classic navbar; "modern" the outlined pills of the modern
 * nav, with the shortcut shown.
 */
export function QuickMenuTrigger({
  appearance,
  className,
}: {
  appearance: "classic" | "modern";
  className?: string;
}) {
  const { t } = useTranslation("common");
  const shortcut = useQuickMenuShortcutLabel();
  const label = shortcut
    ? `${t("quickMenu.trigger")} (${shortcut})`
    : t("quickMenu.trigger");

  if (appearance === "modern") {
    return (
      <button
        aria-keyshortcuts="Control+K Meta+K"
        aria-label={label}
        className={`items-center gap-2 rounded-full border border-zinc-600 px-3 py-1.5 text-xs font-medium text-current transition-colors hover:border-current ${className ?? ""}`}
        type="button"
        onClick={openQuickMenu}
      >
        <SearchIcon className="h-3.5 w-3.5" />
        {shortcut ? <span className="text-default-500">{shortcut}</span> : null}
      </button>
    );
  }

  return (
    <Tooltip closeDelay={0} content={label}>
      <button
        aria-keyshortcuts="Control+K Meta+K"
        aria-label={label}
        className={`flex h-9 w-9 items-center justify-center rounded-full text-default-500 transition-colors hover:bg-default-100 hover:text-foreground ${className ?? ""}`}
        type="button"
        onClick={openQuickMenu}
      >
        <SearchIcon className="h-[18px] w-[18px]" />
      </button>
    </Tooltip>
  );
}
