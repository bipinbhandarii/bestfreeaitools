import React from 'react';
import { RouteView, ToolCategory } from '../types';
import { BrandLogoMark } from './Icons';

interface FooterProps {
  onNavigate: (route: RouteView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, route: RouteView) => {
    e.preventDefault();
    onNavigate(route);
  };

  const footerCategories: ToolCategory[] = ['Video', 'Photo', 'Writing', 'Voice', 'Logo'];
  const topTools = [
    { name: 'ChatGPT', slug: 'chatgpt' },
    { name: 'Canva AI', slug: 'canva-ai' },
    { name: 'Runway', slug: 'runway' },
    { name: 'Leonardo AI', slug: 'leonardo-ai' },
  ];

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80 mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => go(e, { name: 'home' })}
              className="inline-flex items-center gap-2.5"
            >
              <BrandLogoMark className="w-9 h-9" />
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                BestFree<span className="text-blue-600 dark:text-blue-400">AITools</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              Find the best free AI tools to create, learn &amp; grow faster. Reviewed and updated daily.
            </p>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {footerCategories.map((cat) => (
                <li key={cat}>
                  <a
                    href={`#/tools?category=${cat}`}
                    onClick={(e) => go(e, { name: 'tools', initialCategory: cat })}
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#/"
                  onClick={(e) => go(e, { name: 'home' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/tools"
                  onClick={(e) => go(e, { name: 'tools' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  All Tools
                </a>
              </li>
              <li>
                <a
                  href="#/blog"
                  onClick={(e) => go(e, { name: 'blog' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#/about"
                  onClick={(e) => go(e, { name: 'about' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => go(e, { name: 'contact' })}
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Top Tools */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              Top Tools
            </h3>
            <ul className="space-y-2 text-sm">
              {topTools.map((tool) => (
                <li key={tool.slug}>
                  <a
                    href={`#/tool/${tool.slug}`}
                    onClick={(e) => go(e, { name: 'tool', slug: tool.slug })}
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {tool.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-2 flex lg:justify-end items-start gap-2.5">
            {[
              {
                label: 'BestFreeAITools on X',
                href: 'https://x.com',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ),
                color: 'hover:text-slate-900 dark:hover:text-white',
              },
              {
                label: 'BestFreeAITools on YouTube',
                href: 'https://youtube.com',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-red-500">
                    <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                  </svg>
                ),
                color: '',
              },
              {
                label: 'BestFreeAITools on Instagram',
                href: 'https://instagram.com',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-pink-500" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                ),
                color: '',
              },
              {
                label: 'BestFreeAITools on LinkedIn',
                href: 'https://linkedin.com',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-blue-600 dark:text-blue-400">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                ),
                color: '',
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className={`w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 inline-flex items-center justify-center transition-colors ${item.color}`}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 pt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 BestFreeAITools.online — All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="#/legal/privacy"
              onClick={(e) => go(e, { name: 'legal', section: 'privacy' })}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">•</span>
            <a
              href="#/legal/terms"
              onClick={(e) => go(e, { name: 'legal', section: 'terms' })}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Terms of Service
            </a>
            <span aria-hidden="true">•</span>
            <a
              href="#/legal/sitemap"
              onClick={(e) => go(e, { name: 'legal', section: 'sitemap' })}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
