import { bio } from "@/content/bio";
import MarkerUnderline from "./MarkerUnderline";
import SectionHeader from "./SectionHeader";
import CopyEmailButton from "./CopyEmailButton";
import { ExternalIcon } from "./Icons";

export default function Footer() {
  const links = [...bio.links, { label: "Resume (PDF)", href: bio.resume }];

  return (
    <footer id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 border-t border-ink/10">
      {/* Extra bottom padding on phones clears the fixed Resume / Email bar. */}
      <div className="mx-auto w-full max-w-[1120px] px-6 pt-20 pb-32 md:pb-24">
        <SectionHeader label="Contact" id="contact-heading" />

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
          <a
            href={`mailto:${bio.email}`}
            className="group relative font-display text-[clamp(1.6rem,4.5vw,2.5rem)] font-medium tracking-[-0.03em] text-ink"
          >
            {bio.email}
            <MarkerUnderline className="-bottom-2" />
          </a>
          <CopyEmailButton />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-ink/10 pt-4">
          <ul className="flex flex-wrap gap-x-6">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-1.5 py-3 text-[15px] text-graphite transition-colors hover:text-ink"
                >
                  {link.label}
                  <ExternalIcon className="h-3 w-3" />
                  <MarkerUnderline className="bottom-2" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
