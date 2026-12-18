import { profile, about } from "../data/portfolioData";
import { Section } from "./UI";

export default function About() {
  return (
    <Section id="about" title="About Me" alt>
      <div className="grid items-center gap-10 md:grid-cols-3">
        {profile.photo && (
          <img
            src={profile.photo}
            alt={profile.name}
            loading="lazy"
            className="mx-auto h-56 w-56 rounded-2xl object-cover ring-1 ring-slate-700 md:col-span-1"
          />
        )}
        <div
          className={`space-y-4 text-slate-300 ${
            profile.photo ? "md:col-span-2" : "md:col-span-3"
          }`}
        >
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}