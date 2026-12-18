import { skills } from "../data/portfolioData";
import { Section, Tag } from "./UI";

export default function Skills() {
  return (
    <Section id="skills" title="Tech Stack">
      <div className="grid gap-6 md:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div
            key={group}
            className="rounded-xl border border-slate-800 bg-slate-900 p-6"
          >
            <h3 className="mb-4 font-semibold text-white">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}