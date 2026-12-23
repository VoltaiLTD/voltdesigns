/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Prevent serverless API routes from accidentally bundling heavy public/ media
  outputFileTracingExcludes: {
    "/api/quote-email": [
      "./public/videos/**/*",
      "./public/past-jobs/**/*",
      "./public/materials/**/*",
    ],
    "/api/request-quote": [
      "./public/videos/**/*",
      "./public/past-jobs/**/*",
      "./public/materials/**/*",
    ],
    "/api/invoice": [
      "./public/videos/**/*",
      "./public/past-jobs/**/*",
      "./public/materials/**/*",
    ],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy:
      "default-src 'self'; img-src 'self' data: blob: https:; media-src 'self' data: blob: https:;",
  },

  webpack: (config, { nextRuntime }) => {
    if (nextRuntime === "edge") {
      config.resolve.alias = {
        ...(config.resolve.alias || {}),
        fs: false,
        path: false,
        canvas: false, // qrcode works without node-canvas; this prevents accidental pulls
      };
    }
    return config;
  },
};

export default nextConfig;