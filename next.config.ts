import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@libsql/client", "libsql"],
  async redirects() {
    return [
      { source: "/services/web-apps", destination: "/services/web-applications", permanent: true },
      { source: "/services/ui-ux", destination: "/services", permanent: true },
      { source: "/services/ecommerce", destination: "/services", permanent: true },
      { source: "/services/cloud-devops", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
