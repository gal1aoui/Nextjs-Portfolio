"use client";

import { ComponentType, useState } from "react";
import { Tooltip } from "@heroui/tooltip";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/i18n/client";
import { trackGameOpened } from "@/lib/analytics";

type GameClientComponent = ComponentType<{
  onClose: () => void;
}>;

export default function GameLauncher() {
  const { t } = useTranslation("common");
  const [isLoading, setIsLoading] = useState(false);
  const [GameClientComponent, setGameClientComponent] =
    useState<GameClientComponent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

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

  // The pricing page is a form: the floating pill would sit on top of the
  // estimator's Next and Send buttons, on phones especially.
  if (pathname?.endsWith("/pricing")) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40">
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
