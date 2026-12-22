import { profile } from "../data/portfolioData";

const icons = {
  github: (
    <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />
  ),
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" />
  ),
  mail: (
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.5 7v.1L12 12.4 19.5 7.1V7L12 12.2Z" />
  ),
};

export const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    {icons[name]}
  </svg>
);

// bg alternates between sections so each one feels distinct
export const Section = ({ id, title, alt, children }) => (
  <section
    id={id}
    className={`px-6 py-20 ${alt ? "bg-slate-900" : "bg-slate-950"}`}
  >
    <div className="mx-auto max-w-5xl">
      <h2 className="mb-10 text-3xl font-bold text-white">
        {title}
        <span className="mt-3 block h-1 w-12 rounded bg-indigo-500" />
      </h2>
      {children}
    </div>
  </section>
);

export const Tag = ({ children }) => (
  <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-indigo-500/30">
    {children}
  </span>
);

export const SocialLinks = ({ size = "h-5 w-5" }) => (
  <div className="flex items-center gap-4">
    <a
      href={profile.github}
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub"
      className="text-slate-400 transition hover:text-white"
    >
      <Icon name="github" className={size} />
    </a>
    <a
      href={profile.linkedin}
      target="_blank"
      rel="noreferrer"
      aria-label="LinkedIn"
      className="text-slate-400 transition hover:text-white"
    >
      <Icon name="linkedin" className={size} />
    </a>
    <a
      href={`mailto:${profile.email}`}
      aria-label="Email"
      className="text-slate-400 transition hover:text-white"
    >
      <Icon name="mail" className={size} />
    </a>
  </div>
);