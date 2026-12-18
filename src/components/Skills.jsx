import { useState } from "react";
import { skills } from "../data/portfolioData";

const ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const iconMap = {
  JavaScript: `${ICON_BASE}/javascript/javascript-original.svg`,
  React: `${ICON_BASE}/react/react-original.svg`,
  "Node.js": `${ICON_BASE}/nodejs/nodejs-original.svg`,
  "Tailwind CSS": `${ICON_BASE}/tailwindcss/tailwindcss-original.svg`,
  Figma: `${ICON_BASE}/figma/figma-original.svg`,
};

function SkillTile({ name }) {
  const [failed, setFailed] = useState(false);
  const src = iconMap[name];

  return (
    <div
      title={name}
      className="group flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 transition duration-200 hover:-translate-y-1 hover:shadow-md sm:h-24 sm:w-24"
    >
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-10 w-10 object-contain transition duration-200 group-hover:scale-110 sm:h-12 sm:w-12"
        />
      ) : (
        <span className="px-2 text-center text-xs font-semibold leading-tight text-slate-700">
          {name}
        </span>
      )}
    </div>
  );
}

export default function Skills() {
  const [showAll, setShowAll] = useState(false);

  const allSkills = Object.values(skills).flat();
  const columns = [
    allSkills.slice(0, 2), // JavaScript, React
    allSkills.slice(2, 3), // Node.js
    allSkills.slice(3, 5), // Tailwind CSS, Figma
  ];
  const columnOffsets = ["mt-0", "mt-10", "mt-0"];

  return (
    <section id="skills" className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        {/* Badge moved outside the white card */}
        <h2 className="mb-10 text-3xl font-bold text-white">
          My Tech Stack
          <span className="mt-3 block h-1 w-12 rounded bg-indigo-500" />
        </h2>

        {/* White Card */}
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left Side */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Key Technologies &amp; Platforms
              </h2>

              <p className="mt-4 max-w-md text-base leading-relaxed text-white/80">
                I build with modern languages, frameworks, and tools that turn
                ideas into clean, reliable, and scalable web applications.
              </p>

              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="mt-7 inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-[0.98]"
              >
                {showAll ? "Hide Tech Stack" : "Explore Tech Stack"}
              </button>
            </div>

            {/* Right Side: Staggered 5-Tile Grid */}
            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl bg-slate-100/90 p-8">
              <div className="grid grid-cols-3 items-start gap-5 sm:gap-6">
                {columns.map((col, colIndex) => (
                  <div
                    key={colIndex}
                    className={`flex flex-col gap-5 sm:gap-6 ${columnOffsets[colIndex]}`}
                  >
                    {col.map((name) => (
                      <SkillTile key={name} name={name} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Expandable grouped list */}
          {showAll && (
            <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 md:grid-cols-3">
              {Object.entries(skills).map(([group, items]) => (
                <div
                  key={group}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <h3 className="mb-3 text-sm font-semibold text-slate-900">
                    {group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
    </section>
  );
}