// src/app/api/protected/route.ts
// Example API route demonstrating server-side secret usage

import { secrets, env } from '@/lib/config';
import { NextRequest, NextResponse } from 'next/server';

/**
 * Example protected API route that uses secrets securely
 * 
 * This demonstrates:
 * - How to use server-side secrets
 * - Authentication with API keys
 * - Error handling without exposing secrets
 * - Environment-aware behavior
 */

export async function GET(request: NextRequest) {
  try {
    // Verify API key (this is a server-side secret)
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Missing or invalid authentication' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Validate token against secret key
    // In production, this would validate against the actual secret
    if (token !== secrets.apiSecretKey && env.environment !== 'development') {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 403 }
      );
    }

    // Log only in development
    if (env.enableDebugMode) {
      console.log(`✓ Protected endpoint accessed in ${env.environment} environment`);
    }

    // Fetch data using database secret (never expose to client)
    // const dbClient = await connectDatabase(secrets.databaseUrl);
    // const data = await dbClient.query('SELECT * FROM users');

    // Return public data only (no secrets)
    return NextResponse.json({
      success: true,
      message: 'Access granted',
      environment: env.environment,
      timestamp: new Date().toISOString(),
      // ✓ Safe to return - no secrets here
    });
  } catch (error) {
    console.error('API Error:', error);

    // Don't expose internal error details to client
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate JWT token using secret
    // const decoded = verifyJWT(body.token, secrets.jwtSecret);

    // Example of using secrets securely
    const isProduction = env.environment === 'production';

    // In production, use real database connection
    if (isProduction) {
      // const dbClient = await connectDatabase(secrets.databaseUrl);
      // const result = await dbClient.query(
      //   'INSERT INTO events (user_id, action) VALUES ($1, $2)',
      //   [decoded.userId, body.action]
      // );
    }

    // Return public response (no secrets exposed)
    return NextResponse.json({
      success: true,
      message: 'Event recorded',
      id: Math.random().toString(36).substr(2, 9),
    });
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 400 }
    );
  }
}

/**
 * SECURITY BEST PRACTICES DEMONSTRATED:
 * 
 * ✓ Secrets loaded from environment (never hardcoded)
 * ✓ Secrets used only on server-side (never sent to client)
 * ✓ Error messages don't reveal secrets
 * ✓ Authentication validated with secret key
 * ✓ Database URL secret not exposed
 * ✓ API key stored securely
 * ✓ Environment-aware error handling
 * ✓ Logging only in development mode
 * 
 * ✗ Never do this:
 * - console.log(secrets.apiSecretKey)  // Secret in logs!
 * - return { apiKey: secrets.jwtSecret }  // Exposed to client!
 * - hardcode('password123')  // Secrets in code!
 * - process.env.JWT_SECRET = 'public'  // Modifying secrets!
 */
