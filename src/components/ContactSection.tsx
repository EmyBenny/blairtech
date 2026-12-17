import React, { useEffect, useState } from 'react';
import { Check, Copy, ArrowUpRight, Send } from 'lucide-react';

interface ContactSectionProps {
  prefilledTopic?: string;
}

const INQUIRY_SCOPES = [
  'Web / App Build',
  'Social Campaign',
  'Design System',
  'Creator Partnership',
] as const;

const BUDGET_RANGES = ['$3k – $8k', '$8k – $18k', '$18k – $35k', 'Retainer / Advisory'] as const;

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledTopic = '' }) => {
  const [scope, setScope] = useState<string>(INQUIRY_SCOPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    prefilledTopic ? `Hi Blair Tech, I'd love to discuss a build similar to ${prefilledTopic}.` : ''
  );
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (prefilledTopic) {
      setMessage(`Hi Blair Tech, I'd love to discuss a project inspired by ${prefilledTopic}.`);
      setSubmitted(false);
    }
  }, [prefilledTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('dblair936@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('08131546146');
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Please share at least a brief sentence about your timeline or goals.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section aria-labelledby="contact-heading" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left Info Column */}
      <div className="space-y-8 lg:col-span-5">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Collaborations & Consulting
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance"
          >
            Let’s Ship Something Memorable
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Currently booking Q1/Q2 slots for product engineering sprints, mobile app builds, design
            systems, and creator-led brand launch campaigns.
          </p>
        </div>

        <div className="space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Direct Email</p>
            <div className="mt-1.5 flex items-center gap-3">
              <a
                href="mailto:dblair936@gmail.com"
                className="font-mono text-sm font-medium text-zinc-950 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
              >
                dblair936@gmail.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Phone &amp; WhatsApp</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-3">
              <a
                href="tel:08131546146"
                className="font-mono text-sm font-medium text-zinc-950 tabular-nums hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
              >
                08131546146
              </a>
              <a
                href="https://wa.me/2348131546146"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-400 dark:hover:bg-zinc-800"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Availability</p>
            <p className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
              Remote · Working with startups, brands &amp; teams globally
            </p>
          </div>

          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Channels</p>
            <div className="mt-2 flex flex-wrap gap-4 text-sm font-medium text-zinc-800 dark:text-zinc-200">
              {[
                { label: 'Instagram', href: 'https://instagram.com' },
                { label: 'TikTok', href: 'https://tiktok.com' },
                { label: 'YouTube', href: 'https://youtube.com' },
                { label: 'GitHub', href: 'https://github.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Column */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900/60">
        {submitted ? (
          <div className="flex min-h-[360px] flex-col items-start justify-center space-y-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white dark:bg-blue-500 dark:text-zinc-950">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              Inquiry Received
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Thanks, {name}. Your brief for <span className="font-medium text-zinc-950 dark:text-zinc-100">{scope}</span> ({budget}) has been logged. I typically reply within one business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="mt-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Project Scope
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {INQUIRY_SCOPES.map((item) => {
                  const active = scope === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScope(item)}
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-400"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    Error: {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-400"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    Error: {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Estimated Budget
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BUDGET_RANGES.map((item) => {
                  const active = budget === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setBudget(item)}
                      className={`min-h-[38px] rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-600/10 text-blue-600 dark:border-blue-400 dark:bg-blue-400/10 dark:text-blue-400'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-brief"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Project Brief & Timeline
              </label>
              <textarea
                id="contact-brief"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your product goals, target launch window, or campaign deliverables..."
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-400"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  Error: {errors.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Typical response within 24 hours.
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Send Inquiry</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
