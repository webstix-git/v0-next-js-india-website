/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wdpl.in',
        pathname: '/wp-content/**',
      },
    ],
  },
}

export default nextConfig
