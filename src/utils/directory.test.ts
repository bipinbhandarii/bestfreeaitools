import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOLS } from '../data/tools';
import { ARTICLES } from '../data/articles';
import {
  buildPath,
  buildSeoMeta,
  filterArticles,
  filterTools,
  getCategoryToolCount,
  getRelatedTools,
  parseReviewCount,
  parseRoute,
  sortTools,
  validateContactForm,
  validateEmail,
} from './directory';

test('parseReviewCount converts k suffixes accurately', () => {
  assert.equal(parseReviewCount('12.4k'), 12400);
  assert.equal(parseReviewCount('9.8k'), 9800);
  assert.equal(parseReviewCount('450'), 450);
  assert.equal(parseReviewCount('1.2m'), 1200000);
});

test('filterTools filters by category including secondary tags', () => {
  const all = filterTools(TOOLS, 'All', '');
  assert.equal(all.length, 12);

  const video = filterTools(TOOLS, 'Video', '');
  assert.ok(video.some((tool) => tool.slug === 'runway'));
  assert.ok(video.some((tool) => tool.slug === 'capcut'));
  assert.ok(video.some((tool) => tool.slug === 'pictory'));

  const coding = filterTools(TOOLS, 'Coding', '');
  assert.ok(coding.length >= 2);
  assert.ok(coding.some((tool) => tool.slug === 'chatgpt'));
});

test('filterTools matches live search across name and category', () => {
  const byName = filterTools(TOOLS, 'All', 'runway');
  assert.equal(byName.length, 1);
  assert.equal(byName[0].name, 'Runway');

  const byCategory = filterTools(TOOLS, 'All', 'voice');
  assert.ok(byCategory.some((tool) => tool.slug === 'elevenlabs'));

  const combinedMiss = filterTools(TOOLS, 'Voice', 'logoai');
  assert.equal(combinedMiss.length, 0);
});

test('sortTools supports rating, reviews, and alphabetical order', () => {
  const byName = sortTools(TOOLS, 'name');
  assert.equal(byName[0].name, 'Canva AI');

  const byReviews = sortTools(TOOLS, 'reviews');
  assert.equal(byReviews[0].slug, 'chatgpt');

  const byRating = sortTools(TOOLS, 'rating');
  assert.ok(byRating[0].rating >= byRating[byRating.length - 1].rating);
});

test('getCategoryToolCount returns non-zero counts for all 7 categories', () => {
  const cats = ['Video', 'Photo', 'Writing', 'Students', 'Logo', 'Voice', 'Coding'] as const;
  for (const cat of cats) {
    assert.ok(getCategoryToolCount(TOOLS, cat) > 0, `expected tools in ${cat}`);
  }
});

test('getRelatedTools excludes the active tool and returns requested count', () => {
  const chatgpt = TOOLS.find((t) => t.slug === 'chatgpt')!;
  const related = getRelatedTools(TOOLS, chatgpt, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((item) => item.slug !== 'chatgpt'));
});

test('filterArticles matches title, category, and author', () => {
  const students = filterArticles(ARTICLES, 'students');
  assert.equal(students.length, 1);
  assert.equal(students[0].slug, '10-best-free-ai-tools-for-students-in-2025');

  const video = filterArticles(ARTICLES, '', 'Video');
  assert.equal(video.length, 1);
});

test('email and contact validation reject empty or invalid input', () => {
  assert.ok(validateEmail(''));
  assert.ok(validateEmail('not-an-email'));
  assert.equal(validateEmail('reader@example.com'), null);

  const badContact = validateContactForm({
    name: 'A',
    email: 'bad',
    topic: 'Feedback',
    message: 'Hi',
  });
  assert.ok(badContact.name);
  assert.ok(badContact.email);
  assert.ok(badContact.message);

  const goodContact = validateContactForm({
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    topic: 'Submit a Tool',
    message: 'Please review this free audio cleanup utility.',
  });
  assert.deepEqual(goodContact, {});
});

test('route parsing, path building, and SEO meta stay in sync', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/tool/chatgpt'), { page: 'tool', slug: 'chatgpt' });
  assert.deepEqual(parseRoute('/tools', '?category=Video&q=cap'), {
    page: 'tools',
    category: 'Video',
    query: 'cap',
  });
  assert.equal(
    buildPath({ page: 'tools', category: 'Video', query: 'cap' }),
    '/tools?category=Video&q=cap'
  );

  const seo = buildSeoMeta({ page: 'tool', slug: 'chatgpt' }, TOOLS, ARTICLES);
  assert.ok(seo.title.includes('ChatGPT'));
  assert.ok(seo.description.length > 40);
  assert.equal(seo.jsonLd?.['@type'], 'SoftwareApplication');
});
