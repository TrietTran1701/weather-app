import { z } from 'zod';

export const searchQuerySchema = z.object({
  query: z.string()
    .min(2, 'Search query must be at least 2 characters')
    .max(100, 'Search query must be less than 100 characters')
    .regex(/^[a-zA-ZÀ-ÿ\s,.-]+$/, 'Search query can only contain letters, spaces, commas, dots, and hyphens'),
});

export const locationSchema = z.object({
  name: z.string(),
  lat: z.number(),
  lon: z.number(),
  country: z.string(),
  state: z.string().optional(),
});

export const searchHistoryItemSchema = z.object({
  id: z.string(),
  query: z.string(),
  location: locationSchema,
  timestamp: z.number(),
});

export type SearchQuerySchema = z.infer<typeof searchQuerySchema>;
export type LocationSchema = z.infer<typeof locationSchema>;
export type SearchHistoryItemSchema = z.infer<typeof searchHistoryItemSchema>; 