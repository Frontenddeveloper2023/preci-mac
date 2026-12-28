/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/preci-mac5",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;