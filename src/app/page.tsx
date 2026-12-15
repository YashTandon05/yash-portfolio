import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import AboutBlock from "@/components/AboutBlock";
import FeaturedWork from "@/components/FeaturedWork";
import SkillFilter from "@/components/SkillFilter";
import ProjectIndex from "@/components/ProjectIndex";
import PublicationList from "@/components/PublicationList";
import SkillFilterProvider from "@/components/SkillFilterProvider";
import MobileActionBar from "@/components/MobileActionBar";
import Footer from "@/components/Footer";

/**
 * Single-page portfolio, ordered for a visitor with thirty seconds:
 * Hero (who, what, how to reach) → About (credentials) → Selected work (the
 * four projects to start with) → All projects (every project, one row each,
 * with the skill filter directly above the list it narrows) → Publications →
 * Contact.
 */
export default function Home() {
  return (
    <>
      <a
        href="#projects"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-[3px] bg-ink px-4 py-2.5 text-sm font-medium text-paper focus-visible:translate-y-0"
      >
        Skip to all projects
      </a>

      <Navbar />

      <main className="mx-auto w-full max-w-[1120px] px-6">
        <Hero />

        <section id="about" aria-labelledby="about-heading" className="section-rhythm scroll-mt-24">
          <SectionHeader label="About" id="about-heading" />
          <AboutBlock />
        </section>

        <section id="work" aria-labelledby="work-heading" className="section-rhythm scroll-mt-24">
          <SectionHeader label="Selected work" id="work-heading" />
          <FeaturedWork />
        </section>

        <SkillFilterProvider>
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="section-rhythm scroll-mt-24"
          >
            <SectionHeader label="All projects" id="projects-heading" />
            <SkillFilter />
            <ProjectIndex />
          </section>
        </SkillFilterProvider>

        <section
          id="publications"
          aria-labelledby="publications-heading"
          className="section-rhythm scroll-mt-24"
        >
          <SectionHeader label="Publications" id="publications-heading" />
          <PublicationList />
        </section>
      </main>

      <Footer />
      <MobileActionBar />
    </>
  );
}
