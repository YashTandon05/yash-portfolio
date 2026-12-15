"use client";

import { useEffect, useState } from "react";
import { bio } from "@/content/bio";

/**
 * Phones only: once the hero's buttons scroll away, Resume and Email stay one
 * thumb-tap away at the bottom of the screen. Hidden again over the Contact
 * section, which already shows both.
 */
export default function MobileActionBar() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting);
        if (entry.target === contact) setContactVisible(entry.isIntersecting);
      }
    });
    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  const shown = !heroVisible && !contactVisible;

  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink/12 bg-paper/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-300 ease-out md:hidden ${
        shown ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-md gap-3">
        <a
          href={bio.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 flex-1 items-center justify-center rounded-[3px] bg-marker text-sm font-medium text-paper"
        >
          Resume
        </a>
        <a
          href={`mailto:${bio.email}`}
          className="flex min-h-11 flex-1 items-center justify-center rounded-[3px] border border-ink/25 text-sm font-medium text-ink"
        >
          Email me
        </a>
      </div>
    </div>
  );
}
