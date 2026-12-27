import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Hides the Next.js badge shown in the corner during development.
  devIndicators: false,
  // Other lockfiles sit in parent folders, so the root is stated outright.
  turbopack: { root: import.meta.dirname },
}

export default nextConfig
