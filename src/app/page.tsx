import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { NowSection } from "@/components/sections/NowSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { getProfile, getAllProjects, getAllCaseStudies } from "@/lib/content";

/** Home page — single-page portfolio */
export default async function HomePage() {
  const [profile, projects, caseStudies] = await Promise.all([
    getProfile(),
    getAllProjects(),
    getAllCaseStudies(true), // include unpublished so button is never shown for missing files
  ]);

  // Plain array — NOT a Set. Set is not serializable in Next.js RSC payloads
  // and causes a blank page crash on client-side navigation.
  const caseStudySlugs = caseStudies.map((s) => s.slug);

  return (
    <>
      <HeroSection profile={profile} />
      <ProjectsSection projects={projects} caseStudySlugs={caseStudySlugs} />
      <AboutSection profile={profile} />
      <NowSection />
      <ContactSection />
    </>
  );
}
