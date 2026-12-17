import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  async redirects() {
    return [{ source: "/", destination: "/ru/", permanent: false }];
  },
};

export default config;
