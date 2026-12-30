"use client";

import FloatingDock from "../components/FloatingDock";
import HeroSection from "../components/HeroSection";
import TechnologiesSection from "../components/TechnologiesSection";
import AboutSection from "../components/AboutSection";
import EcosystemSection from "../components/EcosystemSection";
import CredentialsSection from "../components/CredentialsSection";
import MobileAppsSection from "../components/MobileAppsSection";
import ProjectsSection from "../components/ProjectsSection";
import MotionDesignSection from "../components/MotionDesignSection";
import ServicesSection from "../components/ServicesSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <FloatingDock />
      <HeroSection />
      <TechnologiesSection />
      <AboutSection />
      <EcosystemSection />
      <MobileAppsSection />
      <ProjectsSection />
      <MotionDesignSection />
      <CredentialsSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </>
  );
}
