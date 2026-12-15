import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, categoryMeta, projectContext } from "@/content/projects";
import { publications } from "@/content/publications";
import { siteMeta } from "@/content/bio";
import ResumeButton from "@/components/ResumeButton";
import MarkerUnderline from "@/components/MarkerUnderline";
import ProjectGallery from "@/components/ProjectGallery";
import LinkKindIcon from "@/components/LinkKindIcon";
import Footer from "@/components/Footer";
import { ArrowRightIcon, ExternalIcon } from "@/components/Icons";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: siteMeta.title };

  return {
    title: `${project.title} | ${siteMeta.title}`,
    description: project.hook,
    openGraph: { title: project.title, description: project.hook },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const category = categoryMeta(project.category);
  const siblings = projects.filter(
    (p) => p.category === project.category && p.slug !== slug,
  );

  const papers = publications.filter((pub) => pub.project === slug);

  const sections = [
    { label: "Problem", body: project.problem },
    { label: "Approach", body: project.approach },
    { label: "Result", body: project.result },
  ].filter((s) => Boolean(s.body));

  return (
    <>
      <main className="mx-auto w-full max-w-[760px] px-6 pt-16 pb-24">
        <Link
          href={`/#${category.id}`}
          className="group relative inline-flex items-center gap-2 py-2 text-sm text-graphite transition-colors hover:text-ink"
        >
          <ArrowRightIcon className="h-3.5 w-3.5 rotate-180" />
          Back to {category.label}
          <MarkerUnderline className="bottom-1" />
        </Link>

        <header className="mt-10">
          <p className="font-mono text-[13px] leading-relaxed text-graphite">
            {projectContext(project)}
            {project.period && <> · {project.period}</>}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3rem)] leading-[1.08] font-medium tracking-[-0.035em] text-ink text-balance">
            {project.title}
          </h1>

          <p className="mt-5 text-[17px] leading-relaxed text-graphite text-pretty">
            {project.hook}
          </p>

          <p className="mt-4 text-[15px] leading-relaxed text-graphite">
            <span className="font-medium text-ink">My part: </span>
            {project.role}
          </p>

          {project.metric && (
            <p className="mt-6 flex items-baseline gap-3 rounded-[3px] border border-ink/12 bg-card px-4 py-3 text-[15px] leading-relaxed text-ink">
              <span className="shrink-0 font-mono text-[12px] text-marker">
                {project.ongoing ? "Status" : "Result"}
              </span>
              <span>{project.metric}</span>
            </p>
          )}

          {project.media && project.media.length > 0 && (
            <ProjectGallery media={project.media} title={project.title} />
          )}
        </header>

        {project.description && (
          <p className="mt-10 text-[15px] leading-relaxed text-ink/85">
            {project.description}
          </p>
        )}

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.label}>
              <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
                {section.label}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 border-t border-ink/10 pt-8">
          <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
            Tools and libraries
          </h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-[2px] border border-ink/12 px-2 py-1 font-mono text-[12px] text-graphite"
              >
                {tech}
              </li>
            ))}
          </ul>

          {project.links && project.links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-5">
              {project.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-2 py-2 text-sm font-medium text-ink"
                  >
                    <LinkKindIcon kind={link.kind} className="h-4 w-4 text-marker" />
                    {link.label}
                    <ExternalIcon className="h-3 w-3 text-graphite" />
                    <MarkerUnderline className="bottom-1" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          {papers.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
                Paper
              </h2>
              <ul className="mt-3 space-y-3">
                {papers.map((pub) => (
                  <li key={pub.id} className="text-[15px] leading-relaxed text-ink">
                    {pub.title}{" "}
                    <span className="text-graphite">
                      · {pub.venue} {pub.year}
                      {pub.status && <>, {pub.status.toLowerCase()}</>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {siblings.length > 0 && (
          <nav
            aria-label={`More ${category.label} projects`}
            className="mt-16 border-t border-ink/10 pt-8"
          >
            <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
              More in {category.label}
            </h2>
            <ul className="mt-4 space-y-2">
              {siblings.map((sibling) => (
                <li key={sibling.slug}>
                  <Link
                    href={`/projects/${sibling.slug}`}
                    className="group relative font-display text-[15px] tracking-tight text-ink"
                  >
                    {sibling.title}
                    <MarkerUnderline />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-ink/10 pt-8">
          <ResumeButton size="sm" />
          <Link
            href="/#projects"
            className="group relative py-2 text-sm text-graphite transition-colors hover:text-ink"
          >
            All projects
            <MarkerUnderline className="bottom-1" />
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
