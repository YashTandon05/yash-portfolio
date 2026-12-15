import Image from "next/image";
import Link from "next/link";
import {
  coverImage,
  featuredProjects,
  projectContext,
  type Project,
} from "@/content/projects";
import { ArrowRightIcon } from "./Icons";

const objectPosition = {
  top: "object-top",
  center: "object-center",
  bottom: "object-bottom",
} as const;

/**
 * The right half of a featured row. With a cover image: the image (the result
 * then sits under the title instead). Without one: the result itself, set
 * large on a patch of the hero's graph paper. Never a placeholder picture.
 */
function Evidence({ project }: { project: Project }) {
  const cover = coverImage(project);

  if (cover) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] border border-ink/12 bg-card">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1120px) 520px, (min-width: 768px) 48vw, 100vw"
          className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
            objectPosition[project.coverPosition ?? "center"]
          }`}
        />
      </div>
    );
  }

  return (
    <div className="result-paper flex h-full min-h-48 flex-col justify-end rounded-[3px] border border-ink/12 p-6 sm:p-8">
      <p className="font-mono text-[12px] text-marker">Result</p>
      <p className="mt-3 max-w-[26ch] text-balance font-display text-[1.6rem] leading-[1.2] font-medium tracking-[-0.02em] text-ink sm:text-[1.75rem]">
        {project.metric}
      </p>
    </div>
  );
}

/**
 * "Selected work": the 3–4 ranked projects a visitor should see first. Each row
 * is what it is, where, and what came of it; the whole row opens the case study.
 */
export default function FeaturedWork() {
  return (
    <ol className="mt-10 border-t border-ink/12">
      {featuredProjects.map((project) => {
        const hasCover = coverImage(project) !== null;
        return (
          <li
            key={project.slug}
            className="group relative grid gap-6 border-b border-ink/12 py-10 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-marker md:grid-cols-12 md:items-center md:gap-12 md:py-12"
          >
            <div className="md:col-span-6">
              <p className="font-mono text-[12px] leading-relaxed text-graphite">
                {projectContext(project)}
                {project.period && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="whitespace-nowrap">{project.period}</span>
                  </>
                )}
              </p>

              <h3 className="mt-3 font-display text-2xl leading-[1.15] font-medium tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors group-hover:text-marker after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                >
                  {project.title}
                  <ArrowRightIcon className="ml-2 inline-block h-[0.6em] w-[0.6em] align-[0.1em] text-graphite transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:text-marker" />
                </Link>
              </h3>

              <p className="mt-3 max-w-[32rem] text-base leading-relaxed text-graphite">
                {project.hook}
              </p>

              {hasCover && project.metric && (
                <p className="mt-5 flex max-w-[32rem] items-baseline gap-3 text-[15px] leading-relaxed text-ink">
                  <span className="shrink-0 font-mono text-[12px] text-marker">
                    Result
                  </span>
                  <span>{project.metric}</span>
                </p>
              )}
            </div>

            <div className="md:col-span-6">
              <Evidence project={project} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
