import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/images/themes/**",
      },
      {
        protocol: "https",
        hostname: "api-liste.sacreophelie.be",
        pathname: "/images/themes/**",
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