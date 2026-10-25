import type {NextConfig} from 'next';

// GitHub Pages serves the site under /isle-site (set by its workflow); empty locally.
const basePath = process.env.BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  env: {NEXT_PUBLIC_BASE_PATH: basePath},
  images: {unoptimized: true},
  reactStrictMode: true,
};

export default nextConfig;
