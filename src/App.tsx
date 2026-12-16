import { inject } from "@vercel/analytics";
import { AppProvider, useApp } from "@/src/lib/app-context";
import { NarrationProvider } from "@/src/lib/narration";
import { Header } from "@/src/components/site/Header";
import { Hero } from "@/src/components/site/Hero";
import { TerminalIntro } from "@/src/components/site/TerminalIntro";
import { Stats } from "@/src/components/site/Stats";
import { Work } from "@/src/components/site/Work";
import { Skills } from "@/src/components/site/Skills";
import { Services } from "@/src/components/site/Services";
import { Process } from "@/src/components/site/Process";
import { Content } from "@/src/components/site/Content";
import { Testimonials } from "@/src/components/site/Testimonials";
import { Contact } from "@/src/components/site/Contact";
import { Footer } from "@/src/components/site/Footer";

inject();

function Page() {
  const { d } = useApp();
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {d.a11y.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TerminalIntro />
        <Stats />
        <Work />
        <Skills />
        <Services />
        <Process />
        <Content />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NarrationProvider>
        <Page />
      </NarrationProvider>
    </AppProvider>
  );
}
