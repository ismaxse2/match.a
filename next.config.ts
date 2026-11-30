import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const staticExport = process.env.GITHUB_PAGES_EXPORT === 'true' || Boolean(basePath);

const nextConfig: NextConfig = {
  basePath,
  ...(staticExport && {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
