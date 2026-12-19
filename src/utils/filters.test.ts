import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOLS } from '../data/tools';
import { ARTICLES } from '../data/articles';
import {
  filterArticles,
  filterTools,
  getPageSeo,
  isValidEmail,
  parseHashRoute,
  routeToHash,
} from './filters';

test('filterTools returns all 12 tools when query is empty and category is All', () => {
  const result = filterTools(TOOLS, '', 'All');
  assert.equal(result.length, 12);
});

test('filterTools matches category pill and secondary tags accurately', () => {
  const video = filterTools(TOOLS, '', 'Video');
  assert.ok(video.length >= 3);
  assert.ok(video.some((t) => t.slug === 'capcut'));
  assert.ok(video.some((t) => t.slug === 'runway'));
  assert.ok(video.some((t) => t.slug === 'pictory'));

  const coding = filterTools(TOOLS, '', 'Coding');
  assert.ok(coding.some((t) => t.slug === 'perplexity'));
  assert.ok(coding.some((t) => t.slug === 'chatgpt'));

  const logo = filterTools(TOOLS, '', 'Logo');
  assert.ok(logo.some((t) => t.slug === 'logoai'));
  assert.ok(logo.some((t) => t.slug === 'canva-ai'));
});

test('filterTools live search filters by tool name and category case-insensitively', () => {
  assert.deepEqual(
    filterTools(TOOLS, 'elevenlabs').map((t) => t.slug),
    ['elevenlabs']
  );
  const byCategory = filterTools(TOOLS, 'voice');
  assert.ok(byCategory.some((t) => t.slug === 'elevenlabs'));
  assert.equal(filterTools(TOOLS, 'nonexistent-xyz-tool').length, 0);
});

test('filterTools sorts by rating and alphabetically', () => {
  const byName = filterTools(TOOLS, '', 'All', 'name');
  assert.equal(byName[0].name, 'Canva AI');
  const byRating = filterTools(TOOLS, '', 'All', 'rating');
  assert.ok(byRating[0].rating >= byRating[byRating.length - 1].rating);
});

test('filterArticles searches by title, category, and author', () => {
  assert.equal(filterArticles(ARTICLES, '').length, 6);
  const students = filterArticles(ARTICLES, 'students');
  assert.equal(students[0].slug, 'best-free-ai-tools-for-students');
  const videoOnly = filterArticles(ARTICLES, '', 'VIDEO');
  assert.equal(videoOnly.length, 1);
  assert.equal(videoOnly[0].slug, 'how-to-create-videos-with-ai');
});

test('isValidEmail validates format properly', () => {
  assert.equal(isValidEmail('reader@example.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('   '), false);
  assert.equal(isValidEmail('a@b'), false);
});

test('hash routing round-trips cleanly for all page types', () => {
  const cases = [
    { name: 'home' as const },
    { name: 'tools' as const, initialCategory: 'Video' as const, initialQuery: 'ai' },
    { name: 'tool' as const, slug: 'chatgpt' },
    { name: 'categories' as const },
    { name: 'blog' as const, initialQuery: 'students' },
    { name: 'article' as const, slug: 'best-free-ai-tools-for-students' },
    { name: 'about' as const },
    { name: 'contact' as const },
    { name: 'legal' as const, section: 'privacy' as const },
  ];

  for (const route of cases) {
    const hash = routeToHash(route);
    assert.deepEqual(parseHashRoute(hash), route);
  }
});

test('getPageSeo returns tailored titles and descriptions', () => {
  const home = getPageSeo({ name: 'home' }, TOOLS, ARTICLES);
  assert.ok(home.title.includes('BestFreeAITools'));
  const tool = getPageSeo({ name: 'tool', slug: 'chatgpt' }, TOOLS, ARTICLES);
  assert.ok(tool.title.includes('ChatGPT'));
  const article = getPageSeo(
    { name: 'article', slug: 'best-free-ai-tools-for-students' },
    TOOLS,
    ARTICLES
  );
  assert.ok(article.title.includes('Students'));
});
