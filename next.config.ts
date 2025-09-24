import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  reactStrictMode:false,

   images: {
    domains: ['localhost'], // Cho phép lấy ảnh từ directus
    remotePatterns: [new URL('http://localhost:8055/assets/**')],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
