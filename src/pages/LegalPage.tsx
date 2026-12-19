interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
        {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
      </h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Last updated: May 2025
      </p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {isPrivacy ? (
          <>
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Local preferences
              </h2>
              <p className="mt-2">
                BestFreeAITools stores your dark mode choice, saved tool bookmarks, and newsletter signup preview inside your browser’s local storage. No account registration is required to browse the directory.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                External tool links
              </h2>
              <p className="mt-2">
                Clicking “Try Free Tool” takes you directly to each third-party website. Please review the privacy policy and terms of any external AI product before uploading sensitive files.
              </p>
            </section>
          </>
        ) : (
          <>
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Directory accuracy
              </h2>
              <p className="mt-2">
                We strive to keep free plan limits, ratings, and descriptions current. Because AI providers adjust pricing and daily quotas frequently, always confirm the latest free tier terms on the tool’s official website.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Fair use
              </h2>
              <p className="mt-2">
                You are welcome to share links to any guide or tool review on bestfreeaitools.online with students, colleagues, and friends.
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
