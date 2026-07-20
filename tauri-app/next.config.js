/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: '../src-tauri/dist',
  images: {
    unoptimized: true
  },
  trailingSlash: true
}

module.exports = nextConfig
