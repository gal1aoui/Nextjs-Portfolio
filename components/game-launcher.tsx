"use client";

import { ComponentType, useEffect, useState } from "react";
import { Tooltip } from "@heroui/tooltip";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/i18n/client";
import { trackGameOpened } from "@/lib/analytics";

type GameClientComponent = ComponentType<{
  onClose: () => void;
}>;

/**
 * True while an element marked `data-floating-avoid` (a form, the
 * estimator) reaches the bottom of the screen, where the pill floats: the
 * pill steps aside instead of covering that element's buttons.
 */
function useFloatingAvoidance(pathname: string | null) {
  const [isCovering, setIsCovering] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setIsCovering(visible.size > 0);
      },
      // Only the bottom 15% of the screen counts.
      { rootMargin: "-85% 0px 0px 0px" },
    );
    const observeAll = () =>
      document
        .querySelectorAll("[data-floating-avoid]")
        .forEach((element) => observer.observe(element));

    observeAll();
    // Streamed or late content: look once more after the page settles.
    const retry = window.setTimeout(observeAll, 800);

    return () => {
      window.clearTimeout(retry);
      observer.disconnect();
      setIsCovering(false);
    };
  }, [pathname]);

  return isCovering;
}

export default function GameLauncher() {
  const { t } = useTranslation("common");
  const [isLoading, setIsLoading] = useState(false);
  const [GameClientComponent, setGameClientComponent] =
    useState<GameClientComponent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  const isCovering = useFloatingAvoidance(pathname);

  const handleOpen = async () => {
    if (GameClientComponent) {
      trackGameOpened();
      setIsVisible(true);

      return;
    }

    setIsLoading(true);

    try {
      const gameClientModule = await import("./game-client");

      setGameClientComponent(() => gameClientModule.default);
      trackGameOpened();
      setIsVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (isVisible && GameClientComponent) {
    return (
      <GameClientComponent
        onClose={() => {
          setIsVisible(false);
        }}
      />
    );
  }

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 transition-[opacity,transform,visibility] duration-300 motion-reduce:transition-none ${
        isCovering ? "invisible translate-y-4 opacity-0" : ""
      }`}
    >
      <Tooltip closeDelay={2000} content={t("game.tooltip")}>
        <Button
          isDisabled={isLoading}
          radius="full"
          size="md"
          onPress={handleOpen}
        >
          {isLoading ? t("game.loading") : t("game.play")}
        </Button>
      </Tooltip>
    </div>
  );
}
