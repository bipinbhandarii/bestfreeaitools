import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { RouteView } from '../types';
import { Newsletter } from '../components/Newsletter';

interface AboutPageProps {
  onNavigate: (route: RouteView) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <section className="hero-surface border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About bestfreeaitools.online</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
            Helping everyone find genuinely useful free AI tools
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            New AI apps launch every day, but many hide behind steep subscriptions after one click. We test, organize, and document the tools that offer real value on a free plan.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Highlights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
              title: 'Free-Plan Verified',
              body: 'Every listing clearly calls out what is actually included free, plus any watermarks or monthly limits.',
            },
            {
              icon: <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
              title: 'Built for Real Workflows',
              body: 'Organized around what students, creators, developers, and small teams actually want to finish faster.',
            },
            {
              icon: <CheckCircle2 className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
              title: 'Simple & Fast Guides',
              body: 'Clear pros, cons, and step-by-step instructions without jargon or bloated marketing copy.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 card-shadow"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </section>

        {/* How We Review */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-7 sm:p-10 card-shadow">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
            How We Pick Tools for Our Directory
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Before adding a tool to BestFreeAITools, our editors test the signup flow, free usage quota, output quality, and ease of use on both desktop and mobile browsers.
          </p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-700 dark:text-slate-300">
            {[
              'Must offer a working free plan or meaningful free trial',
              'Clear pricing transparency with zero hidden downloads',
              'Documented pros, cons, and realistic limitations',
              'Direct links to the official tool website only',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'tools' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              <span>Browse Free Tools</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'contact' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400 text-sm font-semibold"
            >
              <span>Submit a Free Tool</span>
            </button>
          </div>
        </section>
      </div>

      <Newsletter />
    </div>
  );
}
