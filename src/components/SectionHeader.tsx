/**
 * A section's heading and an optional one-line framing. Server-rendered and
 * static: the page's one motion moment is the hero, so sections don't fade in.
 */
export default function SectionHeader({
  label,
  blurb,
  id,
  children,
}: {
  label: string;
  blurb?: string;
  /** Id for the <h2>, so the parent <section> can point aria-labelledby at it. */
  id?: string;
  /** Optional trailing content on the heading row (a count, an action). */
  children?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="max-w-2xl">
        <h2
          id={id}
          className="font-display text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl"
        >
          {label}
        </h2>
        {blurb && (
          <p className="mt-3 text-[15px] leading-relaxed text-graphite">{blurb}</p>
        )}
      </div>
      {children}
    </header>
  );
}
