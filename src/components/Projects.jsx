import { projects } from "../data/portfolioData";
import { Section, Tag } from "./UI";

export default function Projects() {
  return (
    <Section id="projects" title="Featured Projects" alt>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950"
          >
            <div className="aspect-video bg-slate-800">
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{p.summary}</p>
              <p className="mt-3 text-xs text-slate-500">
                <span className="font-semibold text-slate-400">My role:</span>{" "}
                {p.role}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="mt-auto flex gap-4 pt-6 text-sm font-medium">
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-400 hover:text-indigo-300"
                  >
                    Live Demo ↗
                  </a>
                )}
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-white"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}