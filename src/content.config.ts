import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  h1: z.string().optional(),
  description: z.string(),
  section: z.enum(['find', 'ranking', 'plans', 'coupons', 'guides', 'clients', 'network', 'research']),
  slug: z.string(),
  contentGrade: z.enum(['S++', 'S+', 'S', 'A', 'B', 'C', 'T']),
  topicLevel: z.enum(['L1', 'L2', 'L3', 'L4']),
  pillarId: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()).default([]),
  primaryIntent: z.string(),
  answerFirst: z.string(),
  updatedAt: z.string(),
  accentTheme: z.enum(['glacier', 'indigo', 'emerald', 'amber', 'violet', 'rose']).default('glacier'),
  evidenceIds: z.array(z.string()).default([]),
  relatedLinks: z
    .array(
      z.object({
        label: z.string(),
        href: z.string(),
        desc: z.string().optional(),
      })
    )
    .default([]),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .default([]),
  showLeadSpotlight: z.boolean().default(false),
  showPlanMatrix: z.boolean().default(false),
});

const articles = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
    generateId: ({ entry }) => entry.replace(/\.md$/i, ''),
  }),
  schema: articleSchema,
});

export const collections = { articles };
