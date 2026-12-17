import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/", destination: "/ru/", permanent: false },
      { source: "/legal/:path*/", destination: "/ru/legal/:path*/", permanent: false },
    ];
  },
};

export default config;
