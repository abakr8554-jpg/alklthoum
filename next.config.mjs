/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'placehold.co' },
      { protocol: 'https', hostname: '**.amazonaws.com' },
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: '**.public.blob.vercel-storage.com' },
    ],
  },

  // CMS records saved before the WebP conversion still point at the old PNG.
  async redirects() {
    return [
      {
        source: '/images/hero-headquarters.png',
        destination: '/images/hero-headquarters.webp',
        permanent: true,
      },
      // Articles replaced in Dec 2026 — keep old shared links working.
      ...['smart-farming-egypt-2026', 'greenhouse-plastics-guide', 'together-we-make-the-future'].map((slug) => ({
        source: `/blog/${slug}`,
        destination: '/blog',
        permanent: false,
      })),
    ]
  },

  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
}

export default nextConfig
