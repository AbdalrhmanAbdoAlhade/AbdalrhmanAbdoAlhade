import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppProvider } from "@/lib/app-context";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { WorkflowSection } from "@/components/portfolio/WorkflowSection";
import { ArchitectureSection } from "@/components/portfolio/ArchitectureSection";
import { SitesSection } from "@/components/portfolio/SitesSection";
import { ContactSection, Footer } from "@/components/portfolio/ContactSection";
import { IntroTerminal } from "@/components/portfolio/IntroTerminal";
import { BigStats } from "@/components/portfolio/BigStats";
import { BuddyNote } from "@/components/portfolio/BuddyNote";
import { ProjectsCarousel } from "@/components/portfolio/ProjectsCarousel";
import { StackMarquee } from "@/components/portfolio/StackMarquee";
import { VoiceToggle } from "@/components/portfolio/VoiceToggle";
import { BuddyGuide } from "@/components/portfolio/BuddyGuide";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function PortfolioContent() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-emerald-500/30 selection:text-emerald-300">
      <IntroTerminal />
      <VoiceToggle />
      <BuddyGuide />
      <Navbar />
      <main id="top">
        <HeroSection />
        <BigStats />
        <BuddyNote
          ar="هو بنى كل المشاريع دي بإيده، وده استعراض صريح."
          en="He built every one of these. Frankly, it's showing off."
        />
        <ProjectsCarousel />
        <StackMarquee />
        <SkillsSection />
        {/* المشاريع والمنصات المنفذة مباشرة تحت اللغات وأطر العمل الرئيسية */}
        <ProjectsSection />
        <BuddyNote
          ar="لو لسه بتقرا، يبقى فيه فرصة نشتغل مع بعض."
          en="Still reading? That's a good sign we should work together."
        />
        <WorkflowSection />
        <ArchitectureSection />
        <SitesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <PortfolioContent />
      </AppProvider>
    </QueryClientProvider>
  );
}