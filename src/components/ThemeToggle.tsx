"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type ThemeChoice = "system" | "light" | "dark";

function applyTheme(choice: ThemeChoice) {
  const dark = choice === "dark" || (choice === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

export default function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>("system");

  useEffect(() => {
    const stored = window.localStorage.getItem("noc_theme");
    const activeChoice: ThemeChoice = stored === "light" || stored === "dark" ? stored : choice;
    if (activeChoice !== choice) setChoice(activeChoice);
    applyTheme(activeChoice);
    if (activeChoice !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => applyTheme("system");
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [choice]);

  const cycleTheme = () => {
    const next: ThemeChoice = choice === "system" ? "light" : choice === "light" ? "dark" : "system";
    setChoice(next);
    window.localStorage.setItem("noc_theme", next);
    applyTheme(next);
  };

  const label = choice === "system" ? "System theme" : choice === "light" ? "Light theme" : "Dark theme";
  const Icon = choice === "system" ? Monitor : choice === "light" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={`Theme: ${label}. Activate to change theme.`}
      title={`Theme: ${label} (activate to cycle)`}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE7E2] bg-white text-[#173D4B] transition hover:bg-[#F2F8F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
}
