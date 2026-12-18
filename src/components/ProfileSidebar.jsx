export default function ProfileSidebar() {
  return (
    <aside className="lg:sticky lg:top-24 bg-[#111827]/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
      {/* Top Row: Avatar + Status Badge */}
      <div className="flex items-start gap-4 mb-6">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face"
          alt="Profile"
          className="w-20 h-20 rounded-xl object-cover border border-slate-700 shrink-0"
        />
        <div className="flex flex-col gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-rose-500/15 text-rose-300 border border-rose-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            Open for 2026 Internships
          </span>
          <span className="font-mono text-xs text-slate-400 pl-1">
            Manila, PH
          </span>
        </div>
      </div>

      {/* Name & Course */}
      <h1 className="font-serif text-4xl font-bold text-white leading-tight mb-2">
        Brent
        <br />
        Joseph
      </h1>
      <p className="text-sky-400 font-semibold text-sm mb-1">
        BSIT • 4th Year Student
      </p>
      <p className="text-slate-400 text-xs leading-relaxed mb-6">
        Technological University of the Philippines — Manila
      </p>

      {/* Academic Metadata */}
      <div className="border-t border-slate-800 pt-5 pb-6 space-y-3.5 text-xs">
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-400 font-medium">Focus</span>
          <span className="text-slate-200 font-medium text-right">
            Data & Backend Systems
          </span>
        </div>
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-400 font-medium">Expected Grad</span>
          <span className="font-mono text-slate-200 text-right">
            June 2026
          </span>
        </div>
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-400 font-medium">
            Academic
            <br />
            Standing
          </span>
          <span className="font-mono text-sky-400 text-right leading-relaxed">
            1.42 GWA • Dean&apos;s
            <br />
            Lister
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <a
          href="#resume"
          className="w-full py-2.5 px-4 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          View Resume Summary
        </a>

        <div className="grid grid-cols-2 gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-medium text-sm text-center transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-medium text-sm text-center transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </aside>
  );
}