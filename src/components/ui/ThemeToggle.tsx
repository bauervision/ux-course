// components/ui/ThemeToggle.tsx
"use client";
import { useEffect, useState } from "react";
import { Button } from "./Button";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial = saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(initial);
    document.documentElement.classList.toggle("dark", initial);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggle}
      aria-label="Toggle theme"
    >
      {dark ? "🌙" : "☀️"}
    </Button>
  );
}
