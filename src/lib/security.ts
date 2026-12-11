export interface SecurityHeadersConfig {
  isDev?: boolean;
}

export function buildContentSecurityPolicy({
  isDev = false,
}: SecurityHeadersConfig = {}): string {
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    'https://hcaptcha.com',
    'https://*.hcaptcha.com',
    'https://www.googletagmanager.com',
  ].join(' ');

  const connectSrc = [
    "'self'",
    'https://api.web3forms.com',
    'https://hcaptcha.com',
    'https://*.hcaptcha.com',
    'https://www.googletagmanager.com',
    'https://www.google-analytics.com',
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
  ].join(' ');

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline' https://hcaptcha.com https://*.hcaptcha.com",
    "img-src 'self' data: blob: https://*.hcaptcha.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com",
    "font-src 'self'",
    `connect-src ${connectSrc}`,
    'frame-src https://hcaptcha.com https://*.hcaptcha.com https://www.google.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(!isDev ? ['upgrade-insecure-requests'] : []),
  ];

  return directives.join('; ');
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
