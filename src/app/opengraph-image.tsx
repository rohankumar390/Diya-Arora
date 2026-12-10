import { ImageResponse } from 'next/og';
import { cacheLife } from 'next/cache';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';

export const alt = 'Diya Arora — Psychology, Mental Wellness & Personal Growth';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

async function getLogoDataUri(): Promise<string> {
  'use cache';
  cacheLife('max');
  const logoBuffer = await readFile(
    join(process.cwd(), 'public', 'images', 'logo.png')
  );
  return `data:image/png;base64,${logoBuffer.toString('base64')}`;
}

export default async function OpenGraphImage() {
  const logoDataUri = await getLogoDataUri();
  const comingSoon = isComingSoonMode();

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#FAF9F6',
        color: '#1C1C1E',
        padding: '64px 72px',
        border: '16px solid #1C1C1E',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 16,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#65636A',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoDataUri}
          alt=""
          width={83}
          height={56}
          style={{ objectFit: 'contain' }}
        />
        <span style={{ color: '#8172A3', fontWeight: 600 }}>diyaarora.com</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div
          style={{
            fontSize: 72,
            lineHeight: 1.04,
            fontWeight: 500,
            letterSpacing: '-0.03em',
            color: '#1C1C1E',
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 32,
            lineHeight: 1.3,
            color: '#65636A',
            maxWidth: 880,
          }}
        >
          {comingSoon
            ? 'Something meaningful is coming.'
            : siteConfig.heroHeadline}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid #EAE5DF',
          paddingTop: 24,
          fontSize: 20,
          color: '#65636A',
        }}
      >
        <span>
          {comingSoon
            ? 'Psychology · Mental Wellness · Personal Growth'
            : siteConfig.professionalHeadline}
        </span>
        <span style={{ color: '#8172A3', fontWeight: 500 }}>
          {comingSoon ? 'COMING SOON' : 'Psychology · Wellness · Growth'}
        </span>
      </div>
    </div>,
    { ...size }
  );
}
