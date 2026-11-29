import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old single-game page lived at /game; keep existing links working.
  async redirects() {
    return [{ source: "/game", destination: "/games", permanent: true }];
  },
};
export default nextConfig;
