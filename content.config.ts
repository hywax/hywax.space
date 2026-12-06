import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

const project = z.object({
  name: z.string(),
  description: z.string(),
  link: z.string(),
  icon: z.string().optional(),
})

const schema = z.object({
  publishedAt: z.string().optional(),
  readingMinutes: z.number().optional(),
  groups: z.array(z.object({
    title: z.string(),
    projects: z.array(project),
  })).optional(),
})

export default defineContentConfig({
  collections: {
    en: defineCollection({
      type: 'page',
      schema,
      source: { include: 'en/**/*.md', prefix: '/' },
    }),
    ru: defineCollection({
      type: 'page',
      schema,
      source: { include: 'ru/**/*.md', prefix: '/ru' },
    }),
  },
})
