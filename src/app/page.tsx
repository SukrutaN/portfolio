import Navigation from "@/components/sections/Navigation";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import PublicationsSection from "@/components/sections/PublicationsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import ConstellationBackground from "@/components/effects/ConstellationBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <ConstellationBackground />
      
      <Navigation />
      
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <LeadershipSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <PublicationsSection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
}