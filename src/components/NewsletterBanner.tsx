import { useState } from 'react';
import { Check, CheckCircle2, Mail } from 'lucide-react';
import { validateEmail } from '../utils/directory';

const STORAGE_KEY = 'bfat-newsletter-email';

export function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    const clean = email.trim();
    setError(null);
    setSubscribedEmail(clean);
    setEmail('');
    try {
      localStorage.setItem(STORAGE_KEY, clean);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#60A5FA] px-6 py-9 shadow-[0_20px_48px_-16px_rgba(37,99,235,0.45)] sm:px-10 sm:py-11">
        {/* Soft decorative radial glow */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <h2
              id="newsletter-heading"
              className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Get 5 new free AI tools every week
            </h2>
            <p className="mt-2 text-sm text-blue-100 sm:text-base">
              Join 25,000+ readers. No spam, only useful free tools, tutorials &amp; daily updates.
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                className="mt-5 inline-flex flex-wrap items-center gap-2.5 rounded-2xl bg-white/15 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0" />
                <span>
                  Subscribed! We saved <strong>{subscribedEmail}</strong> for the weekly digest.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribedEmail(null);
                    try {
                      localStorage.removeItem(STORAGE_KEY);
                    } catch {
                      // Ignore
                    }
                  }}
                  className="ml-1 underline underline-offset-2 text-blue-100 hover:text-white cursor-pointer"
                >
                  Change email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5">
                <div className="flex max-w-xl flex-col gap-2.5 rounded-2xl bg-white p-1.5 shadow-md sm:flex-row sm:items-center">
                  <div className="flex flex-1 items-center gap-2 px-3">
                    <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Enter your email"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'newsletter-error' : undefined}
                      className="w-full bg-transparent py-2 text-sm text-slate-900 placeholder-slate-400 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="whitespace-nowrap rounded-xl bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p id="newsletter-error" role="alert" className="mt-2 text-xs font-medium text-amber-100">
                    {error}
                  </p>
                )}
              </form>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-blue-100">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5" /> Free forever
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5" /> Unsubscribe anytime
              </span>
            </div>
          </div>

          {/* Envelope illustration matching mockup */}
          <div className="hidden lg:block" aria-hidden="true">
            <svg width="168" height="118" viewBox="0 0 168 118" fill="none">
              <rect x="26" y="20" width="116" height="78" rx="14" transform="rotate(-6 26 20)" fill="#FFFFFF" fillOpacity="0.95" />
              <path d="M32 34l54 36 52-46" stroke="#BFDBFE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="136" cy="30" r="14" fill="#DBEAFE" fillOpacity="0.8" />
              <path d="M136 22l2.1 5.9 5.9 2.1-5.9 2.1-2.1 5.9-2.1-5.9-5.9-2.1 5.9-2.1 2.1-5.9Z" fill="#2563EB" />
              <path d="M84 56l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5 2.5-6.5Z" fill="#3B82F6" />
              <circle cx="18" cy="76" r="6" fill="#FFFFFF" fillOpacity="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
