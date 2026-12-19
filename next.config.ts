import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["lucide-react"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/public/Shashank-Gupta-Resume.pdf",
        destination: "/Shashank-Gupta-Resume.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
