/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  allowedDevOrigins: [
    '10.228.115.216',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'inline',
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
