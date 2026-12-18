import { useState } from "react";
import { profile } from "../data/portfolioData";
import { Section } from "./UI";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none";

  return (
    <Section id="contact" title="Get in Touch" alt>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-slate-300">
            Open to full-time junior roles, OJT/internships, and freelance
            projects.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block font-medium text-indigo-400 hover:text-indigo-300"
          >
            {profile.email}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" required placeholder="Your name" className={field} />
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className={field}
          />
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Your message"
            className={field}
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-sm text-emerald-400">
              Thanks! Your message was sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400">
              Something went wrong. Please email me directly.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}