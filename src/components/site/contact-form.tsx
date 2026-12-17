'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  topic: 'SaaS Web Application',
  message: '',
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (form.message.trim().length < 15) {
      setError('Please include a brief project summary (at least 15 characters).');
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        data-search-ignore
        className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-neutral-950">
              Inquiry recorded for {form.name}
            </h3>
            <p className="text-sm leading-relaxed text-neutral-600">
              This is a static demo form with no backend submission. In production,
              your brief regarding <span className="font-medium">{form.topic}</span>{' '}
              would route to an engineering partner at Brightlane Labs.
            </p>
            <div className="pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setForm(INITIAL_STATE);
                  setSubmitted(false);
                }}
              >
                Send another message
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-search-ignore
      noValidate
      className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="text-base font-semibold text-neutral-950">
          Project Inquiry Form
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Demo contact form with client-side validation (no backend required).
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-xs font-medium text-neutral-900"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-neutral-800"
          >
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Alex Rivera"
            className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-neutral-800"
          >
            Work email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="alex@company.com"
            className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-topic"
          className="block text-xs font-medium text-neutral-800"
        >
          Area of interest
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={form.topic}
          onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
          className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
        >
          <option value="SaaS Web Application">SaaS Web Application</option>
          <option value="AI Workflow Automation">AI Workflow Automation</option>
          <option value="Technical SEO & Performance">Technical SEO &amp; Performance</option>
          <option value="Mobile App Development">Mobile App Development</option>
          <option value="Brightlane Software Product">Brightlane Software Product</option>
          <option value="Engineering Fellowship Program">Engineering Fellowship Program</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-neutral-800"
        >
          Project brief
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Outline your goals, timeline, and existing stack..."
          className="w-full rounded-lg border border-neutral-200 bg-white p-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-end">
        <Button type="submit">Submit inquiry</Button>
      </div>
    </form>
  );
}
