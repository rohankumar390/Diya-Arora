/**
 * Server-side typed IndexNow utility for diyaarora.com.
 * Do not import into Client Components or expose via unauthenticated public API routes.
 */
import { siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';
import {
  COMING_SOON_PUBLIC_PATHS,
  FULL_SITE_PUBLIC_PATHS,
  INDEXNOW_DEFAULT_KEY,
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOMEPAGE_URL,
  INDEXNOW_HOST,
  INDEXNOW_KEY_FILENAME,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_MAX_URLS_PER_BATCH,
  INDEXNOW_SITEMAP_URL,
  buildIndexNowPayload,
  chunkIndexNowUrls,
  interpretIndexNowStatus,
  normalizeAndValidateIndexNowUrl,
  parseSitemapUrls,
  resolveChangedUrlsFromFiles,
  resolveIndexNowKey,
  resolveKeyLocation,
  submitToIndexNow as submitCore,
  validateIndexNowUrls,
  verifyProductionIndexNowPrerequisites,
} from '@/lib/indexnow-core.mjs';

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export interface IndexNowStatusResult {
  status: number;
  ok: boolean;
  retryable: boolean;
  category: string;
  message: string;
  body: string;
}

export interface IndexNowVerificationResult {
  keyVerified: boolean;
  homepageIndexable: boolean;
  sitemapUrls: string[];
  comingSoonLive: boolean;
}

export interface IndexNowBatchResult {
  payload: IndexNowPayload;
  result: IndexNowStatusResult;
}

export interface IndexNowSubmissionSummary {
  ok: boolean;
  dryRun: boolean;
  verification: IndexNowVerificationResult | null;
  submittedUrls: string[];
  batches: IndexNowBatchResult[];
}

export interface SubmitIndexNowOptions {
  urls?: string | string[];
  key?: string;
  endpoint?: string;
  comingSoon?: boolean;
  allowIndexing?: boolean;
  allowDeleted?: boolean;
  dryRun?: boolean;
  verifyProduction?: boolean;
  fetchImpl?: typeof fetch;
}

export {
  COMING_SOON_PUBLIC_PATHS,
  FULL_SITE_PUBLIC_PATHS,
  INDEXNOW_DEFAULT_KEY,
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOMEPAGE_URL,
  INDEXNOW_HOST,
  INDEXNOW_KEY_FILENAME,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_MAX_URLS_PER_BATCH,
  INDEXNOW_SITEMAP_URL,
  buildIndexNowPayload,
  chunkIndexNowUrls,
  interpretIndexNowStatus,
  normalizeAndValidateIndexNowUrl,
  parseSitemapUrls,
  resolveChangedUrlsFromFiles,
  resolveIndexNowKey,
  resolveKeyLocation,
  validateIndexNowUrls,
  verifyProductionIndexNowPrerequisites,
};

/**
 * Returns the canonical public URLs eligible for IndexNow submission in the current mode.
 */
export function getEligibleIndexNowUrls(
  comingSoon: boolean = isComingSoonMode()
): string[] {
  const paths = comingSoon
    ? [...COMING_SOON_PUBLIC_PATHS]
    : [...FULL_SITE_PUBLIC_PATHS];
  return paths.map((routePath) =>
    routePath === '/'
      ? INDEXNOW_HOMEPAGE_URL
      : `${INDEXNOW_HOMEPAGE_URL}${routePath}`
  );
}

/**
 * Submits URLs to IndexNow using current siteConfig indexing and Coming Soon guards by default.
 */
export async function submitToIndexNow(
  options: SubmitIndexNowOptions = {}
): Promise<IndexNowSubmissionSummary> {
  if (typeof window !== 'undefined') {
    throw new Error('submitToIndexNow must only execute on the server.');
  }

  const comingSoon = options.comingSoon ?? isComingSoonMode();
  const allowIndexing = options.allowIndexing ?? siteConfig.allowSearchIndexing;
  const targetUrls = options.urls ?? getEligibleIndexNowUrls(comingSoon);

  return submitCore({
    urls: targetUrls,
    key: options.key ?? INDEXNOW_DEFAULT_KEY,
    endpoint: options.endpoint ?? INDEXNOW_ENDPOINT,
    comingSoon,
    allowIndexing,
    allowDeleted: options.allowDeleted ?? false,
    dryRun: options.dryRun ?? false,
    verifyProduction: options.verifyProduction ?? true,
    fetchImpl: options.fetchImpl ?? globalThis.fetch,
  });
}
