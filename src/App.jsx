import { useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import { CertificationsCard, ExperienceCard } from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f6fa] px-3 py-3 font-sans text-slate-900 antialiased sm:px-4 lg:flex lg:h-screen lg:flex-col lg:overflow-hidden lg:px-5 lg:py-3">
      <main className="mx-auto flex w-full max-w-[1800px] flex-1 flex-col gap-3 lg:min-h-0">
        {/* Top Row: Profile + About */}
        <div className="grid gap-3 lg:grid-cols-[1.35fr_1fr]">
          <Hero onOpenContact={() => setContactOpen(true)} />
          <About />
        </div>

        {/* Middle Row: Tech Stack + Experience & OJT + Certifications */}
        <div className="grid gap-3 lg:min-h-0 lg:flex-1 lg:grid-cols-3">
          <div className="lg:min-h-0 lg:overflow-y-auto">
            <Skills />
          </div>
          <div className="lg:min-h-0 lg:overflow-y-auto">
            <ExperienceCard />
          </div>
          <div className="lg:min-h-0 lg:overflow-y-auto">
            <CertificationsCard />
          </div>
        </div>

        {/* Bottom Row: Compact Featured Projects */}
        <div className="shrink-0">
          <Projects />
        </div>
      </main>

      <Contact isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}