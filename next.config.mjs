export default {
  devIndicators: false,
  images: { unoptimized: true },
  transpilePackages: ["three"],
  turbopack: { root: import.meta.dirname },
  experimental: { cpus: 2 },
  async redirects() {
    return [
      { source: "/reference", destination: "/docs/guide/introduction", permanent: true },
      { source: "/reference/:path*", destination: "/docs/guide/introduction", permanent: true },
      { source: "/references", destination: "/docs/guide/introduction", permanent: true },
      { source: "/references/:path*", destination: "/docs/guide/introduction", permanent: true },
    ]
  },
}
