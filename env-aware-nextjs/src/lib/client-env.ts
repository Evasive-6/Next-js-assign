'use client';

// lib/client-env.ts
// Safe client-side access to public environment variables
// This ensures only NEXT_PUBLIC_* variables are accessible on the browser

export const clientEnv = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Env-Aware App',
  environment: process.env.NEXT_PUBLIC_ENVIRONMENT || 'development',
} as const;

export default clientEnv;
