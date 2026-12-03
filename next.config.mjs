import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["xlsx"],
  webpack: (config, { isServer }) => {
    config.resolve.alias["@"] = path.join(root, "src");
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push({ "bun:sqlite": "commonjs bun:sqlite" });
    }
    return config;
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "12mb",
    },
  },
};

export default nextConfig;
