import { z } from 'zod';

export const PageOverrideSchema = z.object({
  keywords: z.array(z.string().min(1)).optional(),
  featured: z.boolean().optional(),
  category: z.string().min(1).optional(),
});

export const SearchOverridesSchema = z.object({
  categoryByPrefix: z.record(z.string(), z.string().min(1)),
  excludeRoutes: z.array(z.string().min(1)),
  pages: z.record(z.string(), PageOverrideSchema),
});

export const SearchIntentSchema = z.object({
  id: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Intent id must be kebab-case'),
  phrases: z.array(z.string().min(1)).min(1),
  expand: z.array(z.string().min(1)),
  pin: z.array(z.string().startsWith('/')).max(2),
});

export const IntentsFileSchema = z.array(SearchIntentSchema);

export const PageSearchDocSchema = z.object({
  id: z.string().min(1),
  kind: z.literal('page'),
  route: z.string().startsWith('/'),
  url: z.string().startsWith('/'),
  title: z.string().min(1),
  pageTitle: z.string().min(1),
  description: z.string().min(1),
  keywords: z.array(z.string()),
  category: z.string().min(1),
  featured: z.boolean(),
});

export const SectionSearchDocSchema = z.object({
  id: z.string().min(1),
  kind: z.literal('section'),
  route: z.string().startsWith('/'),
  url: z.string().startsWith('/'),
  pageTitle: z.string().min(1),
  heading: z.string().min(1),
  text: z.string().min(20),
});

export const SearchDocSchema = z.discriminatedUnion('kind', [
  PageSearchDocSchema,
  SectionSearchDocSchema,
]);

export const SearchIndexSchema = z.object({
  version: z.number().int().positive(),
  generatedAt: z.string().min(1),
  docs: z.array(SearchDocSchema).min(1),
  intents: IntentsFileSchema,
});
