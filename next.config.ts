import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/images/themes/**",
      },
      {
        protocol: "https",
        hostname: "api-liste.sacreophelie.be",
        pathname: "/public/images/themes/**",
      },
    ],
    dangerouslyAllowLocalIP: true,
  },
  sassOptions: {
    includePaths: ["src/styles"],
    additionalData: `@use "variables" as *;`,
  },
};

export default nextConfig;