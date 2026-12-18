import { profile } from "../data/portfolioData";
import { SocialLinks } from "./UI";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[85vh] items-center bg-slate-950 px-6"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-indigo-400">
          Hi, I'm {profile.name}
        </p>
        <h1 className="text-4xl font-extrabold text-white sm:text-6xl">
          {profile.role}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-400">
          {profile.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400"
          >
            View Projects
          </a>
          <a
            href={profile.resume}
            download
            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            Download Resume
          </a>
        </div>
        <div className="mt-8">
          <SocialLinks size="h-6 w-6" />
        </div>
      </div>
    </section>
  );
}