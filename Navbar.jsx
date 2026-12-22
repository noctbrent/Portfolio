import { useState } from "react";
import { profile } from "../data/portfolioData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-bold text-white">
          {profile.name.split(" ")[0]}
          <span className="text-indigo-400">.</span>
        </a>
        <ul className="hidden gap-6 text-sm text-slate-300 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="transition hover:text-white"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="text-slate-300 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>
      {open && (
        <ul className="space-y-1 border-t border-slate-800 px-6 py-3 text-slate-300 md:hidden">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block py-2"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}