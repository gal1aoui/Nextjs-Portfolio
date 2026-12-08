"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@heroui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
} from "@heroui/drawer";
import { Tab, Tabs } from "@heroui/tabs";

import {
  AboutIcon,
  BlogIcon,
  ExperienceIcon,
  Logo,
  PricingIcon,
  ProjectsIcon,
  ServicesIcon,
  SkillsIcon,
  MenuIcon,
} from "@/components/icons";
import {
  getLanguageFromPathname,
  getNavbarSelectedKey,
  localizePath,
} from "@/i18n/routing";
import { useTranslation } from "@/i18n/client";
import { trackMobileMenuToggle } from "@/lib/analytics";

import GameLauncher from "./game-launcher";
import QuestionAndAnswer from "./contact/qa/question-answer";
import ExperienceModeToggle from "./experience-mode/experience-mode-toggle";
import { useScrollHidden } from "./hooks/use-scroll-hidden";
import LanguageSwitcher from "./language-switcher";
import { ThemeSwitch } from "./theme-switch";

export const Navbar = () => {
  const pathname = usePathname();
  const currentLanguage = getLanguageFromPathname(pathname);
  const selectedKey = getNavbarSelectedKey(pathname);
  const { t } = useTranslation("common");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isScrollHidden = useScrollHidden();
  // Never hide while the mobile drawer is open.
  const isHidden = isScrollHidden && !isSidebarOpen;

  const navigationTabs = [
    {
      key: "/",
      ariaLabel: t("navbar.about"),
      href: localizePath(currentLanguage, "/"),
      icon: <AboutIcon className="h-5 w-5" />,
      label: t("navbar.about"),
    },
    {
      key: "/services",
      ariaLabel: t("navbar.services"),
      href: localizePath(currentLanguage, "/services"),
      icon: <ServicesIcon className="h-5 w-5" />,
      label: t("navbar.services"),
    },
    {
      key: "/projects",
      ariaLabel: t("navbar.projects"),
      href: localizePath(currentLanguage, "/projects"),
      icon: <ProjectsIcon className="h-5 w-5" />,
      label: t("navbar.projects"),
    },
    {
      key: "/pricing",
      ariaLabel: t("navbar.pricing"),
      href: localizePath(currentLanguage, "/pricing"),
      icon: <PricingIcon className="h-5 w-5" />,
      label: t("navbar.pricing"),
    },
    {
      key: "/blogs",
      ariaLabel: t("navbar.blogs"),
      href: localizePath(currentLanguage, "/blogs"),
      icon: <BlogIcon className="h-5 w-5" />,
      label: t("navbar.blogs"),
    },
    {
      key: "/experience",
      ariaLabel: t("navbar.experience"),
      href: localizePath(currentLanguage, "/experience"),
      icon: <ExperienceIcon className="h-5 w-5" />,
      label: t("navbar.experience"),
    },
    {
      key: "/skills",
      ariaLabel: t("navbar.skills"),
      href: localizePath(currentLanguage, "/skills"),
      icon: <SkillsIcon className="h-5 w-5" />,
      label: t("navbar.skills"),
    },
  ];

  const homeHref = localizePath(currentLanguage, "/");

  return (
    <>
      {/* Sticky shell: fades out on scroll down, back in on scroll up. */}
      <header
        className={`sticky top-0 z-50 border-b border-default-200/60 bg-background/80 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none ${
          isHidden ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {/* Desktop (lg+): logo | centered links | controls. Links are icons
            from 1024px and text from 1280px (md in this repo). */}
        <nav
          aria-label={t("navbar.mainNavigation")}
          className="hidden h-16 grid-cols-[1fr_auto_1fr] items-center gap-6 px-6 lg:grid"
        >
          <NextLink
            className="flex items-center gap-1 justify-self-start"
            href={homeHref}
          >
            <Logo />
            <span className="text-2xl font-bold">{t("navbar.logo")}</span>
          </NextLink>

          <Tabs
            aria-label={t("navbar.mainNavigation")}
            classNames={{
              tabList:
                "gap-1 rounded-full border border-default-200/70 bg-default-100/50 p-1",
              tab: "h-9 px-3 md:px-3.5",
              tabContent:
                "text-sm font-medium text-default-600 group-data-[hover-unselected=true]:text-foreground group-data-[selected=true]:text-primary-foreground",
              cursor: "rounded-full bg-primary shadow-sm",
            }}
            color="primary"
            radius="full"
            selectedKey={selectedKey}
            variant="light"
          >
            {navigationTabs.map((tab) => (
              <Tab
                key={tab.key}
                aria-label={tab.ariaLabel}
                href={tab.href}
                title={
                  <>
                    <span className="flex md:hidden">{tab.icon}</span>
                    <span className="hidden md:inline">{tab.label}</span>
                  </>
                }
              />
            ))}
          </Tabs>

          <div className="flex items-center justify-end gap-1.5">
            <LanguageSwitcher />
            <ThemeSwitch
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-default-100"
              classNames={{ wrapper: "mt-0 pt-0" }}
            />
            <span aria-hidden className="mx-1.5 h-6 w-px bg-default-200" />
            <ExperienceModeToggle
              className="min-w-8 px-2.5 2xl:px-3"
              placement="navbar"
            />
            <QuestionAndAnswer />
          </div>
        </nav>

        {/* Mobile and tablet */}
        <nav
          aria-label={t("navbar.mainNavigation")}
          className="flex h-14 items-center justify-between gap-3 px-3 sm:px-4 lg:hidden"
        >
          <NextLink className="flex items-center gap-1" href={homeHref}>
            <Logo />
            <span className="text-xl font-bold">{t("navbar.logo")}</span>
          </NextLink>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeSwitch
              className="flex h-9 w-9 items-center justify-center rounded-full"
              classNames={{ wrapper: "mt-0 pt-0" }}
            />
            <QuestionAndAnswer variant />
            <Button
              isIconOnly
              aria-label={t("navbar.openMenu")}
              radius="full"
              variant="light"
              onPress={() => {
                trackMobileMenuToggle(true);
                setIsSidebarOpen(true);
              }}
            >
              <MenuIcon className="h-6 w-6" />
            </Button>
          </div>
        </nav>
      </header>
      <GameLauncher />
      {/* Mobile Sidebar */}
      <Drawer
        isOpen={isSidebarOpen}
        placement="left"
        size="xs"
        onOpenChange={setIsSidebarOpen}
      >
        <DrawerContent>
          <DrawerHeader className="border-b border-default-200/60 px-5 py-4">
            <NextLink
              className="flex items-center gap-1"
              href={homeHref}
              onClick={() => setIsSidebarOpen(false)}
            >
              <Logo />
              <span className="text-xl font-bold">{t("navbar.logo")}</span>
            </NextLink>
          </DrawerHeader>
          <DrawerBody className="gap-6 px-3 py-4">
            <nav
              aria-label={t("navbar.mainNavigation")}
              className="flex flex-col gap-1"
            >
              {navigationTabs.map((tab) => {
                const isActive = tab.key === selectedKey;

                return (
                  <NextLink
                    key={tab.key}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-default-700 hover:bg-default-100"
                    }`}
                    href={tab.href}
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    {tab.icon}
                    {tab.label}
                  </NextLink>
                );
              })}
            </nav>
            <ExperienceModeToggle
              className="w-full"
              placement="navbar-mobile"
            />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};
