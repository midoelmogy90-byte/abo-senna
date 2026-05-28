/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname:  "firebasestorage.googleapis.com",
      },
    ],
  },
  // Enable strict mode for catching bugs early
  reactStrictMode: true,
};

module.exports = nextConfig;
