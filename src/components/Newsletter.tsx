import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { isValidEmail } from '../utils/filters';
import { NewsletterEnvelopeArt } from './Illustrations';

const STORAGE_KEY = 'bfat_newsletter_email';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setSubscribedEmail(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    const trimmed = email.trim();
    setSubscribedEmail(trimmed);
    setEmail('');
    try {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-blue-600 to-sky-500 px-6 py-8 sm:px-10 sm:py-10 lg:px-12 text-white shadow-lg shadow-blue-600/20">
        {/* Soft background rings */}
        <div
          className="absolute -right-12 -top-16 w-72 h-72 rounded-full bg-white/10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute right-32 -bottom-24 w-64 h-64 rounded-full bg-sky-300/20 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="newsletter-heading"
              className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight text-white"
            >
              Get 5 new free AI tools every week
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-blue-100">
              Join 25,000+ readers. No spam, only useful tools &amp; updates.
            </p>

            {subscribedEmail ? (
              <div className="mt-5 inline-flex items-center gap-2.5 bg-white/15 border border-white/30 rounded-xl px-4 py-3 text-sm font-medium text-white">
                <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                <span>
                  Subscribed with <strong>{subscribedEmail}</strong>. Check your inbox this week!
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 flex flex-col sm:flex-row gap-2.5 max-w-lg"
              >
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
                  autoComplete="email"
                  className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/70 shadow-sm"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-slate-900 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Subscribe
                </button>
              </form>
            )}

            {error && (
              <p role="alert" className="mt-2 text-xs font-semibold text-amber-200">
                {error}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-blue-100">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                Free forever
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                Unsubscribe anytime
              </span>
            </div>
          </div>

          <NewsletterEnvelopeArt />
        </div>
      </div>
    </section>
  );
}
