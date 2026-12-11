import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const VIEWPORT_WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const ARTIFACTS_DIR = path.join(process.cwd(), 'qa-artifacts');
const IS_COMING_SOON = process.env.NEXT_PUBLIC_COMING_SOON !== 'false';

test.beforeAll(() => {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
});

if (IS_COMING_SOON) {
  test.describe('Coming Soon mode', () => {
    test('renders Coming Soon landing page cleanly with strict privacy and SEO rules', async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));

      const response = await page.goto('/', { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);

      await expect(page).toHaveTitle('Diya Arora — Coming Soon');
      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(description).toBe(
        'A thoughtful space for psychology, mental wellness and personal growth. Coming soon.'
      );

      const robotsMeta = await page
        .locator('meta[name="robots"]')
        .getAttribute('content');
      expect(robotsMeta).toContain('index');

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute('href');
      expect(canonical).toBe('https://www.diyaarora.com');

      const ogUrl = await page
        .locator('meta[property="og:url"]')
        .getAttribute('content');
      expect(ogUrl).toBe('https://www.diyaarora.com');

      const ogImage = await page
        .locator('meta[property="og:image"]')
        .getAttribute('content');
      expect(ogImage).toContain('https://www.diyaarora.com/opengraph-image');

      const jsonLdScripts = await page
        .locator('script[type="application/ld+json"]')
        .allInnerTexts();
      expect(jsonLdScripts.length).toBe(1);
      const websiteJsonLd = JSON.parse(jsonLdScripts[0]);
      expect(websiteJsonLd['@type']).toBe('WebSite');
      expect(websiteJsonLd.url).toBe('https://www.diyaarora.com');

      const bodyText = await page.locator('body').innerText();
      expect(bodyText).toContain('DIYA ARORA');
      expect(bodyText).toMatch(/PSYCHOLOGY.*MENTAL WELLNESS.*PERSONAL GROWTH/i);
      expect(bodyText).toContain('Something meaningful is coming.');
      expect(bodyText).toContain(
        'A thoughtful space for understanding ourselves, exploring our emotions and growing at our own pace.'
      );
      expect(bodyText).toContain('COMING SOON');
      expect(bodyText).toContain('© 2026 Diya Arora');

      // Strict privacy & content restrictions
      expect(bodyText).not.toMatch(/amritsar/i);
      expect(bodyText).not.toMatch(/gndu|bhatia|ba psychology/i);
      expect(
        await page.locator('header nav, form, a[href*="wa.me"]').count()
      ).toBe(0);
      expect(await page.locator('img[src*="diya-arora-profile"]').count()).toBe(
        0
      );

      // Verify DA logo loads cleanly in light and dark mode
      const logoLight = page.locator('img[src*="logo.png"]').first();
      await expect(logoLight).toBeVisible();
      expect(
        await logoLight.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      ).toBe(true);

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });

    test('blocks unfinished routes, API paths, and personal photographs', async ({
      request,
    }) => {
      for (const routePath of [
        '/about',
        '/contact',
        '/privacy-policy',
        '/disclaimer',
        '/services',
        '/psychology',
        '/tarot-card-reading',
        '/mental-wellbeing/stress',
        '/resources',
        '/unknown-path',
      ]) {
        const res = await request.get(routePath, { maxRedirects: 0 });
        expect(res.status()).toBe(307);
        expect(res.headers()['location']).toMatch(/\/$/);
      }

      for (const privatePath of [
        '/images/diya-arora-profile.jpg',
        '/images/diya-arora-profile.webp',
        '/images/DIYA-ARORA-PROFILE.webp',
        '/_next/image?url=%2Fimages%2Fdiya-arora-profile.webp&w=1080&q=75',
        '/api/enquiry',
        '/api',
      ]) {
        const res = await request.get(privatePath, { maxRedirects: 0 });
        expect(res.status()).toBe(404);
      }

      // Non-www apex host permanently redirects to canonical https://www.diyaarora.com
      const apexRes = await request.get('/about', {
        maxRedirects: 0,
        headers: { 'x-forwarded-host': 'diyaarora.com' },
      });
      expect(apexRes.status()).toBe(308);
      expect(apexRes.headers()['location']).toBe(
        'https://www.diyaarora.com/about'
      );
    });

    test('serves restricted sitemap.xml, robots.txt, manifest, and DA icons', async ({
      request,
    }) => {
      const sitemapRes = await request.get('/sitemap.xml');
      expect(sitemapRes.status()).toBe(200);
      const sitemapBody = await sitemapRes.text();
      expect(sitemapBody).toContain('<loc>https://www.diyaarora.com</loc>');
      expect(sitemapBody).not.toContain('/about');
      expect(sitemapBody).not.toContain('/contact');
      expect(sitemapBody.match(/<loc>/g)?.length).toBe(1);

      const robotsRes = await request.get('/robots.txt');
      expect(robotsRes.status()).toBe(200);
      const robotsBody = await robotsRes.text();
      expect(robotsBody).toContain('Disallow: /about');
      expect(robotsBody).toContain('Disallow: /images/diya-arora-profile');
      expect(robotsBody).toContain(
        'Sitemap: https://www.diyaarora.com/sitemap.xml'
      );

      for (const asset of [
        '/favicon.ico',
        '/icons/favicon-16x16.png',
        '/icons/favicon-32x32.png',
        '/icons/icon-192x192.png',
        '/icons/icon-512x512.png',
        '/icons/apple-touch-icon.png',
        '/manifest.webmanifest',
        '/opengraph-image',
        '/191a074878eb4976950b2bf5b7e92439.txt',
      ]) {
        const res = await request.get(asset);
        expect(res.status(), `Expected 200 for ${asset}`).toBe(200);
      }

      const indexNowKeyRes = await request.get(
        '/191a074878eb4976950b2bf5b7e92439.txt'
      );
      expect(indexNowKeyRes.status()).toBe(200);
      expect(indexNowKeyRes.headers()['content-type']).toContain('text/plain');
      expect(await indexNowKeyRes.text()).toBe(
        '191a074878eb4976950b2bf5b7e92439'
      );
      expect(robotsBody).not.toContain('191a074878eb4976950b2bf5b7e92439');
    });

    for (const width of VIEWPORT_WIDTHS) {
      test(`no horizontal overflow at ${width}px on Coming Soon page`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 844 });
        await page.goto('/', { waitUntil: 'networkidle' });
        const hasOverflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(hasOverflow).toBe(false);
      });
    }

    test('capture Coming Soon screenshots in light and dark mode', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.emulateMedia({ colorScheme: 'light' });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'coming-soon-desktop-light.png'),
      });

      await page.emulateMedia({ colorScheme: 'dark' });
      await page.evaluate(() => {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'coming-soon-desktop-dark.png'),
      });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ colorScheme: 'light' });
      await page.evaluate(() => {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'coming-soon-mobile-light.png'),
      });

      await page.emulateMedia({ colorScheme: 'dark' });
      await page.evaluate(() => {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'coming-soon-mobile-dark.png'),
      });
    });
  });
} else {
  test.describe('Core routes, SEO, and console health', () => {
    const routes = [
      {
        path: '/',
        expectedTitle:
          'Diya Arora — Psychology Education, Life Guidance & Tarot Reading',
        h1Text: 'Find Clarity. Restore Balance. Discover Yourself.',
      },
      {
        path: '/mental-wellbeing',
        expectedTitle:
          'Mental Well-being — Stress, Anxiety & Emotional Health Education | Diya Arora',
        h1Text: 'Understanding your emotional world with clarity.',
      },
      {
        path: '/tarot-card-reading',
        expectedTitle:
          'Tarot Card Reading in Amritsar & Online India — Reflective Guidance | Diya Arora',
        h1Text: 'Discover a New Perspective Through Tarot.',
      },
      {
        path: '/contact',
        expectedTitle:
          'Contact Diya Arora — General Enquiries & Reflective Guidance',
        h1Text: 'Let’s start a conversation.',
      },
      {
        path: '/privacy-policy',
        expectedTitle: 'Privacy Policy — Diya Arora',
        h1Text: 'Privacy Policy',
      },
      {
        path: '/disclaimer',
        expectedTitle: 'Disclaimer — Diya Arora',
        h1Text: 'Disclaimer',
      },
    ];

    for (const route of routes) {
      test(`renders ${route.path} cleanly without console errors`, async ({
        page,
      }) => {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];

        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            consoleErrors.push(msg.text());
          }
        });
        page.on('pageerror', (error) => {
          pageErrors.push(error.message);
        });

        const response = await page.goto(route.path, {
          waitUntil: 'networkidle',
        });
        expect(response?.status()).toBe(200);

        await expect(page).toHaveTitle(route.expectedTitle);
        const h1 = page.locator('h1');
        await expect(h1).toHaveCount(1);
        await expect(h1).toContainText(route.h1Text);

        // Verify canonical & OG tags exist
        const canonical = page.locator('link[rel="canonical"]');
        await expect(canonical).toHaveCount(1);
        const ogTitle = page.locator('meta[property="og:title"]');
        await expect(ogTitle).toHaveCount(1);

        // Verify ethical boundaries: no clinical claims or fake placeholders
        const bodyText = await page.locator('body').innerText();
        expect(bodyText).not.toMatch(/lorem ipsum/i);
        expect(bodyText).not.toMatch(/undefined/i);
        if (route.path === '/') {
          const heroText = await page
            .locator('main section')
            .first()
            .innerText();
          expect(heroText).not.toMatch(/amritsar/i);
        }
        if (route.path !== '/disclaimer') {
          expect(bodyText).not.toMatch(/clinical psychologist/i);
        } else {
          expect(bodyText).toMatch(
            /does not represent herself on this website as a licensed clinical psychologist/i
          );
        }

        expect(consoleErrors).toEqual([]);
        expect(pageErrors).toEqual([]);
      });
    }

    test('renders custom 404 page for unknown route', async ({ page }) => {
      const response = await page.goto('/non-existent-route-check');
      expect(response?.status()).toBe(404);
      await expect(page.locator('h1')).toContainText(
        'This page could not be found.'
      );
    });

    test('serves sitemap.xml, robots.txt, manifest, and icons', async ({
      request,
    }) => {
      const sitemapRes = await request.get('/sitemap.xml');
      expect(sitemapRes.status()).toBe(200);
      const sitemapBody = await sitemapRes.text();
      expect(sitemapBody).toContain('https://www.diyaarora.com');
      expect(sitemapBody).toContain('<lastmod>2026-12-12');
      expect(sitemapBody).toContain(
        'https://www.diyaarora.com/mental-wellbeing'
      );
      expect(sitemapBody).toContain(
        'https://www.diyaarora.com/tarot-card-reading'
      );
      expect(sitemapBody).toContain('https://www.diyaarora.com/contact');
      expect(sitemapBody).toContain('https://www.diyaarora.com/privacy-policy');
      expect(sitemapBody).toContain('https://www.diyaarora.com/disclaimer');
      expect(sitemapBody).not.toContain('https://www.diyaarora.com/about');

      const robotsRes = await request.get('/robots.txt');
      expect(robotsRes.status()).toBe(200);
      const robotsBody = await robotsRes.text();
      expect(robotsBody).toContain(
        'Sitemap: https://www.diyaarora.com/sitemap.xml'
      );

      const icon16 = await request.get('/icons/favicon-16x16.png');
      expect(icon16.status()).toBe(200);

      const icon32 = await request.get('/icons/favicon-32x32.png');
      expect(icon32.status()).toBe(200);

      const icon192 = await request.get('/icons/icon-192x192.png');
      expect(icon192.status()).toBe(200);

      const icon512 = await request.get('/icons/icon-512x512.png');
      expect(icon512.status()).toBe(200);

      const appleIconRes = await request.get('/icons/apple-touch-icon.png');
      expect(appleIconRes.status()).toBe(200);

      const faviconRes = await request.get('/favicon.ico');
      expect(faviconRes.status()).toBe(200);

      const ogRes = await request.get('/opengraph-image');
      expect(ogRes.status()).toBe(200);

      const manifestRes = await request.get('/manifest.webmanifest');
      expect(manifestRes.status()).toBe(200);

      const profileJpg = await request.get('/images/diya-arora-profile.jpg');
      expect(profileJpg.status()).toBe(200);

      const profileWebp = await request.get('/images/diya-arora-profile.webp');
      expect(profileWebp.status()).toBe(200);

      const indexNowKeyRes = await request.get(
        '/191a074878eb4976950b2bf5b7e92439.txt'
      );
      expect(indexNowKeyRes.status()).toBe(200);
      expect(await indexNowKeyRes.text()).toBe(
        '191a074878eb4976950b2bf5b7e92439'
      );
    });

    test('contains valid Person and WebSite JSON-LD without medical claims', async ({
      page,
    }) => {
      await page.goto('/');
      const scripts = await page
        .locator('script[type="application/ld+json"]')
        .allInnerTexts();

      expect(scripts.length).toBeGreaterThanOrEqual(2);
      const parsed = scripts.map((raw) => JSON.parse(raw));
      const types = parsed.map((item) => item['@type']);
      expect(types).toContain('Person');
      expect(types).toContain('WebSite');
      expect(types).toContain('ItemList');
      expect(JSON.stringify(parsed)).toContain('Akashic Records Reading');
      const person = parsed.find((item) => item['@type'] === 'Person');
      expect(person?.image).toBe(
        'https://www.diyaarora.com/images/diya-arora-profile.webp'
      );
      expect(JSON.stringify(parsed)).not.toMatch(/MedicalClinic|Physician/i);
    });

    test('renders Diya Arora profile photograph cleanly in hero and about section', async ({
      page,
    }) => {
      const altText =
        'Diya Arora — Psychology Graduate and Postgraduate Student';

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/', { waitUntil: 'networkidle' });
      const heroPhoto = page.getByAltText(altText);
      await expect(heroPhoto).toBeVisible();
      expect(
        await heroPhoto.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      ).toBe(true);
      expect(await heroPhoto.getAttribute('loading')).not.toBe('lazy');

      // Verify photograph is not inverted in dark mode
      await page.evaluate(() => {
        document.documentElement.classList.add('dark');
      });
      expect(
        await heroPhoto.evaluate((el) => getComputedStyle(el).filter)
      ).toBe('none');

      // Verify homepage About section portrait loads cleanly
      const aboutPhoto = page.getByAltText(
        'Diya Arora — Postgraduate Psychology Student at GNDU'
      );
      await aboutPhoto.scrollIntoViewIfNeeded();
      await expect(aboutPhoto).toBeVisible();
      expect(
        await aboutPhoto.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      ).toBe(true);
    });
  });

  test.describe('Responsive layout across required widths', () => {
    for (const width of VIEWPORT_WIDTHS) {
      test(`no horizontal overflow at ${width}px on core 4 pages`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 844 });

        for (const routePath of [
          '/',
          '/mental-wellbeing',
          '/tarot-card-reading',
          '/contact',
        ]) {
          await page.goto(routePath, { waitUntil: 'networkidle' });
          const hasOverflow = await page.evaluate(
            () =>
              document.documentElement.scrollWidth >
              document.documentElement.clientWidth
          );
          expect(
            hasOverflow,
            `Overflow detected at ${width}px on ${routePath}`
          ).toBe(false);
        }
      });
    }
  });

  test.describe('Navigation, Theme, WhatsApp, and Contact Form behaviour', () => {
    test('renders DA monogram wordmark cleanly in desktop header, mobile header/menu, and footer across themes', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        localStorage.setItem('theme', 'light');
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      });

      const headerBrand = page.locator('header a[href="/"]').first();
      await expect(headerBrand).toBeVisible();
      await expect(headerBrand).toContainText('Diya Arora');
      const headerLogoLight = headerBrand.locator('img').first();
      await expect(headerLogoLight).toBeVisible();
      expect(
        await headerLogoLight.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      ).toBe(true);

      const footerBrand = page.locator('footer a[href="/"]').first();
      await expect(footerBrand).toBeVisible();
      await expect(footerBrand).toContainText('Diya Arora');
      await expect(footerBrand.locator('img').first()).toBeVisible();

      await page.evaluate(() => {
        localStorage.setItem('theme', 'dark');
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      });
      await expect(headerBrand).toBeVisible();
      const headerLogoDark = headerBrand.locator('img').nth(1);
      await expect(headerLogoDark).toBeVisible();
      expect(
        await headerLogoDark.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      ).toBe(true);

      await page.setViewportSize({ width: 390, height: 844 });
      await expect(headerBrand).toBeVisible();
      await page.getByRole('button', { name: /open navigation menu/i }).click();
      const drawerBrand = page
        .locator('#mobile-navigation-drawer a[href="/"]')
        .first();
      await expect(drawerBrand).toBeVisible();
      await expect(drawerBrand).toContainText('Diya Arora');
      await expect(drawerBrand.locator('img').nth(1)).toBeVisible();
    });

    test('mobile navigation toggles cleanly, stays visible while scrolling, and closes on Escape', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto('/', { waitUntil: 'networkidle' });

      // Scroll page first so sticky header activates backdrop-blur-md before opening drawer
      await page.evaluate(() => window.scrollTo(0, 600));
      await page.waitForTimeout(150);

      const menuButton = page.getByRole('button', {
        name: /open navigation menu/i,
      });
      await expect(menuButton).toBeVisible();
      await menuButton.click();

      const drawer = page.locator('#mobile-navigation-drawer');
      await expect(drawer).toBeVisible();

      // Verify scroll lock & drawer remains fixed inside full viewport without clipping when scrolling
      const beforeBox = await drawer.boundingBox();
      expect(beforeBox).not.toBeNull();
      expect(beforeBox!.height).toBeGreaterThan(700);
      expect(await page.evaluate(() => document.body.style.overflow)).toBe(
        'hidden'
      );

      await page.mouse.wheel(0, 400);
      await page.waitForTimeout(150);
      await expect(drawer).toBeVisible();
      const afterBox = await drawer.boundingBox();
      expect(afterBox).not.toBeNull();
      expect(afterBox!.height).toBeGreaterThan(700);

      await page.keyboard.press('Escape');
      await expect(drawer).toBeHidden();
      expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
        'hidden'
      );
    });

    test('dark mode toggle switches theme and persists across reload', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/');

      const html = page.locator('html');
      const toggle = page.getByRole('button', {
        name: /switch to (dark|light) mode/i,
      });
      await expect(toggle).toBeVisible();

      const initialIsDark = await html.evaluate((el) =>
        el.classList.contains('dark')
      );
      await toggle.click();

      const afterToggleIsDark = await html.evaluate((el) =>
        el.classList.contains('dark')
      );
      expect(afterToggleIsDark).toBe(!initialIsDark);

      await page.reload({ waitUntil: 'networkidle' });
      const persistedIsDark = await html.evaluate((el) =>
        el.classList.contains('dark')
      );
      expect(persistedIsDark).toBe(afterToggleIsDark);
    });

    test('hides WhatsApp button when number is not configured', async ({
      page,
    }) => {
      await page.goto('/');
      const waLinks = page.locator('a[href*="wa.me"]');
      await expect(waLinks).toHaveCount(0);
    });

    test('FAQ accordion expands and collapses cleanly', async ({ page }) => {
      await page.goto('/#faq', { waitUntil: 'networkidle' });
      const firstQuestion = page.getByRole('button', {
        name: /How do psychology, guidance, and tarot fit under one brand\?/i,
      });
      await expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');
      await firstQuestion.click();
      await expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
      await firstQuestion.click();
      await expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');
    });

    test('redirects unpublished Phase 2 and legacy standalone /about while indexing only the 4-page launch architecture', async ({
      request,
    }) => {
      const sitemapBody = await (await request.get('/sitemap.xml')).text();
      for (const excludedPath of [
        '/about',
        '/services',
        '/psychology',
        '/psychology/psychotherapy',
        '/psychology/emotional-wellbeing',
        '/psychology/child-psychology',
        '/mental-wellbeing/stress',
        '/mental-wellbeing/anxiety',
        '/mental-wellbeing/depression',
        '/life-counselling',
        '/relationship-coaching',
        '/tarot-card-reading/love-and-relationships',
        '/tarot-card-reading/career',
        '/astrology',
        '/numerology',
        '/palm-reading',
        '/face-reading',
        '/pranic-healing',
        '/vastu-consultation',
        '/crystal-guidance',
        '/resources',
      ]) {
        expect(sitemapBody).not.toContain(
          `https://www.diyaarora.com${excludedPath}`
        );

        const res = await request.get(excludedPath, { maxRedirects: 0 });
        expect(res.status()).toBe(307);
        expect(res.headers()['x-robots-tag']).toContain('noindex');
      }
    });

    test('simplified header navigation links and Other Services accordion work cleanly', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto('/', { waitUntil: 'networkidle' });

      const nav = page.locator('header nav');
      for (const label of [
        'Home',
        'About Diya',
        'Mental Well-being',
        'Tarot Reading',
        'Other Services',
        'Contact',
      ]) {
        await expect(nav.getByRole('link', { name: label })).toBeVisible();
      }

      const akashicSection = page.locator('#akashic-records-reading');
      await akashicSection.scrollIntoViewIfNeeded();
      await expect(akashicSection).toBeVisible();
      await expect(akashicSection).toContainText('Akashic Records Reading');
      await expect(
        akashicSection.getByRole('link', {
          name: /Enquire About Akashic Records/i,
        })
      ).toHaveAttribute('href', '/contact');

      const astrologerBtn = page.getByRole('button', { name: /Astrology/i });
      await astrologerBtn.scrollIntoViewIfNeeded();
      await expect(astrologerBtn).toHaveAttribute('aria-expanded', 'false');
      await astrologerBtn.click();
      await expect(astrologerBtn).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('#offering-panel-astrology')).toBeVisible();
    });

    test('contact form validates inputs, handles Web3Forms availability, and blocks real submissions in tests', async ({
      page,
    }) => {
      const web3FormsCalls: string[] = [];
      await page.route('https://api.web3forms.com/**', async (route) => {
        web3FormsCalls.push(route.request().url());
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true }),
        });
      });

      await page.goto('/contact', { waitUntil: 'networkidle' });

      const offlineBanner = page.getByText(
        /Enquiry form submissions are not yet active/i
      );

      if ((await offlineBanner.count()) > 0) {
        await expect(offlineBanner).toBeVisible();
        const submitButton = page.getByRole('button', {
          name: /Submissions Currently Offline/i,
        });
        await expect(submitButton).toBeDisabled();
      } else {
        const submitButton = page.getByRole('button', {
          name: /Send message/i,
        });
        await expect(submitButton).toBeEnabled();
      }

      // Verify approved 13 options and exclusion of clinical child psychology / psychotherapy
      const optionTexts = await page
        .locator('#category option')
        .allInnerTexts();
      expect(optionTexts).toContain('Emotional well-being enquiry');
      expect(optionTexts).toContain('Tarot card reading');
      expect(optionTexts).toContain('Akashic Records reading');
      expect(optionTexts).toContain('General enquiry');
      expect(optionTexts).not.toContain('Child psychology enquiry');

      // Verify optional message accepts empty state cleanly and validates email
      const messageInput = page.getByLabel(/General Message/i);
      await messageInput.fill('short');
      await messageInput.blur();
      await expect(
        page.getByText(
          /please include at least 10 characters or leave it blank/i
        )
      ).toBeVisible();
      await messageInput.fill('');
      await messageInput.blur();
      await expect(
        page.getByText(
          /please include at least 10 characters or leave it blank/i
        )
      ).toBeHidden();

      const emailInput = page.getByLabel(/Email Address/i);
      await emailInput.fill('not-an-email');
      await emailInput.blur();
      await expect(
        page.getByText(/Please enter a valid email address/i)
      ).toBeVisible();

      // Verify link-spam heuristic blocks >2 URLs
      await messageInput.fill(
        'Check https://a.example https://b.example https://c.example links'
      );
      await messageInput.blur();
      await expect(
        page.getByText(/without multiple external links/i)
      ).toBeVisible();
      await messageInput.fill('');
      await messageInput.blur();

      // Verify zero CAPTCHA scripts/iframes exist in DOM
      await expect(
        page.locator('script[src*="hcaptcha"], iframe[src*="hcaptcha"]')
      ).toHaveCount(0);
      expect(web3FormsCalls).toEqual([]);

      // Verify valid submission works without CAPTCHA when Web3Forms key is configured, and blocks duplicate repeat
      if ((await offlineBanner.count()) === 0) {
        const nameInput = page.getByLabel(/Full Name/i);
        const submitButton = page.getByRole('button', {
          name: /Send message/i,
        });
        await nameInput.fill('Test Visitor');
        await emailInput.fill('visitor@example.com');
        await page
          .getByRole('checkbox', { name: /acknowledge the privacy policy/i })
          .check();

        await page.waitForTimeout(300);
        await submitButton.click();

        await expect(
          page.getByText(
            /Thank you for your general enquiry\. Your message has been sent\./i
          )
        ).toBeVisible();
        expect(web3FormsCalls).toHaveLength(1);

        // Attempt identical rapid repeat submission and ensure duplicate guard blocks second network call
        await nameInput.fill('Test Visitor');
        await emailInput.fill('visitor@example.com');
        await page
          .getByRole('checkbox', { name: /acknowledge the privacy policy/i })
          .check();
        await submitButton.click();
        await expect(
          page.getByText(/This exact enquiry was just sent/i)
        ).toBeVisible();
        expect(web3FormsCalls).toHaveLength(1);
      }
    });

    test('privacy policy discloses Web3Forms, spam safeguards, and consent-based GA4 accurately without hCaptcha', async ({
      page,
    }) => {
      await page.goto('/privacy-policy', { waitUntil: 'networkidle' });
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).toContain('Web3Forms');
      expect(bodyText).toContain('Google Analytics 4');
      expect(bodyText).toMatch(/honeypot|rate-limiting|anti-spam/i);
      expect(bodyText).not.toMatch(/hCaptcha|Resend|Cloudflare Turnstile/i);
    });

    test('keyboard skip link moves focus to main content', async ({ page }) => {
      await page.goto('/');
      await page.keyboard.press('Tab');
      const skipLink = page.getByRole('link', {
        name: /skip to main content/i,
      });
      await expect(skipLink).toBeFocused();
    });
  });

  test.describe('Visual QA screenshots', () => {
    async function scrollToRevealAll(page: import('@playwright/test').Page) {
      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y <= height; y += 500) {
        await page.evaluate((pos) => window.scrollTo(0, pos), y);
        await page.waitForTimeout(120);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(350);
    }

    test('capture required light and dark mode screenshots', async ({
      page,
    }) => {
      test.setTimeout(150000);
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.emulateMedia({ colorScheme: 'light' });
      await page.goto('/', { waitUntil: 'load' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        localStorage.setItem('theme', 'light');
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'desktop-home-light.png'),
        fullPage: true,
      });

      await page.evaluate(() => {
        localStorage.setItem('theme', 'dark');
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      });
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'desktop-home-dark.png'),
        fullPage: true,
      });

      await page.evaluate(() => {
        localStorage.setItem('theme', 'light');
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      });
      await page.goto('/mental-wellbeing', { waitUntil: 'networkidle' });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'mental-wellbeing-page.png'),
        fullPage: true,
      });

      await page.goto('/tarot-card-reading', { waitUntil: 'networkidle' });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'tarot-page.png'),
        fullPage: true,
      });

      await page.goto('/contact', { waitUntil: 'networkidle' });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'contact-page.png'),
        fullPage: true,
      });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/contact', { waitUntil: 'networkidle' });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'mobile-contact-page.png'),
        fullPage: true,
      });

      await page.goto('/mental-wellbeing', { waitUntil: 'networkidle' });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'mobile-mental-wellbeing.png'),
        fullPage: true,
      });

      await page.goto('/tarot-card-reading', { waitUntil: 'networkidle' });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'mobile-tarot-page.png'),
        fullPage: true,
      });

      await page.goto('/', { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        localStorage.setItem('theme', 'light');
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      });
      await scrollToRevealAll(page);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'mobile-home-light.png'),
        fullPage: true,
      });

      await page.evaluate(() => {
        localStorage.setItem('theme', 'dark');
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      });
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(ARTIFACTS_DIR, 'mobile-home-dark.png'),
        fullPage: true,
      });
    });
  });
}

test.describe('Privacy-first GA4 gating and consent', () => {
  const configuredGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  test('disables Google Analytics and consent UI on non-production hostnames (127.0.0.1)', async ({
    page,
  }) => {
    const gaRequests: string[] = [];
    page.on('request', (req) => {
      if (
        req.url().includes('googletagmanager.com') ||
        req.url().includes('google-analytics.com')
      ) {
        gaRequests.push(req.url());
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(
      page.getByRole('region', { name: /Analytics consent/i })
    ).toHaveCount(0);
    await expect(
      page.locator('script[src*="googletagmanager.com"]')
    ).toHaveCount(0);
    expect(gaRequests).toEqual([]);
  });

  if (configuredGaId && process.env.VERCEL_ENV !== 'preview') {
    test('enforces consent before loading GA4 on www.diyaarora.com with privacy defaults and single tag initialization', async ({
      page,
    }) => {
      const gtagRequests: string[] = [];

      await page.route('https://www.googletagmanager.com/**', async (route) => {
        gtagRequests.push(route.request().url());
        await route.fulfill({
          status: 200,
          contentType: 'application/javascript',
          body: '/* stubbed gtag.js for Playwright verification */',
        });
      });

      await page.route('https://www.diyaarora.com/**', async (route) => {
        const reqUrl = new URL(route.request().url());
        const localUrl = `http://127.0.0.1:3100${reqUrl.pathname}${reqUrl.search}`;
        const res = await route.fetch({ url: localUrl });
        await route.fulfill({ response: res });
      });

      // 1. Fresh visit with sensitive query parameters: banner shown, NO GA loaded before consent
      await page.goto(
        'https://www.diyaarora.com/?email=visitor@example.com&message=private',
        { waitUntil: 'networkidle' }
      );

      const consentRegion = page.getByRole('region', {
        name: /Analytics consent/i,
      });
      await expect(consentRegion).toBeVisible();
      expect(gtagRequests).toEqual([]);
      await expect(
        page.locator('script[src*="googletagmanager.com"]')
      ).toHaveCount(0);

      // 2. Decline consent: banner disappears and stays disabled across reload
      await page.getByRole('button', { name: /^Decline$/i }).click();
      await expect(consentRegion).toHaveCount(0);
      await page.reload({ waitUntil: 'networkidle' });
      await expect(consentRegion).toHaveCount(0);
      expect(gtagRequests).toEqual([]);

      // 3. Reset consent and Accept: GA4 loads once with privacy hardening & no query leakage
      await page.evaluate(() => window.localStorage.clear());
      await page.goto(
        'https://www.diyaarora.com/?email=visitor@example.com&message=private',
        { waitUntil: 'networkidle' }
      );
      await expect(consentRegion).toBeVisible();

      await page.getByRole('button', { name: /^Accept$/i }).click();
      await expect(consentRegion).toHaveCount(0);

      await expect.poll(() => gtagRequests.length, { timeout: 5000 }).toBe(1);
      expect(gtagRequests[0]).toBe(
        `https://www.googletagmanager.com/gtag/js?id=${configuredGaId}`
      );
      await expect(page.locator('script#_next-ga')).toHaveCount(1);
      await expect(page.locator('script#_next-ga-init')).toHaveCount(1);

      const dataLayerSnapshot = await page.evaluate(() => {
        const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
        return (dl || []).map((entry) =>
          Array.isArray(entry)
            ? entry
            : typeof entry === 'object' && entry !== null && 'length' in entry
              ? Array.from(entry as ArrayLike<unknown>)
              : entry
        );
      });

      const serialized = JSON.stringify(dataLayerSnapshot);
      expect(serialized).not.toContain('visitor@example.com');
      expect(serialized).not.toContain('message=private');

      expect(dataLayerSnapshot).toContainEqual([
        'consent',
        'default',
        expect.objectContaining({
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'granted',
        }),
      ]);
      expect(dataLayerSnapshot).toContainEqual([
        'set',
        'allow_google_signals',
        false,
      ]);
      expect(dataLayerSnapshot).toContainEqual([
        'set',
        'allow_ad_personalization_signals',
        false,
      ]);
      expect(dataLayerSnapshot).toContainEqual([
        'set',
        { page_location: 'https://www.diyaarora.com/' },
      ]);

      const configEntries = dataLayerSnapshot.filter(
        (item) =>
          Array.isArray(item) &&
          item[0] === 'config' &&
          item[1] === configuredGaId
      );
      expect(configEntries).toHaveLength(1);

      const manualPageViewEntries = dataLayerSnapshot.filter(
        (item) =>
          Array.isArray(item) && item[0] === 'event' && item[1] === 'page_view'
      );
      expect(manualPageViewEntries).toHaveLength(0);

      // 4. Reload persists consent and loads GA exactly once without banner
      await page.reload({ waitUntil: 'networkidle' });
      await expect(consentRegion).toHaveCount(0);
      await expect(page.locator('script#_next-ga')).toHaveCount(1);

      // 5. In Full Website mode, client navigation updates sanitized location & emits privacy-safe engagement events without duplicate tags
      if (!IS_COMING_SOON) {
        await page
          .locator('header nav a[href="/mental-wellbeing"]')
          .first()
          .click();
        await page.waitForURL('https://www.diyaarora.com/mental-wellbeing');
        await expect(page.locator('script#_next-ga')).toHaveCount(1);
        const postNavSnapshot = await page.evaluate(() => {
          const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
          return (dl || []).map((entry) =>
            Array.isArray(entry)
              ? entry
              : typeof entry === 'object' && entry !== null && 'length' in entry
                ? Array.from(entry as ArrayLike<unknown>)
                : entry
          );
        });
        expect(postNavSnapshot).toContainEqual([
          'set',
          { page_location: 'https://www.diyaarora.com/mental-wellbeing' },
        ]);
        expect(postNavSnapshot).toContainEqual([
          'event',
          'navigate_mental_wellbeing',
          { source_section: 'header_nav' },
        ]);
        const postNavConfigs = postNavSnapshot.filter(
          (item) =>
            Array.isArray(item) &&
            item[0] === 'config' &&
            item[1] === configuredGaId
        );
        expect(postNavConfigs).toHaveLength(1);
      }
    });
  }
});
