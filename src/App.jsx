import React from "react";
import AnimatedBackground from "./components/AnimatedBackground";
import RasenganCursor from "./components/RasenganCursor";
import Navbar from "./components/Navbar";
import AboutSection from "./sections/AboutSection";
import EducationSection from "./sections/EducationSection";
import HeroSection from "./sections/HeroSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import AchievementsSection from "./sections/AchievementsSection";
import ContactSection from "./sections/ContactSection";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-transparent text-white">
      <RasenganCursor />
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <main className="pt-20">
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
