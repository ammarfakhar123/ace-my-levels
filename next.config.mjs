/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/physics',
        destination: '/o-level/physics',
        permanent: true,
      },
      {
        source: '/igcse/physics',
        destination: '/o-level/physics',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
