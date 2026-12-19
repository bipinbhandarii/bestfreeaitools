import React from 'react';
import { ARTICLES } from '../data/articles';
import { TOOLS } from '../data/tools';
import { RouteView } from '../types';

interface LegalPageProps {
  section: 'privacy' | 'terms' | 'sitemap';
  onNavigate: (route: RouteView) => void;
}

export function LegalPage({ section, onNavigate }: LegalPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {section === 'privacy' && (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Last updated: May 2025
          </p>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            BestFreeAITools (bestfreeaitools.online) respects your privacy. Preferences such as dark mode, bookmarked tools, and newsletter confirmation state are stored locally in your browser so the site stays fast without requiring an account.
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            External Links
          </h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Tool buttons link directly to third-party AI websites. Each external service maintains its own privacy policy and terms, which we recommend reviewing before uploading sensitive data.
          </p>
        </div>
      )}

      {section === 'terms' && (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Last updated: May 2025
          </p>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Information about free plans, limits, and features is provided for educational and comparison purposes. Software providers may update pricing, quotas, or availability at any time.
          </p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Acceptable Use
          </h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            You may browse, share, and bookmark listings on bestfreeaitools.online freely. Please credit the original source when referencing our editorial guides.
          </p>
        </div>
      )}

      {section === 'sitemap' && (
        <div className="space-y-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Sitemap
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-3">
                Main Pages
              </h2>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Home', route: { name: 'home' as const } },
                  { label: 'All AI Tools', route: { name: 'tools' as const } },
                  { label: 'Categories', route: { name: 'categories' as const } },
                  { label: 'Blog', route: { name: 'blog' as const } },
                  { label: 'About', route: { name: 'about' as const } },
                  { label: 'Contact', route: { name: 'contact' as const } },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-3">
                Free AI Tools ({TOOLS.length})
              </h2>
              <ul className="space-y-2 text-sm">
                {TOOLS.map((tool) => (
                  <li key={tool.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'tool', slug: tool.slug })}
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {tool.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-3">
                Articles ({ARTICLES.length})
              </h2>
              <ul className="space-y-2 text-sm">
                {ARTICLES.map((article) => (
                  <li key={article.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ name: 'article', slug: article.slug })
                      }
                      className="text-blue-600 dark:text-blue-400 hover:underline text-left"
                    >
                      {article.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
