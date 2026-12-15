"use client";

import Link from "next/link";
import {
  CATEGORIES,
  projectContext,
  projectsByCategory,
  type Project,
} from "@/content/projects";
import { useSkillFilter } from "./SkillFilterProvider";
import { ArrowRightIcon } from "./Icons";

// Computed once: the content is static.
const GROUPS = CATEGORIES.map((category) => ({
  category,
  projects: projectsByCategory(category.id),
}));

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="group relative isolate grid gap-x-10 gap-y-2 py-5 before:absolute before:inset-y-0 before:-inset-x-3 before:-z-10 before:rounded-[3px] before:transition-colors before:content-[''] hover:before:bg-ink/[0.035] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-marker md:grid-cols-[minmax(0,1fr)_minmax(0,19rem)_1rem]">
      <div className="min-w-0">
        <h4 className="font-display text-[17px] leading-snug font-medium tracking-[-0.015em] text-ink">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h4>
        <p className="mt-1 text-[15px] leading-relaxed text-graphite">{project.hook}</p>
        <p className="mt-2 font-mono text-[12px] leading-relaxed text-graphite">
          {projectContext(project)}
          {project.period && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="whitespace-nowrap">{project.period}</span>
            </>
          )}
        </p>
      </div>

      {project.metric && (
        <p className="text-[15px] leading-relaxed text-ink md:pt-px">
          {project.ongoing && <span className="font-medium text-marker">In progress. </span>}
          {project.metric}
        </p>
      )}

      <ArrowRightIcon className="hidden h-4 w-4 text-graphite transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:text-marker md:mt-1 md:block" />
    </li>
  );
}

/**
 * Every project, one scannable row each (what it is, where, when, and the
 * result), grouped by area and narrowed by the skill filter above it. Nothing
 * is hidden behind an expander: seventeen rows is a short read when each row
 * leads with its point.
 */
export default function ProjectIndex() {
  const { active, filter, mode, setMode, clear, matchCount } = useSkillFilter();

  if (active && matchCount === 0) {
    return (
      <div className="mt-8 rounded-[4px] border border-dashed border-ink/20 px-6 py-10 text-center">
        <p className="text-[15px] text-ink">No project uses all of those skills together.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {mode === "all" && (
            <button
              type="button"
              onClick={() => setMode("any")}
              className="min-h-11 text-sm font-medium text-marker hover:opacity-80"
            >
              Show projects with any of them
            </button>
          )}
          <button
            type="button"
            onClick={clear}
            className="min-h-11 text-sm font-medium text-ink hover:text-marker"
          >
            Clear filter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {GROUPS.map(({ category, projects }) => {
        const visible = filter(projects);
        if (visible.length === 0) return null;
        const headingId = `${category.id}-heading`;

        return (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={headingId}
            className="mt-12 scroll-mt-24 first:mt-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/15 pb-3">
              <h3
                id={headingId}
                className="font-display text-xl font-medium tracking-[-0.02em] text-ink"
              >
                {category.label}
              </h3>
              <p className="text-sm text-graphite tabular-nums">
                {active
                  ? `${visible.length} of ${projects.length}`
                  : `${projects.length} projects`}
              </p>
            </div>
            <ul className="divide-y divide-ink/10">
              {visible.map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
