import { withPayload } from '@payloadcms/next/withPayload';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/free-audit', destination: '/contact', permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.istockphoto.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1500',
      },
      {
        protocol: 'http',
        hostname: '165.22.3.104', // production Strapi droplet (local-provider uploads)
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // ✅ Add this
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

const payloadConfig = withPayload(nextConfig);

export default {
  ...payloadConfig,
  // withPayload adds its headers to every page. Only the admin panel needs them, and on the public
  // pages they would make caches keep a separate copy per color scheme.
  headers: async () =>
    ((await payloadConfig.headers?.()) ?? []).map((rule) => ({
      ...rule,
      source: '/admin/:path*',
    })),
  poweredByHeader: true,
};
