import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // Allow access from any device on your local network
  allowedDevOrigins: ['http://10.102.172.212:3000', '10.102.172.212'],
};

export default nextConfig;
