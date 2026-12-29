import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection, { AdditionalProjects } from "@/components/portfolio/ProjectsSection";
import ContactSection from "@/components/portfolio/ContactSection";

export default function Index() {
  return <>
    <Navbar /><HeroSection />
    <main><ExperienceSection /><ProjectsSection /><SkillsSection /><AdditionalProjects />
      <section id="education" className="portfolio-section"><h2>Education</h2>
        <h3 className="text-xl font-semibold">Bachelor of Science in Information Technology</h3>
        <p className="mt-2">Veer Narmad South Gujarat University · 2020 – 2024</p>
        <p className="text-sm text-muted-foreground">J.P. Dawer Institute of Information Science &amp; Technology, Surat</p>
      </section><ContactSection />
    </main>
    <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Meet Dhamecha</footer>
  </>;
}
