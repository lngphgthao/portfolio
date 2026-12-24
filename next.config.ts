import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site used to live at /vi and /en; keep old links working.
  async redirects() {
    return [
      { source: "/:lang(vi|en)", destination: "/", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
    ];
  },
};

export default nextConfig;
