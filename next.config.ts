import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // כתובות יפות לעמודי הצוותים. הקבצים עצמם נשארים ב-app/team-1 עד team-4.
  async rewrites() {
    return [
      // דף הניהול של העמותה (Decap CMS): public/admin
      { source: "/admin", destination: "/admin/index.html" },
      { source: "/about/:path*", destination: "/team-1/:path*" },
      { source: "/donate/:path*", destination: "/team-2/:path*" },
      { source: "/thanks", destination: "/team-2/thanks" },
      { source: "/terms", destination: "/team-2/terms" },
      { source: "/join", destination: "/team-2/join" },
      { source: "/volunteer/:path*", destination: "/team-3/:path*" },
      { source: "/accessibility", destination: "/team-3/accessibility" },
      { source: "/privacy", destination: "/team-3/privacy" },
      { source: "/gallery/:path*", destination: "/team-4/:path*" },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
