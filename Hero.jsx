import { profile } from "../data/portfolioData";

export default function Hero({ onOpenContact }) {
  return (
    <section
      id="home"
      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 bg-slate-50 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-700">
          </span>

          <a
            href={profile.resume}
            download
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Resume PDF
          </a>
        </div>

        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
          {profile.photo && (
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-24 w-24 shrink-0 rounded-2xl border border-slate-200 object-cover sm:h-28 sm:w-28"
            />
          )}

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {profile.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-blue-600">
              {profile.role}
              {profile.location ? ` · ${profile.location}` : ""}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {profile.tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onOpenContact}
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Get in touch
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            GitHub 
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            LinkedIn 
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Email
          </button>
        </div>
      </div>
    </section>
  );
}