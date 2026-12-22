import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          Featured Projects
        </span>
        <span className="font-mono text-xs text-slate-400">
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="grid flex-1 gap-3.5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-sm font-bold leading-snug text-slate-900">
                  {project.title}
                </h3>
                {project.role && (
                  <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500 ring-1 ring-slate-200">
                    {project.role}
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {project.summary}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 ring-1 ring-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-4 border-t border-slate-200/80 pt-2.5 text-xs font-semibold">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Live Demo
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-slate-900"
                >
                  GitHub
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}