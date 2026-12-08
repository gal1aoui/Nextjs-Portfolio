"use client";

import { ComponentType, useCallback, useEffect, useRef, useState } from "react";
import { Tooltip } from "@heroui/tooltip";

import { BotIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/i18n/client";

import { QA_OPEN_EVENT } from "./qa-events";

type QuestionAnswerDrawerComponent = ComponentType<{
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}>;

export default function QuestionAndAnswer({ variant }: { variant?: boolean }) {
  const { t } = useTranslation("common");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [DrawerComponent, setDrawerComponent] =
    useState<QuestionAnswerDrawerComponent | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleOpen = useCallback(async () => {
    if (DrawerComponent) {
      setIsOpen(true);

      return;
    }

    setIsLoading(true);

    try {
      const questionAnswerDrawerModule = await import(
        "./question-answer-drawer"
      );

      setDrawerComponent(() => questionAnswerDrawerModule.default);
      setIsOpen(true);
    } finally {
      setIsLoading(false);
    }
  }, [DrawerComponent]);

  // Opened from elsewhere (the quick menu). The header renders this button
  // twice (desktop and mobile layouts); only the visible one responds.
  useEffect(() => {
    const handleOpenRequest = () => {
      if (!buttonRef.current?.getClientRects().length) return;
      void handleOpen();
    };

    window.addEventListener(QA_OPEN_EVENT, handleOpenRequest);

    return () => window.removeEventListener(QA_OPEN_EVENT, handleOpenRequest);
  }, [handleOpen]);

  return (
    <>
      <Tooltip closeDelay={2000} content={t("qa.tooltip")}>
        <Button
          ref={buttonRef}
          className="sm:px-3 max-sm:min-w-0 max-sm:w-8 max-sm:h-8 max-sm:p-0"
          isDisabled={isLoading}
          radius="full"
          size="sm"
          variant={variant ? "light" : "default"}
          onPress={handleOpen}
        >
          <BotIcon />
          <p className="hidden sm:block">
            {isLoading ? t("qa.loading") : t("qa.button")}
          </p>
        </Button>
      </Tooltip>

      {DrawerComponent ? (
        <DrawerComponent isOpen={isOpen} onOpenChange={setIsOpen} />
      ) : null}
    </>
  );
}
