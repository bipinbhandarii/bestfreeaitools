# BestFreeAITools (`bestfreeaitools.online`)

A modern, fast, responsive directory of the best free AI tools for students, creators, and small businesses. Built with React, Vite, TypeScript, and Tailwind CSS with full light/dark mode support, live search, category filtering, bookmarks, free plan comparisons, blog guides, and dynamic SEO metadata.

## Local Development

```bash
npm install
npm run dev
```

Build and verify for production:

```bash
npm run lint
npx --yes tsx --test src/utils/directory.test.ts
npm run build
npm run preview
```

## Publish with GitHub Pages

This repository includes ready-to-use GitHub publishing files:

- `.github/workflows/deploy.yml` — Automatically type-checks, runs unit tests, builds `dist/`, and deploys to GitHub Pages on every push to `main`.
- `public/404.html` + restore script in `index.html` — Keeps clean SPA URLs (like `/tool/chatgpt` and `/blog`) working on page reload.
- `public/CNAME` — Configured for `bestfreeaitools.online`.
- `public/.nojekyll` — Serves built assets cleanly without Jekyll.
- `public/robots.txt` & `public/sitemap.xml` — Search engine crawling and indexing support.

### Steps

1. Push this project to a GitHub repository on the `main` branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. **Custom domain (`bestfreeaitools.online`)**: Point your DNS `A` records to GitHub Pages IPs (or `CNAME` to `<username>.github.io`) and enable **Enforce HTTPS**.
5. **Hosting without a custom domain (`username.github.io/<repo-name>`)**: Remove `public/CNAME` and change `VITE_BASE_PATH: /` in `.github/workflows/deploy.yml` to `VITE_BASE_PATH: /<repo-name>/`.

## Project Structure

- `src/data/` — 12 curated AI tools, 7 categories, and 6 editorial blog guides
- `src/components/` — Reusable UI shell, hero showcase, tool/article cards, newsletter, and footer
- `src/pages/` — Home, Tools directory, Single Tool review, Categories, Blog, Single Article, About, Contact, and Legal pages
- `src/utils/` — Pure filtering, sorting, validation, routing, and SEO helpers + unit tests
