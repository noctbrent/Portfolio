import { profile, timeline } from "../data/portfolioData";

function parseEntry(item) {
  const parts = item.title.split(" — ");
  return {
    ...item,
    role: item.role || parts[0],
    org: item.org || parts[1] || item.type,
  };
}

export function ExperienceCard() {
  const items = timeline
    .filter((item) => {
      const t = item.type.toLowerCase();
      return t !== "certification" && t !== "badge";
    })
    .map(parseEntry);

  return (
    <section
      id="experience"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 font-mono text-large uppercase tracking-wider text-slate-700">
        <span className="inline-flex items-center gap-2 font-semibold">
          <span className="h-2 w-2 rounded-full bg-amber-600" />
          Experience & OJT
        </span>
        <span className="text-slate-400">
          {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {items.length === 0 ? (
          <div className="p-5 text-sm text-slate-500">
            No OJT or role entries yet. Add items with{" "}
            <code className="font-mono text-xs text-slate-700">type: "OJT"</code>{" "}
            in <code className="font-mono text-xs text-slate-700">portfolioData.js</code>.
          </div>
        ) : (
          items.map((item) => (
            <article key={item.title} className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">{item.role}</h3>
                <span className="font-mono text-[11px] text-slate-400">
                  {item.period}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-blue-600">
                  {item.org}
                </span>
                {item.badge && (
                  <span className="rounded bg-amber-500 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              {item.points?.length > 0 && (
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.points.join(" ")}
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export function CertificationsCard() {
  const certs = timeline
    .filter((item) => {
      const t = item.type.toLowerCase();
      return t === "certification" || t === "badge";
    })
    .map(parseEntry);

  return (
    <section
      id="certifications"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 font-mono text-large uppercase tracking-wider text-slate-700">
        <span className="inline-flex items-center gap-2 font-semibold">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          Certifications
        </span>
        <div className="flex items-center gap-3">
          {profile.credly && (
            <a
              href={profile.credly}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-semibold text-blue-600 hover:underline"
            >
              Credly 
            </a>
          )}
          <span className="text-slate-400">
            {String(certs.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {certs.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-3 p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.role}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-contain p-1"
                  />
                ) : (
                  <span className="font-mono text-xs font-bold text-blue-600">
                    CERT
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-slate-900">
                  {item.role}
                </h3>
                <p className="truncate font-mono text-[11px] text-slate-500">
                  {item.org} · {item.period}
                </p>
              </div>
            </div>

            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                View 
              </a>
            ) : (
              <span className="shrink-0 rounded-lg border border-slate-100 px-3 py-1.5 font-mono text-xs text-slate-400">
                View 
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Experience() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ExperienceCard />
      <CertificationsCard />
    </div>
  );
}