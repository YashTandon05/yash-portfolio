"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MarkerUnderline from "./MarkerUnderline";
import ResumeButton from "./ResumeButton";
import ThemeToggle from "./ThemeToggle";
import { bio } from "@/content/bio";
import { homeSections } from "@/content/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = homeSections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
      .reverse();

    const updateNav = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const scrollTop = window.scrollY;
      const atBottom = scrollTop > 0 && scrollHeight - clientHeight - scrollTop <= 2;
      // A short footer may never reach the midpoint on tall screens.
      const current = atBottom
        ? sections[0]
        : sections.find((section) => section.getBoundingClientRect().top <= clientHeight / 2);

      setScrolled(scrollTop > 24);
      setActive(current?.id ?? null);
    };

    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("resize", updateNav);
    return () => {
      window.removeEventListener("scroll", updateNav);
      window.removeEventListener("resize", updateNav);
    };
  }, []);

  // Close the mobile sheet on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-ink/10 bg-paper/85 backdrop-blur-sm"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between px-6"
      >
        <Link
          href="/"
          className="group relative font-display text-sm font-semibold tracking-[-0.02em] text-ink"
          aria-label={`${bio.name} — home`}
        >
          <span className="rounded-[2px] border border-ink/70 px-1.5 py-0.5 font-mono text-[12px]">
            {bio.initials}
          </span>
        </Link>

        <ul className="hidden items-center gap-5 md:flex lg:gap-6">
          {homeSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? "true" : undefined}
                className={`group relative font-mono text-[11px] tracking-[0.08em] uppercase transition-colors lg:text-[12px] ${
                  active === section.id
                    ? "text-ink"
                    : "text-graphite hover:text-ink"
                }`}
              >
                {section.label}
                <MarkerUnderline active={active === section.id} />
              </a>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
          <li>
            <ResumeButton size="sm" />
          </li>
        </ul>

        {/* Theme sits outside the sheet on mobile — switching the lights is a
            one-tap thing, not something to go hunting through a menu for. */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-ink/20"
          >
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="h-4 w-4 text-ink"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <path d="M5 5l10 10" />
                  <path d="M15 5L5 15" />
                </>
              ) : (
                <>
                  <path d="M3 6.5h14" />
                  <path d="M3 13.5h14" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-nav"
          className="mx-auto flex w-full max-w-[1120px] flex-col gap-1 px-6 pb-5 md:hidden"
        >
          {homeSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === section.id ? "true" : undefined}
                className={`block border-b border-ink/8 py-3 font-mono text-[13px] tracking-[0.1em] uppercase ${
                  active === section.id ? "text-ink" : "text-graphite"
                }`}
              >
                {section.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <ResumeButton size="sm" />
          </li>
        </ul>
      )}
    </header>
  );
}
