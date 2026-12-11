export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const INDEXNOW_HOST = 'www.diyaarora.com';
export const INDEXNOW_DEFAULT_KEY = '191a074878eb4976950b2bf5b7e92439';
export const INDEXNOW_KEY_FILENAME = `${INDEXNOW_DEFAULT_KEY}.txt`;
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY_FILENAME}`;
export const INDEXNOW_HOMEPAGE_URL = `https://${INDEXNOW_HOST}`;
export const INDEXNOW_SITEMAP_URL = `https://${INDEXNOW_HOST}/sitemap.xml`;
export const INDEXNOW_MAX_URLS_PER_BATCH = 10_000;

export const COMING_SOON_PUBLIC_PATHS = Object.freeze(['/']);
export const FULL_SITE_PUBLIC_PATHS = Object.freeze([
  '/',
  '/mental-wellbeing',
  '/tarot-card-reading',
  '/contact',
  '/privacy-policy',
  '/disclaimer',
]);

const FORBIDDEN_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\.0\.0\.1$/,
  /^0\.0\.0\.0$/,
  /\.local$/i,
  /\.vercel\.app$/i,
  /^diyaarora\.com$/i,
];

const FORBIDDEN_PATH_PREFIXES = [
  '/api',
  '/images/',
  '/icons/',
  '/_next/',
  '/191a074878eb4976950b2bf5b7e92439.txt',
];

const COMING_SOON_TRIGGER_PATHS = [
  'src/app/page.tsx',
  'src/app/layout.tsx',
  'src/app/globals.css',
  'src/app/manifest.ts',
  'src/app/opengraph-image.tsx',
  'src/app/sitemap.ts',
  'src/components/sections/ComingSoonView.tsx',
  'src/components/ui/Logo.tsx',
  'src/components/providers/GoogleAnalyticsManager.tsx',
  'src/lib/seo.ts',
];

/**
 * Validates that an IndexNow key conforms to the IndexNow protocol specification.
 * @param {string | undefined} rawKey
 * @returns {string}
 */
export function resolveIndexNowKey(rawKey = INDEXNOW_DEFAULT_KEY) {
  const key = String(rawKey || '').trim();
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error(
      'Invalid IndexNow key. Must be 8-128 alphanumeric or hyphen characters.'
    );
  }
  return key;
}

/**
 * Resolves the canonical key file URL for the production host.
 * @param {string} [key]
 * @returns {string}
 */
export function resolveKeyLocation(key = INDEXNOW_DEFAULT_KEY) {
  const validKey = resolveIndexNowKey(key);
  return `https://${INDEXNOW_HOST}/${validKey}.txt`;
}

/**
 * Parses and validates a single URL or path for IndexNow submission.
 * @param {string} input
 * @param {{ comingSoon?: boolean; allowDeleted?: boolean }} [options]
 * @returns {string}
 */
export function normalizeAndValidateIndexNowUrl(
  input,
  { comingSoon = true, allowDeleted = false } = {}
) {
  const trimmed = String(input || '').trim();
  if (!trimmed) {
    throw new Error('Cannot validate an empty URL for IndexNow submission.');
  }

  let parsed;
  if (trimmed.startsWith('/')) {
    parsed = new URL(trimmed, INDEXNOW_HOMEPAGE_URL);
  } else {
    parsed = new URL(trimmed);
  }

  const hostname = parsed.hostname.toLowerCase();
  if (FORBIDDEN_HOST_PATTERNS.some((pattern) => pattern.test(hostname))) {
    throw new Error(
      `Refusing non-canonical or non-production host "${hostname}" in IndexNow URL: ${trimmed}`
    );
  }

  if (parsed.protocol !== 'https:' || hostname !== INDEXNOW_HOST) {
    throw new Error(
      `IndexNow URL must use https://${INDEXNOW_HOST}: received ${trimmed}`
    );
  }

  if (parsed.search || parsed.hash) {
    throw new Error(
      `IndexNow URLs must not contain query parameters or fragments: ${trimmed}`
    );
  }

  const cleanPath =
    parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/+$/, '');
  const lowerPath = cleanPath.toLowerCase();

  if (
    FORBIDDEN_PATH_PREFIXES.some(
      (prefix) =>
        lowerPath === prefix ||
        lowerPath.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`)
    )
  ) {
    throw new Error(
      `Refusing private, API, or asset path in IndexNow URL: ${cleanPath}`
    );
  }

  const allowedPaths = comingSoon
    ? COMING_SOON_PUBLIC_PATHS
    : FULL_SITE_PUBLIC_PATHS;

  if (!allowedPaths.includes(cleanPath)) {
    if (comingSoon) {
      throw new Error(
        `Coming Soon mode only allows submitting ${INDEXNOW_HOMEPAGE_URL}. Blocked unpublished path: ${cleanPath}`
      );
    }
    if (!allowDeleted) {
      throw new Error(
        `Path "${cleanPath}" is not a recognized public route (${FULL_SITE_PUBLIC_PATHS.join(', ')}). Pass allowDeleted to submit intentionally removed URLs.`
      );
    }
  }

  return cleanPath === '/'
    ? INDEXNOW_HOMEPAGE_URL
    : `${INDEXNOW_HOMEPAGE_URL}${cleanPath}`;
}

/**
 * Validates and deduplicates individual or bulk URLs for IndexNow.
 * @param {string | string[]} urls
 * @param {{ comingSoon?: boolean; allowIndexing?: boolean; allowDeleted?: boolean }} [options]
 * @returns {string[]}
 */
export function validateIndexNowUrls(
  urls,
  { comingSoon = true, allowIndexing = true, allowDeleted = false } = {}
) {
  if (!allowIndexing) {
    throw new Error(
      'Search indexing is disabled (NEXT_PUBLIC_ALLOW_INDEXING=false). Refusing IndexNow submission.'
    );
  }

  const list = Array.isArray(urls) ? urls : [urls];
  if (list.length === 0) {
    throw new Error('At least one URL is required for IndexNow submission.');
  }

  const seen = new Set();
  const validated = [];
  for (const item of list) {
    const normalized = normalizeAndValidateIndexNowUrl(item, {
      comingSoon,
      allowDeleted,
    });
    if (!seen.has(normalized)) {
      seen.add(normalized);
      validated.push(normalized);
    }
  }

  return validated;
}

/**
 * Builds an official IndexNow JSON POST payload.
 * @param {string | string[]} urls
 * @param {{ key?: string; comingSoon?: boolean; allowIndexing?: boolean; allowDeleted?: boolean }} [options]
 */
export function buildIndexNowPayload(
  urls,
  {
    key = INDEXNOW_DEFAULT_KEY,
    comingSoon = true,
    allowIndexing = true,
    allowDeleted = false,
  } = {}
) {
  const validKey = resolveIndexNowKey(key);
  const urlList = validateIndexNowUrls(urls, {
    comingSoon,
    allowIndexing,
    allowDeleted,
  });

  if (urlList.length > INDEXNOW_MAX_URLS_PER_BATCH) {
    throw new Error(
      `Batch exceeds IndexNow limit of ${INDEXNOW_MAX_URLS_PER_BATCH} URLs.`
    );
  }

  return {
    host: INDEXNOW_HOST,
    key: validKey,
    keyLocation: resolveKeyLocation(validKey),
    urlList,
  };
}

/**
 * Splits validated URLs into batches of at most INDEXNOW_MAX_URLS_PER_BATCH.
 * @param {string[]} urls
 * @returns {string[][]}
 */
export function chunkIndexNowUrls(urls) {
  const batches = [];
  for (let i = 0; i < urls.length; i += INDEXNOW_MAX_URLS_PER_BATCH) {
    batches.push(urls.slice(i, i + INDEXNOW_MAX_URLS_PER_BATCH));
  }
  return batches;
}

/**
 * Parses <loc> URLs from a sitemap.xml string.
 * @param {string} xml
 * @returns {string[]}
 */
export function parseSitemapUrls(xml) {
  const matches = [];
  const regex = /<loc>([^<]+)<\/loc>/gi;
  let match;
  while ((match = regex.exec(String(xml || ''))) !== null) {
    const url = match[1].trim().replace(/&amp;/g, '&');
    if (url) {
      matches.push(url);
    }
  }
  return matches;
}

/**
 * Determines which public URLs were meaningfully affected by changed repository files.
 * Returns an empty array when only docs, tests, scripts, or unpublished pages changed.
 * @param {string[]} changedFiles
 * @param {{ comingSoon?: boolean; liveSitemapUrls?: string[] }} [options]
 * @returns {string[]}
 */
export function resolveChangedUrlsFromFiles(
  changedFiles,
  { comingSoon = true, liveSitemapUrls } = {}
) {
  const normalizedFiles = (changedFiles || [])
    .map((file) =>
      String(file || '')
        .replace(/\\/g, '/')
        .trim()
    )
    .filter(Boolean);

  if (normalizedFiles.length === 0) {
    return [];
  }

  if (comingSoon) {
    const affectsComingSoonHome = normalizedFiles.some((file) =>
      COMING_SOON_TRIGGER_PATHS.includes(file)
    );
    return affectsComingSoonHome ? [INDEXNOW_HOMEPAGE_URL] : [];
  }

  const allPublicUrls =
    liveSitemapUrls && liveSitemapUrls.length > 0
      ? liveSitemapUrls
      : FULL_SITE_PUBLIC_PATHS.map((p) =>
          p === '/' ? INDEXNOW_HOMEPAGE_URL : `${INDEXNOW_HOMEPAGE_URL}${p}`
        );

  const affected = new Set();
  for (const file of normalizedFiles) {
    if (
      file === 'src/app/layout.tsx' ||
      file === 'src/app/globals.css' ||
      file === 'src/config/site.ts' ||
      file === 'src/lib/seo.ts' ||
      file === 'src/app/sitemap.ts' ||
      file === 'src/proxy.ts' ||
      file.startsWith('src/components/layout/') ||
      file.startsWith('src/components/providers/') ||
      file === 'src/components/ui/Logo.tsx'
    ) {
      for (const u of allPublicUrls) affected.add(u);
      continue;
    }

    if (
      file === 'src/app/page.tsx' ||
      file === 'src/components/sections/FaqAccordion.tsx' ||
      file === 'src/components/sections/OtherOfferingsAccordion.tsx' ||
      file === 'src/components/ui/PortraitFrame.tsx'
    ) {
      affected.add(INDEXNOW_HOMEPAGE_URL);
    } else if (
      file === 'src/app/contact/page.tsx' ||
      file === 'src/components/forms/EnquiryForm.tsx' ||
      file === 'src/components/forms/LazyHCaptcha.tsx' ||
      file === 'src/lib/validation.ts'
    ) {
      affected.add(`${INDEXNOW_HOMEPAGE_URL}/contact`);
    } else if (
      file === 'src/app/mental-wellbeing/page.tsx' ||
      file === 'src/config/hubs.ts'
    ) {
      affected.add(`${INDEXNOW_HOMEPAGE_URL}/mental-wellbeing`);
    } else if (
      file === 'src/app/tarot-card-reading/page.tsx' ||
      file === 'src/components/ui/TarotTriptych.tsx'
    ) {
      affected.add(`${INDEXNOW_HOMEPAGE_URL}/tarot-card-reading`);
    } else if (file === 'src/app/privacy-policy/page.tsx') {
      affected.add(`${INDEXNOW_HOMEPAGE_URL}/privacy-policy`);
    } else if (file === 'src/app/disclaimer/page.tsx') {
      affected.add(`${INDEXNOW_HOMEPAGE_URL}/disclaimer`);
    }
  }

  return Array.from(affected);
}

/**
 * Classifies an IndexNow HTTP response status code.
 * @param {number} status
 * @param {string} [body]
 */
export function interpretIndexNowStatus(status, body = '') {
  const trimmedBody = String(body || '').trim();
  switch (status) {
    case 200:
      return {
        status,
        ok: true,
        retryable: false,
        category: 'submitted',
        message: '200 OK: URLs received successfully by IndexNow.',
        body: trimmedBody,
      };
    case 202:
      return {
        status,
        ok: true,
        retryable: false,
        category: 'accepted',
        message:
          '202 Accepted: URLs received; IndexNow key validation is pending.',
        body: trimmedBody,
      };
    case 400:
      return {
        status,
        ok: false,
        retryable: false,
        category: 'bad_request',
        message: '400 Bad Request: Invalid IndexNow request format.',
        body: trimmedBody,
      };
    case 403:
      return {
        status,
        ok: false,
        retryable: false,
        category: 'forbidden',
        message:
          '403 Forbidden: IndexNow key is invalid or key file was not verified.',
        body: trimmedBody,
      };
    case 422:
      return {
        status,
        ok: false,
        retryable: false,
        category: 'unprocessable',
        message:
          '422 Unprocessable Entity: Submitted URLs do not belong to host www.diyaarora.com or keyLocation mismatch.',
        body: trimmedBody,
      };
    case 429:
      return {
        status,
        ok: false,
        retryable: true,
        category: 'rate_limited',
        message:
          '429 Too Many Requests: Rate limited by IndexNow; retry later.',
        body: trimmedBody,
      };
    default:
      if (status >= 500 && status <= 599) {
        return {
          status,
          ok: false,
          retryable: true,
          category: 'server_error',
          message: `HTTP ${status}: IndexNow server error; safe to retry later.`,
          body: trimmedBody,
        };
      }
      return {
        status,
        ok: false,
        retryable: false,
        category: 'unexpected_error',
        message: `HTTP ${status}: Unexpected response from IndexNow.`,
        body: trimmedBody,
      };
  }
}

/**
 * Verifies live production homepage, key verification file, and sitemap before submitting URLs.
 * @param {{
 *   fetchImpl?: typeof fetch;
 *   key?: string;
 *   keyLocation?: string;
 *   homepageUrl?: string;
 *   sitemapUrl?: string;
 * }} [options]
 */
export async function verifyProductionIndexNowPrerequisites({
  fetchImpl = globalThis.fetch,
  key = INDEXNOW_DEFAULT_KEY,
  keyLocation = resolveKeyLocation(key),
  homepageUrl = INDEXNOW_HOMEPAGE_URL,
  sitemapUrl = INDEXNOW_SITEMAP_URL,
} = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('A valid fetch implementation is required.');
  }

  const keyRes = await fetchImpl(keyLocation, {
    method: 'GET',
    headers: { Accept: 'text/plain' },
    redirect: 'follow',
  });
  if (!keyRes.ok) {
    throw new Error(
      `IndexNow key verification file check failed at ${keyLocation}: HTTP ${keyRes.status}`
    );
  }
  const keyBody = (await keyRes.text()).trim();
  if (keyBody !== key) {
    throw new Error(
      `IndexNow key file mismatch at ${keyLocation}: expected "${key}", received "${keyBody}"`
    );
  }

  const homeRes = await fetchImpl(homepageUrl, {
    method: 'GET',
    headers: { Accept: 'text/html' },
    redirect: 'follow',
  });
  if (!homeRes.ok) {
    throw new Error(
      `Production homepage check failed at ${homepageUrl}: HTTP ${homeRes.status}`
    );
  }
  const homeHtml = await homeRes.text();
  if (
    /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(
      homeHtml
    )
  ) {
    throw new Error(
      `Production homepage at ${homepageUrl} currently serves noindex; aborting IndexNow submission.`
    );
  }

  const sitemapRes = await fetchImpl(sitemapUrl, {
    method: 'GET',
    headers: { Accept: 'application/xml, text/xml' },
    redirect: 'follow',
  });
  if (!sitemapRes.ok) {
    throw new Error(
      `Production sitemap check failed at ${sitemapUrl}: HTTP ${sitemapRes.status}`
    );
  }
  const sitemapXml = await sitemapRes.text();
  const sitemapUrls = parseSitemapUrls(sitemapXml);
  const comingSoonLive =
    sitemapUrls.length === 1 && sitemapUrls[0] === INDEXNOW_HOMEPAGE_URL;

  return {
    keyVerified: true,
    homepageIndexable: true,
    sitemapUrls,
    comingSoonLive,
  };
}

/**
 * Submits validated production URLs to IndexNow (supports individual, bulk, dry-run, and pre-flight verification).
 * @param {{
 *   urls: string | string[];
 *   key?: string;
 *   endpoint?: string;
 *   comingSoon?: boolean;
 *   allowIndexing?: boolean;
 *   allowDeleted?: boolean;
 *   dryRun?: boolean;
 *   verifyProduction?: boolean;
 *   fetchImpl?: typeof fetch;
 * }} options
 */
export async function submitToIndexNow({
  urls,
  key = INDEXNOW_DEFAULT_KEY,
  endpoint = INDEXNOW_ENDPOINT,
  comingSoon = true,
  allowIndexing = true,
  allowDeleted = false,
  dryRun = false,
  verifyProduction = true,
  fetchImpl = globalThis.fetch,
}) {
  const validKey = resolveIndexNowKey(key);
  const validatedUrls = validateIndexNowUrls(urls, {
    comingSoon,
    allowIndexing,
    allowDeleted,
  });

  let verification = null;
  if (!dryRun && verifyProduction) {
    verification = await verifyProductionIndexNowPrerequisites({
      fetchImpl,
      key: validKey,
    });
  }

  const batches = chunkIndexNowUrls(validatedUrls);
  const payloads = batches.map((batch) =>
    buildIndexNowPayload(batch, {
      key: validKey,
      comingSoon,
      allowIndexing,
      allowDeleted,
    })
  );

  if (dryRun) {
    return {
      ok: true,
      dryRun: true,
      verification,
      submittedUrls: validatedUrls,
      batches: payloads.map((payload) => ({
        payload,
        result: {
          status: 0,
          ok: true,
          retryable: false,
          category: 'dry_run',
          message: `Dry run: prepared ${payload.urlList.length} URL(s) for IndexNow without transmitting.`,
          body: '',
        },
      })),
    };
  }

  if (typeof fetchImpl !== 'function') {
    throw new Error('A valid fetch implementation is required.');
  }

  const batchResults = [];
  let allSucceeded = true;

  for (const payload of payloads) {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();
    const interpreted = interpretIndexNowStatus(response.status, responseText);
    if (!interpreted.ok) {
      allSucceeded = false;
    }

    batchResults.push({
      payload,
      result: interpreted,
    });
  }

  return {
    ok: allSucceeded,
    dryRun: false,
    verification,
    submittedUrls: validatedUrls,
    batches: batchResults,
  };
}
