/** @type {import('next').NextConfig} */
const { withPlausibleProxy } = require('next-plausible')

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn.buymeacoffee.com'],
    // Next 16 changed these image optimizer defaults; keep the Next 15 values
    // so /_next/image serves and caches as before.
    minimumCacheTTL: 60,
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    localPatterns: [{ pathname: '**' }],
  },
  // Next 16 `next dev` would otherwise create/update a managed AGENTS.md in the
  // project root; keep the checkout clean as it was on Next 15.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

module.exports = withPlausibleProxy()(nextConfig)
