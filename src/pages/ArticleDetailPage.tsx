import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import type { AppRoute, Article, Tool } from '../types/directory';
import { getToolsBySlugs } from '../utils/directory';
import { ArticleCover } from '../components/ArticleCover';
import { ToolCard } from '../components/ToolCard';
import { ArticleCard } from '../components/ArticleCard';

interface ArticleDetailPageProps {
  article?: Article;
  allArticles: Article[];
  tools: Tool[];
  onNavigate: (route: AppRoute) => void;
}

export function ArticleDetailPage({
  article,
  allArticles,
  tools,
  onNavigate,
}: ArticleDetailPageProps) {
  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Article not found</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          This guide may have been moved or renamed.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'blog' })}
          className="mt-6 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const relatedTools = getToolsBySlugs(tools, article.relatedToolSlugs);
  const moreArticles = allArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'home' });
          }}
          className="hover:text-[#2563EB] dark:hover:text-blue-400"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'blog' });
          }}
          className="hover:text-[#2563EB] dark:hover:text-blue-400"
        >
          Blog
        </a>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-slate-900 dark:text-white">
          {article.title}
        </span>
      </nav>

      <article className="mx-auto max-w-3xl">
        <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#2563EB] dark:bg-blue-950/70 dark:text-blue-300">
          {article.category}
        </span>

        <h1 className="mt-4 text-balance text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {article.title}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {article.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white ${article.authorColor}`}
              aria-hidden="true"
            >
              {article.authorInitials}
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {article.author}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            {article.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 shadow-sm dark:border-slate-800">
          <ArticleCover variant={article.coverVariant} className="aspect-[16/9] w-full" />
        </div>

        {/* Clean reading typography with H2 headings */}
        <div className="mt-10 space-y-9 text-[16px] leading-[1.8] text-slate-700 dark:text-slate-300">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {section.heading}
              </h2>
              <div className="mt-3.5 space-y-4">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.callout && (
                <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-sm font-medium leading-relaxed text-slate-800 dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-100">
                  {section.callout}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'blog' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] dark:text-blue-400 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all articles</span>
          </button>
        </div>
      </article>

      {/* Related Tools Section */}
      {relatedTools.length > 0 && (
        <section
          aria-labelledby="article-related-tools"
          className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800"
        >
          <h2
            id="article-related-tools"
            className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white"
          >
            Related Free AI Tools
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Tools mentioned in this guide that you can try for free right now.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                onOpen={(slug) => onNavigate({ page: 'tool', slug })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Keep reading */}
      <section aria-labelledby="more-articles-heading" className="mt-14">
        <h2
          id="more-articles-heading"
          className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white"
        >
          More Guides
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {moreArticles.map((item) => (
            <ArticleCard
              key={item.slug}
              article={item}
              onOpen={(slug) => onNavigate({ page: 'article', slug })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
