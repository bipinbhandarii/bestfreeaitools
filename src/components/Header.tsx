import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { AppRoute, CategoryId } from '../types/directory';
import { CATEGORIES } from '../data/categories';
import { BrandLogo } from './BrandLogo';
import { CategoryIcon, getCategoryIconColor } from './CategoryIcon';

interface HeaderProps {
  route: AppRoute;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
  onQuickSearch: (query: string) => void;
}

export function Header({
  route,
  isDark,
  onToggleTheme,
  onNavigate,
  onQuickSearch,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const go = (next: AppRoute) => {
    setMobileOpen(false);
    setCategoriesOpen(false);
    setSearchOpen(false);
    onNavigate(next);
  };

  const handleCategorySelect = (category: CategoryId) => {
    go({ page: 'tools', category });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (!trimmed) {
      go({ page: 'tools' });
      return;
    }
    onQuickSearch(trimmed);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    `relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
      active
        ? 'text-[#2563EB] dark:text-blue-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#2563EB] dark:after:bg-blue-400'
        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go({ page: 'home' });
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
          aria-label="BestFreeAITools Home"
        >
          <BrandLogo />
        </a>

        {/* Center: Navigation */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary navigation"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go({ page: 'home' });
            }}
            className={navLinkClass(route.page === 'home')}
          >
            Home
          </a>
          <a
            href="/tools"
            onClick={(e) => {
              e.preventDefault();
              go({ page: 'tools' });
            }}
            className={navLinkClass(route.page === 'tools' || route.page === 'tool')}
          >
            AI Tools
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              className={`${navLinkClass(route.page === 'categories')} inline-flex items-center gap-1 cursor-pointer`}
            >
              <span>Categories</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  categoriesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 top-full mt-3 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900">
                <a
                  href="/categories"
                  onClick={(e) => {
                    e.preventDefault();
                    go({ page: 'categories' });
                  }}
                  className="mb-1 flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#2563EB] hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-slate-800"
                >
                  <span>View all categories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <div className="my-1 h-px bg-slate-100 dark:bg-slate-800" />
                {CATEGORIES.map((cat) => {
                  const tint = getCategoryIconColor(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategorySelect(cat.id)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
                    >
                      <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${tint.bg} ${tint.text}`}>
                        <CategoryIcon category={cat.id} className="h-3.5 w-3.5" />
                      </span>
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              go({ page: 'blog' });
            }}
            className={navLinkClass(route.page === 'blog' || route.page === 'article')}
          >
            Blog
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              go({ page: 'about' });
            }}
            className={navLinkClass(route.page === 'about')}
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              go({ page: 'contact' });
            }}
            className={navLinkClass(route.page === 'contact')}
          >
            Contact
          </a>
        </nav>

        {/* Right: Search icon, Dark mode toggle, Explore Tools CTA, Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            {isDark ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => go({ page: 'tools' })}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:inline-flex cursor-pointer"
          >
            <span>Explore Tools</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable quick search bar */}
      {searchOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-3xl items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900"
          >
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <label htmlFor="header-search-input" className="sr-only">
              Search AI tools
            </label>
            <input
              id="header-search-input"
              ref={searchInputRef}
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search AI tools by name or category..."
              className="w-full bg-transparent py-1.5 text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                go({ page: 'home' });
              }}
              className={`rounded-xl px-3 py-2.5 text-base font-medium ${
                route.page === 'home'
                  ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Home
            </a>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                go({ page: 'tools' });
              }}
              className={`rounded-xl px-3 py-2.5 text-base font-medium ${
                route.page === 'tools' || route.page === 'tool'
                  ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              AI Tools
            </a>
            <a
              href="/categories"
              onClick={(e) => {
                e.preventDefault();
                go({ page: 'categories' });
              }}
              className={`rounded-xl px-3 py-2.5 text-base font-medium ${
                route.page === 'categories'
                  ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Categories
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                go({ page: 'blog' });
              }}
              className={`rounded-xl px-3 py-2.5 text-base font-medium ${
                route.page === 'blog' || route.page === 'article'
                  ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Blog
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                go({ page: 'about' });
              }}
              className={`rounded-xl px-3 py-2.5 text-base font-medium ${
                route.page === 'about'
                  ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              About
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                go({ page: 'contact' });
              }}
              className={`rounded-xl px-3 py-2.5 text-base font-medium ${
                route.page === 'contact'
                  ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Contact
            </a>
          </div>

          <button
            type="button"
            onClick={() => go({ page: 'tools' })}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            <span>Explore Tools</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </header>
  );
}
