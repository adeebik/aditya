"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsMarquee from "@/components/StatsMarquee";
import About from "@/components/About";
import SkillsMarquee from "@/components/SkillsMarquee";
import Experience from "@/components/Experience";
import EducationAccolades from "@/components/EducationAccolades";
import SkillsTools from "@/components/SkillsTools";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ProjectModal, { ProjectData } from "@/components/ProjectModal";
import ResumeModal from "@/components/ResumeModal";
import Toast from "@/components/Toast";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return (
    <main style={{ minHeight: "100vh", position: "relative" }}>
      {/* Sticky Header */}
      <Header onOpenResume={() => setIsResumeOpen(true)} />

      {/* Hero Section */}
      <Hero />

      {/* Continuous Dark Stats Marquee */}
      <StatsMarquee />

      {/* About Section */}
      <About />

      {/* Slanted HR & Analytics Skills Ribbon */}
      <SkillsMarquee />

      {/* Work Experience Timeline */}
      <Experience onOpenResume={() => setIsResumeOpen(true)} />

      {/* Skills & Tools Showcase */}
      <SkillsTools />

      {/* Featured Projects & Case Studies */}
      <Projects onSelectProject={(p) => setSelectedProject(p)} />

      {/* Education, Certifications & Highlights */}
      <EducationAccolades onOpenResume={() => setIsResumeOpen(true)} />

      {/* Contact Section */}
      <Contact onShowToast={(msg) => setToastMessage(msg)} />

      {/* Footer */}
      <Footer />

      {/* Interactive Case Study Modal */}
      <ProjectModal
        key={selectedProject?.id ?? "none"}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Printable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Global Action Toast Notification */}
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </main>
  );
}
