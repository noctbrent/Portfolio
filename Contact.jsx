import { useState } from "react";
import { profile } from "../data/portfolioData";

function ContactForm() {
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
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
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
        rows={4}
        placeholder="Your message"
        className={field}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      {status === "sent" && (
        <p className="text-xs font-medium text-emerald-600">
          Thanks! Your message was sent.
        </p>
      )}
      {status === "error" && (
        <p className="text-xs font-medium text-red-600">
          Something went wrong. Email {profile.email} directly.
        </p>
      )}
    </form>
  );
}

export default function Contact({ isOpen = true, onClose }) {
  if (onClose && !isOpen) return null;

  if (onClose) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
        onClick={onClose}
      >
        <div
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Get in touch</h2>
              <p className="text-xs text-slate-500">{profile.email}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              ✕
            </button>
          </div>
          <ContactForm />
        </div>
      </div>
    );
  }

  return (
    <section
      id="contact"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="mb-3 text-lg font-bold text-slate-900">Get in touch</h2>
      <ContactForm />
    </section>
  );
}