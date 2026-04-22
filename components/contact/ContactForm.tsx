'use client';

import { useState } from 'react';
import { site } from '../../lib/content';

type FormState = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

const initialState: FormState = {
  name: '',
  email: '',
  projectType: '',
  message: '',
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { message?: string; mailto?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? 'Something went wrong while sending your message.');
      }

      setStatus('success');
      setFeedback(payload.message ?? `Thanks. Your message is ready to send to ${site.email}.`);
      setForm(initialState);

      if (payload.mailto) {
        window.location.href = payload.mailto;
      }
    } catch (error) {
      setStatus('error');
      setFeedback(error instanceof Error ? error.message : 'Something went wrong while sending your message.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400">Name</span>
          <input
            required
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/50"
          />
        </label>
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/50"
          />
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-xs uppercase tracking-[0.3em] text-stone-400">Project Type</span>
        <input
          required
          value={form.projectType}
          onChange={(event) => setForm((current) => ({ ...current, projectType: event.target.value }))}
          placeholder="Website, dashboard, branding, redesign..."
          className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/50"
        />
      </label>

      <label className="space-y-2">
        <span className="text-xs uppercase tracking-[0.3em] text-stone-400">Message</span>
        <textarea
          required
          rows={7}
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          placeholder="Tell me about the project, timeline, goals, and any useful links."
          className="w-full rounded-[1.5rem] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/50"
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-stone-950 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'submitting' ? 'Sending' : 'Send Inquiry'}
        </button>
        <a
          href={`mailto:${site.email}`}
          className="text-sm text-stone-400 transition hover:text-white"
        >
          Prefer email directly? {site.email}
        </a>
      </div>

      {feedback ? (
        <p
          className={`rounded-2xl px-4 py-3 text-sm ${
            status === 'success' ? 'bg-emerald-400/10 text-emerald-200' : 'bg-red-400/10 text-red-200'
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
