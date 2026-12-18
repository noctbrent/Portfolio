import { timeline } from "../data/portfolioData";

function AwardIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="5" />
      <path d="M8.5 13 7 21l5-3 5 3-1.5-8" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
    </svg>
  );
}

function parseItem(item) {
  const parts = item.title.split(" — ");
  const role = item.role || parts[0];
  const org = item.org || parts[1] || item.type;
  return { ...item, role, org };
}

export default function Experience() {
  const certItems = timeline
    .filter((item) => {
      const t = item.type.toLowerCase();
      return t === "certification" || t === "badge";
    })
    .map(parseItem);

  const padCount = (n) => String(n).padStart(2, "0");

  return (
    <section id="experience" className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Certifications &amp; Badges
          </h2>
          <p className="mt-2 text-sm text-white/80 sm:text-base">
            Verified certificates, credentials, and digital badges.
          </p>
        </div>

        {/* Divider */}
        <hr className="my-7 border-slate-700" />

        {/* Single Certifications & Badges Card */}
        <div className="overflow-hidden rounded border border-slate-500 bg-white text-slate-900 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-400 bg-[#f1efe9] px-5 py-3 font-mono text-xs uppercase tracking-wider text-slate-700">
            <span className="flex items-center gap-2 font-semibold">
              <span className="inline-block h-2 w-2 rounded-xs bg-amber-500" />
              Certifications &amp; Badges
            </span>
            <span className="text-slate-500">
              {padCount(certItems.length)}
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {certItems.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">
                No certifications or badges added yet.
              </p>
            ) : (
              certItems.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-4 p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded border border-slate-300 bg-[#f4f2ec] text-[#0f4c4c]">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.role}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : item.type.toLowerCase() === "badge" ? (
                        <AwardIcon />
                      ) : (
                        <DocIcon />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold leading-snug text-slate-950 sm:text-base">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-slate-500">
                        {item.org} · {item.period}
                      </p>
                    </div>
                  </div>

                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-sm border border-slate-400 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-800 transition hover:border-slate-900 hover:bg-slate-100"
                    >
                      View ↗
                    </a>
                  ) : (
                    <span className="shrink-0 rounded-sm border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-400">
                      View ↗
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}