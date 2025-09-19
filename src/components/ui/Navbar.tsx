// components/ui/Navbar.tsx
"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { Button } from "./Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-[var(--bg)]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="font-semibold">
          UX Course
        </Link>
        <nav className="hidden gap-4 md:flex">
          <Link href="/tracks" className="opacity-90 hover:opacity-100">
            Tracks
          </Link>
          <Link href="/prep" className="opacity-90 hover:opacity-100">
            Prep
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="primary" size="sm">
            <a href="/lesson/safe-resuse-hard-misuse">Start</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
