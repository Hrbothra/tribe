import { z } from 'zod';

/**
 * The content contract is intentionally independent from React components.
 * Editorial tools, build-time validators, and the public site can all consume
 * this contract without sharing rendering concerns.
 */

export const locales = ['en', 'hi', 'mr'] as const;
export const localeSchema = z.enum(locales);
export type Locale = z.infer<typeof localeSchema>;

export const editorialStatusSchema = z.enum([
  'draft',
  'in_review',
  'approved',
  'published',
  'corrected',
  'withdrawn',
]);

export const sourceSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  title: z.string().min(1),
  authors: z.array(z.string().min(1)).default([]),
  publisher: z.string().optional(),
  publishedAt: z.string().optional(),
  locator: z.string().optional(),
  url: z.url().optional(),
  doi: z.string().optional(),
  sourceType: z.enum([
    'community',
    'academic',
    'government',
    'museum',
    'archive',
    'book',
    'journalism',
    'dataset',
    'other',
  ]),
  licence: z.string().optional(),
  accessedAt: z.string().optional(),
  notes: z.string().optional(),
});
export type Source = z.infer<typeof sourceSchema>;

export const claimSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  text: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
  locale: localeSchema,
  status: z.enum(['draft', 'reviewed', 'published', 'withdrawn']),
  reviewedBy: z.string().optional(),
  reviewedAt: z.string().optional(),
});
export type Claim = z.infer<typeof claimSchema>;

export const mediaAssetSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  kind: z.enum(['image', 'audio', 'video', 'document']),
  src: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().optional(),
  credit: z.string().optional(),
  sourceIds: z.array(z.string()).default([]),
  licenceStatus: z.enum(['owned', 'licensed', 'community-consented', 'restricted', 'unknown']),
  publicDerivative: z.boolean().default(true),
  protectedDownload: z.boolean().default(false),
  transcript: z.string().optional(),
  notes: z.string().optional(),
});
export type MediaAsset = z.infer<typeof mediaAssetSchema>;

export const timelineEventSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  dateLabel: z.string().min(1),
  sortKey: z.number(),
  title: z.string().min(1),
  summary: z.string().min(1),
  regionIds: z.array(z.string()).default([]),
  claimIds: z.array(z.string()).default([]),
  mediaIds: z.array(z.string()).default([]),
});
export type TimelineEvent = z.infer<typeof timelineEventSchema>;

export const dataSetSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  unit: z.string().optional(),
  sourceIds: z.array(z.string()).min(1),
  columns: z.array(z.object({ id: z.string(), label: z.string() })).min(1),
  rows: z.array(z.record(z.string(), z.string().or(z.number()))),
});
export type DataSet = z.infer<typeof dataSetSchema>;

export const themeAssignmentSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  background: z.string(),
  surface: z.string(),
  text: z.string(),
  mutedText: z.string(),
  accent: z.string(),
  accentContrast: z.string(),
  motionProfile: z.enum(['quiet', 'immersive']),
  rationale: z.string().min(1),
});
export type ThemeAssignment = z.infer<typeof themeAssignmentSchema>;

export const communityProfileSchema = z.object({
  schemaVersion: z.literal(1),
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  preferredName: z.string().min(1),
  alternateNames: z.array(z.string()).default([]),
  publicCategory: z.literal('tribes'),
  locales: z.array(localeSchema).length(3),
  status: editorialStatusSchema,
  regions: z.array(z.string()).min(1),
  languages: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  themeId: z.string().min(1),
  requiredChapterKeys: z.array(z.string()).min(1),
  coverageNotes: z.array(z.string()).default([]),
  sourceIds: z.array(z.string()).min(1),
});
export type CommunityProfile = z.infer<typeof communityProfileSchema>;

export const contentPackageSchema = z.object({
  profile: communityProfileSchema,
  theme: themeAssignmentSchema,
  sources: z.array(sourceSchema),
  claims: z.array(claimSchema),
  media: z.array(mediaAssetSchema),
  timeline: z.array(timelineEventSchema),
  dataSets: z.array(dataSetSchema).default([]),
  localizedChapters: z.record(localeSchema, z.string().min(1)),
});
export type ContentPackage = z.infer<typeof contentPackageSchema>;

export const REQUIRED_CHAPTER_KEYS = [
  'identity',
  'history',
  'geography',
  'language',
  'livelihood',
  'food',
  'arts-and-architecture',
  'beliefs-and-festivals',
  'timeline',
  'contemporary-life',
  'people-and-relationships',
  'sources',
] as const;

