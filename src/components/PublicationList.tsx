import Link from "next/link";
import { publications } from "@/content/publications";
import { bio } from "@/content/bio";
import { getProject } from "@/content/projects";
import MarkerUnderline from "./MarkerUnderline";
import { ArrowRightIcon, ExternalIcon } from "./Icons";

/** Bolds the author's own name inside the author list. */
function Authors({ authors }: { authors: string }) {
  const parts = authors.split(bio.name);
  if (parts.length === 1) return <>{authors}</>;

  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <span className="font-medium text-ink">{bio.name}</span>}
        </span>
      ))}
    </>
  );
}

/**
 * Every paper as a citation row: venue, year and status on the left where a
 * reader scanning for "published" or "first author" finds them, then the title,
 * authors and links. All five show; a research reader
 * shouldn't have to expand anything to see a first-author paper.
 */
export default function PublicationList() {
  return (
    <ol className="mt-10 border-t border-ink/12">
      {publications.map((pub) => {
        const firstAuthor = pub.authors.trim().startsWith(bio.name);
        const related = pub.project ? getProject(pub.project) : undefined;

        return (
          <li
            key={pub.id}
            className="grid gap-x-10 gap-y-3 border-b border-ink/12 py-8 md:grid-cols-[10rem_minmax(0,1fr)]"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 md:flex-col md:items-start">
              <p className="font-mono text-[13px] text-ink">
                {pub.venue} {pub.year}
              </p>
              {pub.status && <p className="text-[13px] text-graphite">{pub.status}</p>}
              {firstAuthor && (
                <p className="rounded-[3px] bg-marker/12 px-2 py-0.5 text-[12px] font-medium text-ink">
                  First author
                </p>
              )}
            </div>

            <div className="max-w-[36rem]">
              <h3 className="font-display text-lg leading-snug font-medium tracking-[-0.015em] text-ink">
                {pub.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite">
                <Authors authors={pub.authors} />
              </p>

              {((pub.links && pub.links.length > 0) || related) && (
                <ul className="mt-3 flex flex-wrap gap-x-6">
                  {pub.links?.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-ink"
                      >
                        {link.label}
                        <ExternalIcon className="h-3 w-3 text-graphite" />
                        <MarkerUnderline className="bottom-1.5" />
                      </a>
                    </li>
                  ))}
                  {related && (
                    <li>
                      <Link
                        href={`/projects/${related.slug}`}
                        className="group relative inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-ink"
                      >
                        Related project
                        <ArrowRightIcon className="h-3.5 w-3.5 text-graphite" />
                        <MarkerUnderline className="bottom-1.5" />
                      </Link>
                    </li>
                  )}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
