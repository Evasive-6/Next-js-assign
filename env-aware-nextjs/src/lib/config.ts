// lib/config/env.ts
// This file provides type-safe access to environment variables

/**
 * Environment Configuration
 * Ensures all required variables are present and provides type safety
 */

interface EnvironmentConfig {
  // Public variables
  apiUrl: string;
  appName: string;
  environment: "development" | "staging" | "production";

  // Feature flags
  enableAnalytics: boolean;
  enableDebugMode: boolean;
  logLevel: "debug" | "info" | "warn" | "error";
}

function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key];
  if (!value && !defaultValue) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value || defaultValue || "";
}

function getBooleanEnv(key: string, defaultValue = false): boolean {
  const value = process.env[key];
  return value ? value.toLowerCase() === "true" : defaultValue;
}

export const env: EnvironmentConfig = {
  // Public variables (safe to expose in browser)
  apiUrl: getEnv("NEXT_PUBLIC_API_URL", "http://localhost:3001/api"),
  appName: getEnv("NEXT_PUBLIC_APP_NAME", "Env-Aware App"),
  environment: (getEnv("NEXT_PUBLIC_ENVIRONMENT", "development") as any),

  // Feature flags
  enableAnalytics: getBooleanEnv("ENABLE_ANALYTICS", false),
  enableDebugMode: getBooleanEnv("ENABLE_DEBUG_MODE", false),
  logLevel: (getEnv("LOG_LEVEL", "info") as any),
};

// Server-only secrets (these should NEVER be exposed to the browser)
export const secrets = {
  databaseUrl: process.env.DATABASE_URL,
  apiSecretKey: process.env.API_SECRET_KEY,
  jwtSecret: process.env.JWT_SECRET,
  authToken: process.env.AUTH_TOKEN,
};

export default env;
