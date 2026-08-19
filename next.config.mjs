/** @type {import('next').NextConfig} */

// Content Security Policy. Kept reasonably strict; 'unsafe-inline' for styles is
// required by Tailwind's injected styles in dev. Tighten with nonces in production.
const isProd = process.env.NODE_ENV === 'production';

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  // Next.js requires 'unsafe-inline'/'unsafe-eval' for its runtime in dev.
  `script-src 'self'${isProd ? '' : " 'unsafe-eval' 'unsafe-inline'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  // Connections limited to same-origin by default. Add explicit AI/speech
  // endpoints here only if you call third-party providers directly (not recommended;
  // prefer proxying through /api so keys stay server-side).
  "connect-src 'self'",
  "media-src 'self' blob:",
  "manifest-src 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    // Microphone is allowed for same-origin (voice feature); everything else denied.
    value: 'camera=(), geolocation=(self), microphone=(self), payment=(), usb=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
