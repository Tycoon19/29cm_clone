/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "content.29cm.co.kr",
      },
      {
        protocol: "https",
        hostname: "img.29cm.co.kr",
      },
    ],
  },
}

export default nextConfig
