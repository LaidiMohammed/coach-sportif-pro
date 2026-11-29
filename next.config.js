/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/coach.html" }],
    };
  },
};

module.exports = nextConfig;
