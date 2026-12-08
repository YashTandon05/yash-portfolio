import Image from "next/image";
import Link from "next/link";
import { bio } from "@/content/bio";

const honorTag = "inline-block rounded-[3px] border border-ink/15 bg-card px-2.5 py-1.5 text-xs leading-snug text-ink";

export default function AboutBlock() {
  const { education, involvements } = bio;

  return (
    <div className="mx-auto mt-8 grid w-full overflow-hidden rounded-lg border border-ink/15 bg-card md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="about-education flex flex-col justify-between gap-8 border-b border-ink/12 p-6 sm:p-8 md:border-r md:border-b-0">
        <div>
          <h3 className="font-mono text-xs tracking-[0.14em] text-marker uppercase">
            Education
          </h3>
          <div className="mt-4">
            <Image
              src="/images/affiliations/uc-san-diego-white.png"
              alt={education.university}
              width={1204}
              height={229}
              sizes="176px"
              className="about-wordmark-white h-auto w-44"
            />
            <Image
              src="/images/affiliations/uc-san-diego-blue-gold.png"
              alt={education.university}
              width={1204}
              height={229}
              sizes="176px"
              className="about-wordmark-blue-gold h-auto w-44"
            />
          </div>
          <ul className="mt-4 space-y-1.5 text-sm leading-snug">
            {education.degrees.map((degree) => (
              <li key={degree}>{degree}</li>
            ))}
          </ul>
          <p className="mt-1 text-sm leading-snug text-graphite">
            {education.specialization}
          </p>
          <p className="mt-4 font-mono text-xs text-graphite">
            {education.graduation}
          </p>
        </div>

        <div className="space-y-3">
          <dl className="w-fit rounded-[3px] border border-ink/12 bg-card px-3 py-2">
            <dt className="font-mono text-[10px] tracking-[0.12em] text-graphite uppercase">
              GPA
            </dt>
            <dd className="mt-1 font-display text-xl leading-none font-medium tracking-tight tabular-nums">
              {education.gpa}
            </dd>
          </dl>
          <ul aria-label="Academic honors" className="flex flex-wrap gap-2">
            {education.honors.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <Link href={href} className={`${honorTag} transition-colors hover:border-marker`}>
                    {label} <span className="text-marker" aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className={honorTag}>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <h3 className="font-mono text-xs tracking-[0.14em] text-marker uppercase">
          Involved in
        </h3>
        <ul className="mt-3 divide-y divide-ink/10">
          {involvements.map(({ logo, org, role }) => (
            <li key={org} className="flex items-center gap-3 py-3 last:pb-0 sm:gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-[4px] border border-ink/12 bg-[#151a21]">
                <Image src={logo} alt="" width={36} height={36} className="size-9 object-contain" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base leading-snug font-medium">{org}</p>
                <p className="mt-0.5 text-sm leading-snug text-graphite">{role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
