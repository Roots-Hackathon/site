import type { NextConfig } from "next";

// כתובת הפאנל (Worker נפרד בחשבון של העמותה)
const PANEL_URL = "https://shorashim-leads.shorashim.workers.dev";

const nextConfig: NextConfig = {
  // כתובות יפות לעמודי הצוותים. הקבצים עצמם נשארים ב-app/team-1 עד team-4.
  async rewrites() {
    return [
      { source: "/about/:path*", destination: "/team-1/:path*" },
      { source: "/donate/:path*", destination: "/team-2/:path*" },
      { source: "/thanks", destination: "/team-2/thanks" },
      { source: "/terms", destination: "/team-2/terms" },
      { source: "/join", destination: "/team-2/join" },
      { source: "/volunteer/:path*", destination: "/team-3/:path*" },
      { source: "/accessibility", destination: "/team-3/accessibility" },
      { source: "/privacy", destination: "/team-3/privacy" },
      { source: "/gallery/:path*", destination: "/team-4/:path*" },
      // פאנל הניהול בכתובת האתר/admin (רק ב-Cloudflare): האתר מעביר את הבקשה לפאנל מאחורי הקלעים.
      // ההתחברות (Cloudflare Access) יושבת על /admin של האתר, והפאנל בודק בעצמו את האסימון.
      ...(process.env.CLOUDFLARE_BUILD
        ? [
            { source: "/admin", destination: `${PANEL_URL}/admin` },
            { source: "/admin/:path*", destination: `${PANEL_URL}/admin/:path*` },
            { source: "/api/admin/:path*", destination: `${PANEL_URL}/api/admin/:path*` },
          ]
        : []),
    ];
  },
  // ב-Cloudflare (CLOUDFLARE_BUILD=1) שתי אלה כבויות: עוד לא נתמכות שם. ב-Vercel הן נשארות כמו שהיו.
  cacheComponents: !process.env.CLOUDFLARE_BUILD,
  partialPrefetching: !process.env.CLOUDFLARE_BUILD,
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
