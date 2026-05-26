/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  // better-sqlite3 has a native .node binding that Next's standalone
  // tracer sometimes fails to copy. Force-include it.
  outputFileTracingIncludes: {
    "*": [
      "./node_modules/better-sqlite3/**/*",
      "./node_modules/bcryptjs/**/*",
    ],
  },
  // Keep better-sqlite3 as an external server runtime dep (don't bundle it).
  experimental: {
    serverComponentsExternalPackages: ["better-sqlite3"],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "source.unsplash.com" },
    ],
  },
};

export default nextConfig;
