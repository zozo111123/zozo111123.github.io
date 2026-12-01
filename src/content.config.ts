import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

// All site content lives in /content as YAML. The schemas below make the build fail
// loudly if an entry is missing a field or has a typo in a fixed value.

const text = z.object({ title: z.string(), summary: z.string() });

export const collections = {
  publications: defineCollection({
    loader: file('content/publications.yaml'),
    schema: z.object({
      type: z.enum(['journal', 'proceedings', 'preprint']),
      year: z.number().int(),
      title: z.string(),
      authors: z.string(),
      venue: z.string().optional(),
      doi: z.string().optional(),
      url: z.string().optional(),
      lang: z.enum(['he']).optional(),
      status: z.string().optional(),
    }),
  }),
  lectures: defineCollection({
    loader: file('content/lectures.yaml'),
    schema: z.object({
      date: z.string().regex(/^\d{4}(-\d{2})?$/),
      title: z.string(),
      event: z.string(),
      location: z.string(),
      role: z.enum(['keynote', 'plenary', 'invited', 'talk', 'workshop']),
      scope: z.enum(['international', 'local']),
      slides: z.string().optional(),
      video: z.string().optional(),
      page: z.string().optional(),
    }),
  }),
  projects: defineCollection({
    loader: file('content/projects.yaml'),
    schema: z.object({
      order: z.number().int(),
      he: text,
      en: text,
      pubs: z.array(z.string()).default([]),
      link: z.string().optional(),
    }),
  }),
  skills: defineCollection({
    loader: file('content/skills.yaml'),
    schema: z.object({
      name: z.string(),
      he: z.object({ summary: z.string() }),
      en: z.object({ summary: z.string() }),
      link: z.string(),
      tags: z.array(z.string()).default([]),
    }),
  }),
  rankings: defineCollection({
    loader: file('content/rankings.yaml'),
    schema: z.object({
      rank: z.number().int().positive(),
      tied: z.boolean(),
      he: z.object({ field: z.string(), note: z.string().optional() }),
      en: z.object({ field: z.string(), note: z.string().optional() }),
      papers: z.number().int().positive(),
      docs: z.number().int().positive(),
      data: z.string(),
      source: z.string(),
      where: z.string(),
      doi: z.string(),
    }),
  }),
  videos: defineCollection({
    loader: file('content/videos.yaml'),
    schema: z.object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      url: z.string().url(),
      kind: z.enum(['lecture', 'song', 'video', 'interview', 'demo']),
      he: z.object({ title: z.string() }),
      en: z.object({ title: z.string() }),
      thumb: z.string().optional(),
      tall: z.boolean().default(false),
    }),
  }),
  songs: defineCollection({
    loader: file('content/songs.yaml'),
    schema: z.object({
      date: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/),
      he: z.object({ title: z.string(), summary: z.string() }),
      en: z.object({ title: z.string(), summary: z.string() }),
      audio: z.string().optional(),
      video: z.string().optional(),
      link: z.string().optional(),
      cover: z.string().optional(),
      credit: z.string().optional(),
    }).refine((x) => x.audio || x.video || x.link, { message: 'a song needs audio, video or link' }),
  }),
  media: defineCollection({
    loader: file('content/media.yaml'),
    schema: z.object({
      date: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/),
      title: z.string(),
      outlet: z.string(),
      url: z.string(),
      kind: z.enum(['article', 'tv', 'radio', 'podcast', 'video', 'lecture', 'webinar', 'interview', 'post']),
      lang: z.enum(['he', 'en']),
      summary: z.string().optional(),
      hook: z.string().optional(),
      image: z.string().optional(),
    }),
  }),
};
