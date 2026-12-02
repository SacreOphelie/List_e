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
    ],
    dangerouslyAllowLocalIP: true,
  },
  sassOptions: {
    includePaths: ["src/styles"],
    // Colle ce code en haut de TOUS les fichiers .scss automatiquement
    additionalData: `@use "variables" as *;`,
  },
};

export default nextConfig;