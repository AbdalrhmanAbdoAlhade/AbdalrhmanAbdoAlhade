import { useEffect, useState } from "react";
import { AppProvider } from "@/src/lib/app-context";
import { fetchLiveProjects, SNAPSHOT_PROJECTS, type NormalizedProject } from "@/src/lib/projects";
import { FloatingHeader } from "@/src/components/motion/FloatingHeader";
import { BuddyGuide } from "@/src/components/motion/BuddySystem";
import { HeroSection } from "@/src/components/portfolio/HeroSection";
import { NarrativeShowcaseSection } from "@/src/components/portfolio/NarrativeShowcaseSection";
import { LogoDialSection } from "@/src/components/portfolio/LogoDialSection";
import { ProjectsShowcaseSection } from "@/src/components/portfolio/ProjectsShowcaseSection";
import { EngineeringDepthSection } from "@/src/components/portfolio/EngineeringDepthSection";
import { SitesAndContactSection } from "@/src/components/portfolio/SitesAndContactSection";
import { ProjectModal } from "@/src/components/portfolio/ProjectModal";

function PortfolioShell() {
  const [projects, setProjects] = useState<NormalizedProject[]>(SNAPSHOT_PROJECTS);
  const [loadingProjects, setLoadingProjects] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<NormalizedProject | null>(null);

  useEffect(() => {
    let active = true;
    setLoadingProjects(true);
    fetchLiveProjects()
      .then((live) => {
        if (active && live.length > 0) setProjects(live);
      })
      .finally(() => {
        if (active) setLoadingProjects(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--canvas)] text-[var(--ink)]">
      <FloatingHeader />
      <BuddyGuide />

      <main>
        <HeroSection />
        <NarrativeShowcaseSection projects={projects} onOpenProject={setSelectedProject} />
        <LogoDialSection projects={projects} onOpenProject={setSelectedProject} />
        <ProjectsShowcaseSection
          projects={projects}
          loading={loadingProjects}
          onOpenProject={setSelectedProject}
        />
        <EngineeringDepthSection />
        <SitesAndContactSection />
      </main>

      <ProjectModal
        project={selectedProject}
        allProjects={projects}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PortfolioShell />
    </AppProvider>
  );
}
