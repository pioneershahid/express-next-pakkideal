/** @type {import('next').NextConfig} */
const nextConfig = {
  // Docker / ECS ke liye chhota self-contained server build
  output: "standalone",
};

module.exports = nextConfig;
