import Image from "next/image";
import ResumeButton from "./ResumeButton";
import MarkerUnderline from "./MarkerUnderline";
import { bio } from "@/content/bio";

export default function Hero() {
  return (
    <section className="pt-28 pb-4 md:pt-32">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8 lg:gap-10">
        {/* Photo — first on mobile, right-hand column on desktop. */}
        <div className="rise-in shrink-0 md:order-2" style={{ animationDelay: "60ms" }}>
          <Image
            src={bio.photo}
            alt={`${bio.name}, portrait`}
            width={260}
            height={312}
            preload
            className="h-[258px] w-[215px] rounded-[3px] border border-ink/15 object-cover md:h-[312px] md:w-[260px]"
          />
        </div>

        <div className="min-w-0 md:order-1">
          <h1
            className="rise-in font-display text-[clamp(2.25rem,5.4vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.04em] text-ink text-balance"
          >
            {bio.name}
          </h1>

          <p
            className="rise-in mt-3 font-mono text-[13px] tracking-[0.06em] text-marker"
            style={{ animationDelay: "80ms" }}
          >
            {bio.role}
          </p>

          <div
            className="rise-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
            style={{ animationDelay: "120ms" }}
          >
            <ResumeButton />
            <a
              href={`mailto:${bio.email}`}
              className="group relative font-display text-[15px] font-medium tracking-tight text-ink"
            >
              Email me
              <MarkerUnderline />
            </a>
            {bio.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative font-display text-[15px] font-medium tracking-tight text-graphite transition-colors hover:text-ink"
              >
                {link.label}
                <MarkerUnderline />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
