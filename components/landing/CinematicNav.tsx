"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/learn", label: "Learn" },
  { href: "/practice", label: "Practice" },
  { href: "/visualizer", label: "Visualizer" },
  { href: "/mentor", label: "AI Mentor" },
  { href: "/roadmap", label: "Roadmap" }
];

const MOBILE_LINKS = [
  { href: "/learn", label: "Learn" },
  { href: "/practice", label: "Practice" },
  { href: "/visualizer", label: "Visualizer" },
  { href: "/mentor", label: "AI Mentor" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/progress", label: "Progress" }
];

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="DSA Mastery home">
      {/* Geometric mark: code brackets + node connections */}
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path d="M13 6L5 16l8 10" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="opacity-90" />
        <path d="M19 6l8 10-8 10" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="opacity-90" />
        <circle cx="16" cy="16" r="2.4" fill="#5B7CF9" />
        <circle cx="9" cy="16" r="1.6" fill="rgba(151,105,250,0.9)" />
        <circle cx="23" cy="16" r="1.6" fill="rgba(151,105,250,0.9)" />
      </svg>
      <span className="text-lg font-semibold tracking-tight text-white">
        dsa<span className="text-white/50"> mastery</span>
      </span>
    </Link>
  );
}

export function CinematicNav() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="absolute inset-x-0 top-0 z-40 px-5 pt-5 sm:px-8 sm:pt-6 lg:px-12">
      <div className="flex items-center justify-between gap-4">
        <Logo />

        {/* Desktop glass pill */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/10 p-1.5 backdrop-blur-lg lg:flex"
          aria-label="Primary"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-white/80 transition-colors duration-200 hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="hidden rounded-full px-5 py-2 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] hover:opacity-90 sm:inline-flex"
            style={{ background: "linear-gradient(to bottom, #2B2B2B, #101010)" }}
          >
            Start Learning
          </Link>

          {/* Mobile hamburger → X */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 backdrop-blur-lg transition-transform duration-300 hover:scale-105 lg:hidden"
          >
            <span
              className={cn(
                "absolute h-[1.5px] w-4 rounded-full bg-white transition-all duration-300",
                open ? "rotate-45" : "-translate-y-[3px]"
              )}
            />
            <span
              className={cn(
                "absolute h-[1.5px] w-4 rounded-full bg-white transition-all duration-300",
                open ? "-rotate-45" : "translate-y-[3px]"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-72 max-w-[80vw] flex-col border-l border-white/10 bg-[#0A0A0A]/95 px-6 pb-8 pt-6 backdrop-blur-2xl transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-white">
            dsa<span className="text-white/50"> mastery</span>
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 transition-colors hover:text-white"
          >
            ✕
          </button>
        </div>
        <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
          {MOBILE_LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-xl px-4 py-3 text-[15px] font-medium text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white",
                open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
              )}
              style={{ transitionDelay: open ? `${100 + i * 45}ms` : "0ms" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/dashboard"
          onClick={() => setOpen(false)}
          className="mt-auto block rounded-full px-5 py-3 text-center text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: "linear-gradient(to bottom, #2B2B2B, #101010)" }}
        >
          Start Learning
        </Link>
      </div>
    </header>
  );
}
