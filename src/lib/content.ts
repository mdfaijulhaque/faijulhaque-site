import { getCollection } from 'astro:content';

const live = (e: { data: { draft?: boolean } }) => import.meta.env.DEV || !e.data.draft;
const byDate = (a: { data: { date: Date } }, b: { data: { date: Date } }) => b.data.date.valueOf() - a.data.date.valueOf();

export async function getWork() {
  return (await getCollection('work', live)).sort(
    (a, b) => a.data.order - b.data.order || (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0),
  );
}

export async function getBooks() {
  return (await getCollection('books', live)).sort(
    (a, b) => a.data.order - b.data.order || (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0),
  );
}

export async function getPosts(section?: string) {
  const all = (await getCollection('posts', live)).sort(byDate);
  return section ? all.filter((p) => p.data.section === section) : all;
}

export function formatDate(d: Date | undefined, style: 'month' | 'year' = 'month') {
  if (!d) return '';
  return style === 'year'
    ? String(d.getFullYear())
    : d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

export function readingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

import settings from '../data/settings.json';
const RESERVED = ['work', 'books', 'admin', 'images', 'feed.xml', '404'];
export type Section = { name: string; slug: string; title?: string; intro?: string };
/** Extra sections from Site settings, with unsafe or duplicate slugs left out. */
export function extraSections(): Section[] {
  const seen = new Set<string>();
  return (settings.extraSections as Section[])
    .map((s) => ({ ...s, slug: String(s.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') }))
    .filter((s) => s.name && s.slug && !RESERVED.includes(s.slug) && !seen.has(s.slug) && seen.add(s.slug));
}
