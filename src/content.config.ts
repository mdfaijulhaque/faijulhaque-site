import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// WORK — one Markdown file per project, in src/content/work/
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date().optional(),
    order: z.number().default(100),
    company: z.string().optional(),
    role: z.string().optional(),
    result: z.string().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// BOOKS — one Markdown file per book, in src/content/books/
const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    readThisIf: z.string().optional(),
    status: z.enum(['reading', 'finished']).default('reading'),
    topPick: z.boolean().default(false),
    date: z.coerce.date().optional(),
    order: z.number().default(100),
    cover: z.string().optional(),
    color: z.enum(['ink', 'red', 'paper', 'grey']).default('ink'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// POSTS — for any new section you add later (see README, "Add a new section").
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    section: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, books, posts };
