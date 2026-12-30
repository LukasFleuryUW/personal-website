/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The drone project was renamed; keep links to its old address working.
  async redirects() {
    return [
      {
        source: "/projects/8-autonomous-waypoint-drone",
        destination: "/projects/8-inch-autonomous-drone",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
