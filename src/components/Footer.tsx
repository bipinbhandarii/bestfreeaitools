import { Github, Globe, Mail, Youtube } from 'lucide-react';
import type { AppRoute } from '../types/directory';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const footerCategories = ['Video', 'Photo', 'Writing', 'Students', 'Logo', 'Voice', 'Coding'] as const;

const topTools = [
  { name: 'ChatGPT', slug: 'chatgpt' },
  { name: 'Canva AI', slug: 'canva-ai' },
  { name: 'Runway', slug: 'runway' },
  { name: 'Leonardo AI', slug: 'leonardo-ai' },
  { name: 'Perplexity', slug: 'perplexity' },
];

export function Footer({ onNavigate }: FooterProps) {
  const linkClass =
    'text-sm text-slate-600 transition-colors hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-blue-400';

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home' });
              }}
              aria-label="BestFreeAITools Home"
            >
              <BrandLogo compact />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Find the best free AI tools to create, learn, and grow faster. Curated reviews updated daily at bestfreeaitools.online.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'contact' });
                }}
                aria-label="Email BestFreeAITools"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-[#2563EB] dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-blue-400"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://bestfreeaitools.online"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-[#2563EB] dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-blue-400"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube tutorials"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-[#2563EB] dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-blue-400"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-[#2563EB] dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-blue-400"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Categories</h3>
            <ul className="mt-3.5 space-y-2.5">
              {footerCategories.map((cat) => (
                <li key={cat}>
                  <a
                    href={`/tools?category=${cat}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'tools', category: cat });
                    }}
                    className={linkClass}
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Quick Links</h3>
            <ul className="mt-3.5 space-y-2.5">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'home' });
                  }}
                  className={linkClass}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/tools"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'tools' });
                  }}
                  className={linkClass}
                >
                  All Tools
                </a>
              </li>
              <li>
                <a
                  href="/categories"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'categories' });
                  }}
                  className={linkClass}
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'blog' });
                  }}
                  className={linkClass}
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'about' });
                  }}
                  className={linkClass}
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'contact' });
                  }}
                  className={linkClass}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Top Tools</h3>
            <ul className="mt-3.5 space-y-2.5">
              {topTools.map((tool) => (
                <li key={tool.slug}>
                  <a
                    href={`/tool/${tool.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'tool', slug: tool.slug });
                    }}
                    className={linkClass}
                  >
                    {tool.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>© 2025 BestFreeAITools.online — All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'privacy' });
              }}
              className="hover:text-[#2563EB] dark:hover:text-blue-400"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'terms' });
              }}
              className="hover:text-[#2563EB] dark:hover:text-blue-400"
            >
              Terms of Use
            </a>
            <a
              href="/categories"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'categories' });
              }}
              className="hover:text-[#2563EB] dark:hover:text-blue-400"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
