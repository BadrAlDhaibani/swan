import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hosted on Vercel. Every page is still prerendered at build time; Vercel's
  // image optimisation resizes photos the owner uploads through Pages CMS.
  trailingSlash: true,
  // Only optimise the site's own photos (no query strings), nothing else.
  images: { localPatterns: [{ pathname: "/assets/**", search: "" }] },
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
