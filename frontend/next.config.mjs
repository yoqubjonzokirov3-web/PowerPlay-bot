/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  // Monorepo: frontend o'z papkasida quriladi (ildizdagi backend lockfile'iga qaramasin)
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
