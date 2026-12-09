import { Briefcase, Star } from "lucide-react";
import { AboutSection } from "./components/sections/AboutSection";
import { ContactSection } from "./components/sections/ContactSection";
import { EducationSection } from "./components/sections/EducationSection";
import { Footer } from "./components/sections/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { Navbar } from "./components/sections/Navbar";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { CLASS_PROJECTS, MAJOR_PROJECTS } from "./data/portfolio";

/**
 * Main portfolio layout.
 * To edit text, skills, projects, or contact details, update `src/app/data/portfolio.ts`.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-[#fdfcfb]">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-[#f5ebe0]/30 to-[#e3d5ca]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-10 w-80 h-80 bg-gradient-to-tr from-[#edede9]/30 to-[#d6ccc2]/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-bl from-[#f5ebe0]/20 to-transparent rounded-full blur-3xl" />
      </div>

      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection
        id="projects"
        title="My Class Projects"
        subtitle="A collection of class work I'm proud of ✨"
        icon={<Star size={28} className="text-[#c4a57b]" />}
        projects={CLASS_PROJECTS}
        columns={3}
      />
      <ProjectsSection
        id="featured-projects"
        title="Final Year Project & Internship Project"
        subtitle="Key academic and industry experience highlights ✨"
        icon={<Briefcase size={28} className="text-[#c4a57b]" />}
        projects={MAJOR_PROJECTS}
        columns={2}
        withBackground
      />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
