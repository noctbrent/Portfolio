import { about, stats } from "../data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
            <span className="h-2 w-2 rounded-full bg-amber-600" />About Me</span>
          <span className="font-mono text-xs text-slate-400">Profile</span>
        </div>

        <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
          {about.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4">
        {stats.map((item) => (
          <div key={item.label} className="min-w-0">
            <p className="text-base font-bold text-slate-900 sm:text-lg">
              {item.value}
            </p>
            <p className="truncate font-mono text-[11px] text-slate-500">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}