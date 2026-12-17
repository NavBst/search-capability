import type { NextConfig } from 'next';

const appUrlHost = (() => {
  try {
    return process.env.APP_URL ? new URL(process.env.APP_URL).hostname : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '**.run.app',
    '**.usercontent.goog',
    '**.googleusercontent.com',
    '**.google.com',
    '127.0.0.1',
    'localhost',
    ...(appUrlHost ? [appUrlHost] : []),
  ],
  async headers() {
    return [
      {
        source: '/search-index.json',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
