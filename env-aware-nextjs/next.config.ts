import type { NextConfig } from "next";
import dotenv from "dotenv";
import path from "path";

// Determine which environment file to load
const environment = process.env.NODE_ENV || "development";
const envFilePath = path.resolve(process.cwd(), `.env.${environment}`);

console.log(`🔧 Loading environment: ${environment}`);
console.log(`📁 Loading from: .env.${environment}`);

// Load environment variables
dotenv.config({ path: envFilePath });

const nextConfig: NextConfig = {
  reactCompiler: true,
  
  // Expose environment variables to the browser (only NEXT_PUBLIC_*)
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_ENVIRONMENT: environment,
  },

  // Add security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "X-Environment",
            value: environment,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
