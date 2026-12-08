import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  agentRules: false,
  serverExternalPackages: ["xlsx"],
  webpack: (config, { isServer }) => {
    config.resolve.alias["@"] = path.join(root, "src");
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push({ "bun:sqlite": "commonjs bun:sqlite" });
    }
    return config;
  },
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24,
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [256, 384],
  },
  experimental: {
    agentUpgrade: false,
    serverActions: {
      bodySizeLimit: "12mb",
    },
  },
};

export default nextConfig;
