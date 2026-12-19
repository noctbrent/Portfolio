import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          Featured Projects
        </span>
        <span className="font-mono text-xs text-slate-400">
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4"
          >
            <div>
              <h3 className="line-clamp-2 text-sm font-bold text-slate-900">
                {project.title}
              </h3>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                {project.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 ring-1 ring-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 text-xs font-semibold">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Live Demo ↗
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-slate-900"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}