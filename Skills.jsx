import { useMemo, useState } from "react";
import { skillMeta, skills } from "../data/portfolioData";

const FILTERS = ["Frontend", "Backend", "Tools"];

function inferCategory(name) {
  if (skillMeta[name]?.category) return skillMeta[name].category;
  const lower = name.toLowerCase();
  if (lower.includes("node") || lower.includes("sql") || lower.includes("php")) {
    return "Backend";
  }
  if (lower.includes("figma") || lower.includes("git") || lower.includes("docker")) {
    return "Tools";
  }
  return "Frontend";
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("Frontend");

  const items = useMemo(() => {
    const flat = Object.values(skills).flat();
    return flat.map((name) => ({
      name,
      category: inferCategory(name),
      note: skillMeta[name]?.note || "Stack item",
    }));
  }, []);

  const filtered =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <section
      id="skills"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
        <span className="inline-flex items-center gap-2 font-mono text-large font-semibold uppercase tracking-wider text-slate-700">
          <span className="h-2 w-2 rounded-full bg-blue-600"/>Tech Stack</span>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 font-mono text-[11px]">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveFilter(tab)}
              className={`rounded-md px-2 py-1 font-medium transition ${
                activeFilter === tab
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <ul className="divide-y divide-slate-100">
        {filtered.map((item) => (
          <li
            key={item.name}
            className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-slate-50 font-mono text-[10px] font-bold text-slate-700">
                {item.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="font-semibold text-slate-900">{item.name}</span>
            </div>
            <span className="font-mono text-xs text-slate-400">{item.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}