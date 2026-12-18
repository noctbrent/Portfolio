import { timeline } from "../data/portfolioData";
import { Section } from "./UI";

export default function Experience() {
  return (
    <Section id="experience" title="Experience, OJT & Certifications">
      <ol className="relative ml-3 border-l border-slate-700">
        {timeline.map((item) => (
          <li key={item.title} className="mb-10 ml-6">
            <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-indigo-500" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {item.type}
            </span>
            <h3 className="mt-1 text-lg font-semibold text-white">
              {item.title}
            </h3>
            <p className="text-sm text-slate-500">{item.period}</p>
            {item.points.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-400">
                {item.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}