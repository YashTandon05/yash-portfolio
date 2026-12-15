import Image from "next/image";
import ResumeButton from "./ResumeButton";
import MarkerUnderline from "./MarkerUnderline";
import CopyEmailButton from "./CopyEmailButton";
import { bio } from "@/content/bio";

/**
 * Photo and name together, the email as a byline, then the resume and
 * profiles in one row. Nothing else: the projects below make the case. The graph-paper grid lives only here and fades out before them.
 */
export default function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-2 md:pt-32">
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2"
      />

      <div className="flex flex-col gap-7 md:flex-row md:items-center md:gap-12">
        {/* Photo sits beside the name, not across the page from it. */}
        <div className="rise-in shrink-0" style={{ animationDelay: "60ms" }}>
          <Image
            src={bio.photo}
            alt={`${bio.name}, portrait`}
            width={232}
            height={278}
            preload
            className="h-[192px] w-[160px] rounded-[3px] border border-ink/15 object-cover md:h-[278px] md:w-[232px]"
          />
        </div>

        <div className="min-w-0">
          <h1 className="rise-in font-display text-[clamp(2.75rem,6.5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-ink">
            {bio.name}
          </h1>

          {/* Who you are and how to reach you: the address reads as a byline. */}
          <div className="rise-in mt-3 flex items-center" style={{ animationDelay: "80ms" }}>
            <a
              href={`mailto:${bio.email}`}
              className="group relative py-2 text-lg text-ink"
            >
              {bio.email}
              <MarkerUnderline className="bottom-1" />
            </a>
            <CopyEmailButton className="ml-1" />
          </div>

          {/* Where to look: the resume first, then the profiles. */}
          <div
            className="rise-in mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
            style={{ animationDelay: "120ms" }}
          >
            <ResumeButton />
            <ul className="flex flex-wrap gap-x-6">
              {bio.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-block py-2.5 text-[15px] text-graphite transition-colors hover:text-ink"
                  >
                    {link.label}
                    <MarkerUnderline className="bottom-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
