import { z } from 'zod';

export const SearchLogEventTypeSchema = z.enum([
  'search_open',
  'search_query',
  'search_no_results',
  'search_result_click',
]);

export const SearchLogPayloadSchema = z.object({
  type: SearchLogEventTypeSchema,
  sessionId: z.string().uuid(),
  query: z.string().max(100).optional(),
  resultCount: z.number().int().min(0).max(1000).optional(),
  intents: z.array(z.string().max(64)).max(5).optional(),
  route: z.string().max(240).optional(),
  position: z.number().int().min(0).max(100).optional(),
  latencyMs: z.number().min(0).max(60000).optional(),
  method: z.enum(['keyboard', 'button']).optional(),
  kind: z.enum(['page', 'section']).optional(),
});

export type SearchLogPayload = z.infer<typeof SearchLogPayloadSchema>;
