import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/tools';
import { RouteView, ToolCategory } from '../types';
import { BrandLogoMark, CategoryIcon } from './Icons';

interface HeaderProps {
  route: RouteView;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (route: RouteView) => void;
  onOpenSearch: () => void;
}

export function Header({
  route,
  darkMode,
  onToggleDarkMode,
  onNavigate,
  onOpenSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
      active
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400'
    }`;

  const go = (next: RouteView) => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
    onNavigate(next);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            go({ name: 'home' });
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
          aria-label="BestFreeAITools home"
        >
          <BrandLogoMark className="w-9 h-9" />
          <span className="flex flex-col leading-none">
            <span className="text-[17px] sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              BestFree<span className="text-blue-600 dark:text-blue-400">AITools</span>
            </span>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 text-right -mt-0.5 tracking-wide">
              .online
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              go({ name: 'home' });
            }}
            className={navLinkClass(route.name === 'home')}
          >
            Home
            {route.name === 'home' && (
              <span className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            )}
          </a>

          <a
            href="#/tools"
            onClick={(e) => {
              e.preventDefault();
              go({ name: 'tools' });
            }}
            className={navLinkClass(route.name === 'tools' || route.name === 'tool')}
          >
            AI Tools
            {(route.name === 'tools' || route.name === 'tool') && (
              <span className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            )}
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              className={`${navLinkClass(route.name === 'categories')} inline-flex items-center gap-1`}
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  categoriesOpen ? 'rotate-180' : ''
                }`}
              />
              {route.name === 'categories' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              )}
            </button>

            {categoriesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50">
                <a
                  href="#/categories"
                  onClick={(e) => {
                    e.preventDefault();
                    go({ name: 'categories' });
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60"
                >
                  <span>All Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                {CATEGORIES.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#/tools?category=${encodeURIComponent(cat.id)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go({ name: 'tools', initialCategory: cat.id as ToolCategory });
                    }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <span
                      className={`w-7 h-7 rounded-lg inline-flex items-center justify-center ${cat.iconBg} ${cat.iconColor}`}
                    >
                      <CategoryIcon category={cat.id} className="w-3.5 h-3.5" />
                    </span>
                    <span>{cat.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#/blog"
            onClick={(e) => {
              e.preventDefault();
              go({ name: 'blog' });
            }}
            className={navLinkClass(route.name === 'blog' || route.name === 'article')}
          >
            Blog
            {(route.name === 'blog' || route.name === 'article') && (
              <span className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            )}
          </a>

          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              go({ name: 'about' });
            }}
            className={navLinkClass(route.name === 'about')}
          >
            About
            {route.name === 'about' && (
              <span className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            )}
          </a>

          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              go({ name: 'contact' });
            }}
            className={navLinkClass(route.name === 'contact')}
          >
            Contact
            {route.name === 'contact' && (
              <span className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            )}
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search AI tools"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {darkMode ? (
              <Sun className="w-[18px] h-[18px]" />
            ) : (
              <Moon className="w-[18px] h-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => go({ name: 'tools' })}
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <span>Explore Tools</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-xl inline-flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-1 shadow-lg">
          {[
            { label: 'Home', route: { name: 'home' as const }, active: route.name === 'home' },
            { label: 'AI Tools', route: { name: 'tools' as const }, active: route.name === 'tools' || route.name === 'tool' },
            { label: 'Categories', route: { name: 'categories' as const }, active: route.name === 'categories' },
            { label: 'Blog', route: { name: 'blog' as const }, active: route.name === 'blog' || route.name === 'article' },
            { label: 'About', route: { name: 'about' as const }, active: route.name === 'about' },
            { label: 'Contact', route: { name: 'contact' as const }, active: route.name === 'contact' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => go(item.route)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                item.active
                  ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => go({ name: 'tools' })}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              <span>Explore All Free Tools</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
