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
    <div className="min-h-screen bg-[#f4f6fa] px-3 py-3 font-sans text-slate-900 antialiased sm:px-4 lg:flex lg:min-h-screen lg:flex-col lg:px-5 lg:py-3">
      <main className="mx-auto flex w-full max-w-[1800px] flex-1 flex-col gap-3 lg:min-h-0">
        {/* Top Row: Profile + About */}
        <div className="grid gap-3 lg:grid-cols-[1.35fr_1fr]">
          <Hero onOpenContact={() => setContactOpen(true)} />
          <About />
        </div>

        {/* Middle Row: Tech Stack + Experience & OJT */}
        <div className="grid gap-3 lg:grid-cols-2">
          <div className="min-w-0">
            <Skills />
          </div>
          <div className="min-w-0">
            <ExperienceCard />
          </div>
        </div>

        {/* Bottom Row: Projects + Certifications */}
        <div className="grid shrink-0 gap-3 lg:grid-cols-2">
          <div className="min-w-0">
            <Projects />
          </div>
          <div className="min-w-0 lg:max-h-[290px] lg:overflow-y-auto">
            <CertificationsCard />
          </div>
        </div>
      </main>

      <Contact isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}