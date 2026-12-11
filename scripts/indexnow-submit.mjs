import { execFileSync } from 'node:child_process';
import {
  COMING_SOON_PUBLIC_PATHS,
  FULL_SITE_PUBLIC_PATHS,
  INDEXNOW_DEFAULT_KEY,
  INDEXNOW_HOMEPAGE_URL,
  INDEXNOW_SITEMAP_URL,
  parseSitemapUrls,
  resolveChangedUrlsFromFiles,
  submitToIndexNow,
  verifyProductionIndexNowPrerequisites,
} from '../src/lib/indexnow-core.mjs';

function parseCliArgs(argv) {
  const opts = {
    dryRun: false,
    verify: true,
    fromSitemap: false,
    fromGitDiff: false,
    diffBase: null,
    diffHead: 'HEAD',
    allowDeleted: false,
    mode: null,
    urls: [],
    changedFiles: [],
    key: process.env.INDEXNOW_API_KEY || INDEXNOW_DEFAULT_KEY,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--no-verify') {
      opts.verify = false;
    } else if (arg === '--verify') {
      opts.verify = true;
    } else if (arg === '--from-sitemap') {
      opts.fromSitemap = true;
    } else if (arg === '--from-git-diff') {
      opts.fromGitDiff = true;
    } else if (arg === '--allow-deleted') {
      opts.allowDeleted = true;
    } else if (arg === '--diff-base' && argv[i + 1]) {
      opts.diffBase = argv[++i];
    } else if (arg === '--diff-head' && argv[i + 1]) {
      opts.diffHead = argv[++i];
    } else if (arg === '--mode' && argv[i + 1]) {
      opts.mode = argv[++i];
    } else if (arg === '--url' && argv[i + 1]) {
      opts.urls.push(argv[++i]);
    } else if (arg === '--urls' && argv[i + 1]) {
      opts.urls.push(
        ...argv[++i]
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      );
    } else if (arg === '--changed-files' && argv[i + 1]) {
      opts.changedFiles.push(
        ...argv[++i]
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      );
    }
  }

  return opts;
}

function readGitChangedFiles(base, head) {
  const args = base
    ? ['diff', '--name-only', `${base}..${head}`]
    : ['diff-tree', '--no-commit-id', '--name-only', '-r', head];
  const output = execFileSync('git', args, { encoding: 'utf8' });
  return output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false';
  let comingSoon =
    opts.mode === 'full'
      ? false
      : opts.mode === 'coming-soon'
        ? true
        : process.env.NEXT_PUBLIC_COMING_SOON !== 'false';

  let liveSitemapUrls = null;

  if (!opts.dryRun && opts.verify) {
    const preflight = await verifyProductionIndexNowPrerequisites({
      key: opts.key,
    });
    liveSitemapUrls = preflight.sitemapUrls;
    if (!opts.mode) {
      comingSoon = preflight.comingSoonLive;
    }
    console.log(
      `[indexnow] Verified live key file & indexable homepage (${comingSoon ? 'Coming Soon' : 'Full Website'} mode detected via sitemap).`
    );
  } else if (opts.fromSitemap) {
    const res = await fetch(INDEXNOW_SITEMAP_URL);
    if (!res.ok) {
      throw new Error(`Failed to fetch sitemap: HTTP ${res.status}`);
    }
    liveSitemapUrls = parseSitemapUrls(await res.text());
    if (!opts.mode) {
      comingSoon =
        liveSitemapUrls.length === 1 &&
        liveSitemapUrls[0] === INDEXNOW_HOMEPAGE_URL;
    }
  }

  let targetUrls = opts.urls;

  if (opts.fromGitDiff || opts.changedFiles.length > 0) {
    const files =
      opts.changedFiles.length > 0
        ? opts.changedFiles
        : readGitChangedFiles(opts.diffBase, opts.diffHead);
    targetUrls = resolveChangedUrlsFromFiles(files, {
      comingSoon,
      liveSitemapUrls: liveSitemapUrls || undefined,
    });
    if (targetUrls.length === 0) {
      console.log(
        '[indexnow] No published public URLs were meaningfully modified in this change. Skipping submission.'
      );
      return;
    }
  } else if (targetUrls.length === 0) {
    if (liveSitemapUrls && liveSitemapUrls.length > 0) {
      targetUrls = liveSitemapUrls;
    } else {
      const paths = comingSoon
        ? COMING_SOON_PUBLIC_PATHS
        : FULL_SITE_PUBLIC_PATHS;
      targetUrls = paths.map((p) =>
        p === '/' ? INDEXNOW_HOMEPAGE_URL : `${INDEXNOW_HOMEPAGE_URL}${p}`
      );
    }
  }

  const summary = await submitToIndexNow({
    urls: targetUrls,
    key: opts.key,
    comingSoon,
    allowIndexing,
    allowDeleted: opts.allowDeleted,
    dryRun: opts.dryRun,
    // Pre-flight verification already ran above when enabled
    verifyProduction: false,
  });

  for (const batch of summary.batches) {
    console.log(
      `[indexnow] Payload (${batch.payload.urlList.length} URL(s)):`,
      JSON.stringify(batch.payload, null, 2)
    );
    console.log(`[indexnow] Result: ${batch.result.message}`);
    if (batch.result.body) {
      console.log(`[indexnow] Response body: ${batch.result.body}`);
    }
  }

  if (!summary.ok) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(
    `[indexnow] Submission failed: ${error instanceof Error ? error.message : String(error)}`
  );
  process.exit(1);
});
