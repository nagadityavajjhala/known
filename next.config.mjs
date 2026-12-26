/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/known',
  output: 'export',
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
