import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  FULL_SITE_PUBLIC_PATHS,
  INDEXNOW_DEFAULT_KEY,
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOMEPAGE_URL,
  INDEXNOW_HOST,
  INDEXNOW_KEY_FILENAME,
  INDEXNOW_KEY_LOCATION,
  buildIndexNowPayload,
  interpretIndexNowStatus,
  parseSitemapUrls,
  resolveChangedUrlsFromFiles,
  submitToIndexNow,
  validateIndexNowUrls,
  verifyProductionIndexNowPrerequisites,
} from '../src/lib/indexnow-core.mjs';

function makeMockFetch({
  keyStatus = 200,
  keyBody = INDEXNOW_DEFAULT_KEY,
  homeStatus = 200,
  homeHtml = '<meta name="robots" content="index, follow"/>',
  sitemapStatus = 200,
  sitemapXml = `<urlset><url><loc>${INDEXNOW_HOMEPAGE_URL}</loc></url></urlset>`,
  indexNowStatus = 200,
  indexNowBody = '',
} = {}) {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method || 'GET', init });
    const target = String(url);
    if (target === INDEXNOW_KEY_LOCATION) {
      return new Response(keyBody, {
        status: keyStatus,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    if (target === INDEXNOW_HOMEPAGE_URL) {
      return new Response(homeHtml, {
        status: homeStatus,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
    if (target === `${INDEXNOW_HOMEPAGE_URL}/sitemap.xml`) {
      return new Response(sitemapXml, {
        status: sitemapStatus,
        headers: { 'Content-Type': 'application/xml' },
      });
    }
    if (target === INDEXNOW_ENDPOINT) {
      return new Response(indexNowBody, { status: indexNowStatus });
    }
    throw new Error(`Unexpected fetch URL in mock: ${target}`);
  };
  return { fetchImpl, calls };
}

test('public IndexNow verification key file exists with exact UTF-8 content without BOM', () => {
  const keyFilePath = path.join(process.cwd(), 'public', INDEXNOW_KEY_FILENAME);
  assert.equal(fs.existsSync(keyFilePath), true);
  const rawBuffer = fs.readFileSync(keyFilePath);
  assert.equal(rawBuffer.toString('utf8'), INDEXNOW_DEFAULT_KEY);
  assert.equal(rawBuffer.length, INDEXNOW_DEFAULT_KEY.length);
});

test('Coming Soon mode validates only canonical homepage and blocks unpublished/local/preview URLs', () => {
  const valid = validateIndexNowUrls(['https://www.diyaarora.com/'], {
    comingSoon: true,
    allowIndexing: true,
  });
  assert.deepEqual(valid, [INDEXNOW_HOMEPAGE_URL]);

  for (const blockedUrl of [
    'https://www.diyaarora.com/about',
    'https://www.diyaarora.com/contact',
    'https://www.diyaarora.com/privacy-policy',
    'https://www.diyaarora.com/disclaimer',
    'https://www.diyaarora.com/api/enquiry',
    'https://www.diyaarora.com/images/diya-arora-profile.webp',
    'http://localhost:3000',
    'http://127.0.0.1:3100',
    'https://diya-arora-preview.vercel.app',
    'https://diyaarora.com',
    'https://www.diyaarora.com/?email=secret@example.com',
  ]) {
    assert.throws(
      () =>
        validateIndexNowUrls(blockedUrl, {
          comingSoon: true,
          allowIndexing: true,
        }),
      /Refusing|Coming Soon mode|must use https:\/\/www\.diyaarora\.com|must not contain/i
    );
  }
});

test('Full Website mode builds canonical bulk payload and deduplicates URLs', () => {
  const payload = buildIndexNowPayload(
    [
      '/',
      'https://www.diyaarora.com/mental-wellbeing',
      'https://www.diyaarora.com/mental-wellbeing/',
      '/tarot-card-reading',
      '/contact',
      '/privacy-policy',
      '/disclaimer',
    ],
    { comingSoon: false, allowIndexing: true }
  );

  assert.equal(payload.host, INDEXNOW_HOST);
  assert.equal(payload.key, INDEXNOW_DEFAULT_KEY);
  assert.equal(payload.keyLocation, INDEXNOW_KEY_LOCATION);
  assert.deepEqual(
    payload.urlList,
    FULL_SITE_PUBLIC_PATHS.map((routePath) =>
      routePath === '/'
        ? INDEXNOW_HOMEPAGE_URL
        : `${INDEXNOW_HOMEPAGE_URL}${routePath}`
    )
  );
});

test('refuses submission when allowIndexing is false', () => {
  assert.throws(
    () =>
      buildIndexNowPayload(INDEXNOW_HOMEPAGE_URL, {
        comingSoon: true,
        allowIndexing: false,
      }),
    /Search indexing is disabled/i
  );
});

test('resolveChangedUrlsFromFiles avoids redundant submissions for docs, tests, and unpublished files', () => {
  assert.deepEqual(
    resolveChangedUrlsFromFiles(
      [
        'README.md',
        'DEPLOYMENT_GUIDE.md',
        'tests/site.spec.ts',
        'src/app/about/page.tsx',
      ],
      { comingSoon: true }
    ),
    []
  );

  assert.deepEqual(
    resolveChangedUrlsFromFiles(
      ['src/components/sections/ComingSoonView.tsx'],
      {
        comingSoon: true,
      }
    ),
    [INDEXNOW_HOMEPAGE_URL]
  );

  assert.deepEqual(
    resolveChangedUrlsFromFiles(
      [
        'src/app/mental-wellbeing/page.tsx',
        'src/app/tarot-card-reading/page.tsx',
        'src/app/contact/page.tsx',
        'src/app/about/page.tsx',
      ],
      {
        comingSoon: false,
      }
    ),
    [
      'https://www.diyaarora.com/mental-wellbeing',
      'https://www.diyaarora.com/tarot-card-reading',
      'https://www.diyaarora.com/contact',
    ]
  );

  assert.deepEqual(
    resolveChangedUrlsFromFiles(
      ['DEPLOYMENT_GUIDE.md', 'tests/indexnow.test.mjs'],
      {
        comingSoon: false,
      }
    ),
    []
  );
});

test('dry-run prepares valid payload without transmitting to api.indexnow.org', async () => {
  const { fetchImpl, calls } = makeMockFetch();
  const result = await submitToIndexNow({
    urls: INDEXNOW_HOMEPAGE_URL,
    comingSoon: true,
    allowIndexing: true,
    dryRun: true,
    fetchImpl,
  });

  assert.equal(result.ok, true);
  assert.equal(result.dryRun, true);
  assert.equal(calls.length, 0);
  assert.deepEqual(result.batches[0].payload, {
    host: INDEXNOW_HOST,
    key: INDEXNOW_DEFAULT_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: [INDEXNOW_HOMEPAGE_URL],
  });
});

test('verifies live prerequisites and submits to mocked IndexNow endpoint for 200 and 202', async () => {
  for (const statusCode of [200, 202]) {
    const { fetchImpl, calls } = makeMockFetch({ indexNowStatus: statusCode });
    const summary = await submitToIndexNow({
      urls: INDEXNOW_HOMEPAGE_URL,
      comingSoon: true,
      allowIndexing: true,
      dryRun: false,
      verifyProduction: true,
      fetchImpl,
    });

    assert.equal(summary.ok, true);
    assert.equal(summary.verification?.keyVerified, true);
    assert.equal(summary.batches[0].result.status, statusCode);
    assert.equal(summary.batches[0].result.ok, true);

    const postCall = calls.find((c) => c.url === INDEXNOW_ENDPOINT);
    assert.ok(postCall);
    assert.equal(postCall.method, 'POST');
    assert.deepEqual(JSON.parse(postCall.init.body), {
      host: INDEXNOW_HOST,
      key: INDEXNOW_DEFAULT_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: [INDEXNOW_HOMEPAGE_URL],
    });
  }
});

test('handles 400, 403, 422, 429, and 500 responses and blocks submission on failed key/noindex checks', async () => {
  for (const [status, expectedCategory, expectedRetryable] of [
    [400, 'bad_request', false],
    [403, 'forbidden', false],
    [422, 'unprocessable', false],
    [429, 'rate_limited', true],
    [500, 'server_error', true],
  ]) {
    const classified = interpretIndexNowStatus(status, 'error');
    assert.equal(classified.ok, false);
    assert.equal(classified.category, expectedCategory);
    assert.equal(classified.retryable, expectedRetryable);

    const { fetchImpl } = makeMockFetch({ indexNowStatus: status });
    const summary = await submitToIndexNow({
      urls: INDEXNOW_HOMEPAGE_URL,
      comingSoon: true,
      allowIndexing: true,
      dryRun: false,
      verifyProduction: true,
      fetchImpl,
    });
    assert.equal(summary.ok, false);
    assert.equal(summary.batches[0].result.status, status);
  }

  const badKeyMock = makeMockFetch({ keyBody: 'wrong-key' });
  await assert.rejects(
    () =>
      verifyProductionIndexNowPrerequisites({
        fetchImpl: badKeyMock.fetchImpl,
      }),
    /key file mismatch/i
  );

  const noindexMock = makeMockFetch({
    homeHtml: '<meta name="robots" content="noindex, nofollow"/>',
  });
  await assert.rejects(
    () =>
      verifyProductionIndexNowPrerequisites({
        fetchImpl: noindexMock.fetchImpl,
      }),
    /noindex/i
  );

  assert.deepEqual(
    parseSitemapUrls(
      `<urlset><url><loc>${INDEXNOW_HOMEPAGE_URL}</loc></url><url><loc>${INDEXNOW_HOMEPAGE_URL}/mental-wellbeing</loc></url></urlset>`
    ),
    [INDEXNOW_HOMEPAGE_URL, `${INDEXNOW_HOMEPAGE_URL}/mental-wellbeing`]
  );
});
