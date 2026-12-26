"use client";

import { Button } from "@/components/ui/button";
import { playSwitchSound, prepareSwitchSound } from "@/lib/switch-sound";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    playSwitchSound(next);
    setTheme(next);
  };

  return (
    <Button
      variant="ghost"
      type="button"
      size="icon"
      aria-label="Switch theme"
      className="px-2"
      onPointerDown={prepareSwitchSound}
      onClick={toggle}
    >
      <SunIcon className="h-[1.2rem] w-[1.2rem] text-neutral-800 dark:hidden dark:text-neutral-200" />
      <MoonIcon className="hidden h-[1.2rem] w-[1.2rem] text-neutral-800 dark:block dark:text-neutral-200" />
    </Button>
  );
}
