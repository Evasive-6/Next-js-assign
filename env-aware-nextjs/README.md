# Environment-Aware Builds & Secrets Management in Production

A complete Next.js application demonstrating multi-environment deployments with secure secrets management for development, staging, and production environments.

## 🎯 Objective

This project showcases best practices for:
- Creating environment-specific configurations
- Securely managing secrets and API credentials
- Setting up CI/CD pipelines with proper secret injection
- Preventing accidental exposure of sensitive data
- Ensuring consistent deployments across environments

## 📂 Project Structure

```
env-aware-nextjs/
├── .env.example                 # Template for environment variables (tracked in git)
├── .env.development             # Development environment (NOT tracked)
├── .env.staging                 # Staging environment (NOT tracked)
├── .env.production              # Production environment (NOT tracked)
├── .gitignore                   # Ensures .env files are not committed
├── next.config.ts               # Loads correct .env file based on NODE_ENV
├── package.json                 # Build scripts for each environment
├── src/
│   ├── lib/
│   │   ├── config.ts            # Server-side configuration (with secrets)
│   │   └── client-env.ts        # Client-side public variables only
│   ├── components/
│   │   └── EnvironmentInfo.tsx  # Display current environment info
│   └── app/
│       ├── layout.tsx
│       ├── page.tsx
│       └── globals.css
└── public/                      # Static assets
```

## 🏗️ Environment-Aware Build Setup

### Environment Files

Each environment has its own `.env` file with relevant variables:

#### `.env.development`
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=Env-Aware App (DEV)
NEXT_PUBLIC_ENVIRONMENT=development
DATABASE_URL=postgres://dev_user:dev_pass@localhost:5432/dev_db
API_SECRET_KEY=dev-secret-key-12345
ENABLE_DEBUG_MODE=true
LOG_LEVEL=debug
```

#### `.env.staging`
```env
NEXT_PUBLIC_API_URL=https://staging-api.example.com/api
NEXT_PUBLIC_APP_NAME=Env-Aware App (STAGING)
NEXT_PUBLIC_ENVIRONMENT=staging
DATABASE_URL=postgres://staging_user:$STAGING_DB_PASSWORD@staging-db.rds.amazonaws.com:5432/staging_db
API_SECRET_KEY=$STAGING_API_SECRET_KEY
ENABLE_DEBUG_MODE=false
LOG_LEVEL=info
```

#### `.env.production`
```env
NEXT_PUBLIC_API_URL=https://api.example.com/api
NEXT_PUBLIC_APP_NAME=Env-Aware App
NEXT_PUBLIC_ENVIRONMENT=production
DATABASE_URL=$PROD_DATABASE_URL
API_SECRET_KEY=$PROD_API_SECRET_KEY
ENABLE_DEBUG_MODE=false
LOG_LEVEL=warn
```

### Build Scripts

Different build commands for each environment:

```bash
# Development (default)
npm run build:dev

# Staging
npm run build:staging

# Production
npm run build:prod
```

Each script sets `NODE_ENV` which is then used by `next.config.ts` to load the correct `.env` file.

## 🔐 Secure Secrets Management

### Key Principles

1. **Never commit secrets** - All `.env*` files (except `.env.example`) are in `.gitignore`
2. **Public vs. Secret variables** - Only `NEXT_PUBLIC_*` variables are exposed to the browser
3. **Server-side secrets** - Variables without the `NEXT_PUBLIC_` prefix are server-only
4. **Type-safe access** - `lib/config.ts` provides typed access to all environment variables

### Variable Types

#### Public Variables (Browser-Accessible)
```typescript
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_APP_NAME=App Name
NEXT_PUBLIC_ENVIRONMENT=production
```

These are safe to expose because they contain no sensitive information.

#### Secret Variables (Server-Only)
```typescript
DATABASE_URL=postgres://user:password@host:5432/db
API_SECRET_KEY=sk_live_abc123xyz
JWT_SECRET=your_jwt_secret
AUTH_TOKEN=your_auth_token
```

These are NEVER sent to the browser and are only accessible in server-side code.

## 🔑 Using Secrets in CI/CD

### GitHub Secrets

1. **Add secrets to your repository:**
   - Go to Settings → Secrets and Variables → Actions
   - Click "New repository secret"
   - Add secrets for each environment:
     - `STAGING_DB_PASSWORD`
     - `STAGING_API_SECRET_KEY`
     - `PROD_DATABASE_URL`
     - `PROD_API_SECRET_KEY`
     - `PROD_JWT_SECRET`

2. **Reference in GitHub Actions workflow:**

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build-staging:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build staging
        env:
          NODE_ENV: staging
          NEXT_PUBLIC_API_URL: https://staging-api.example.com/api
          NEXT_PUBLIC_ENVIRONMENT: staging
          STAGING_DB_PASSWORD: ${{ secrets.STAGING_DB_PASSWORD }}
          STAGING_API_SECRET_KEY: ${{ secrets.STAGING_API_SECRET_KEY }}
        run: npm run build:staging
      
      - name: Deploy to staging
        run: npm run deploy:staging

  build-production:
    runs-on: ubuntu-latest
    needs: build-staging
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build production
        env:
          NODE_ENV: production
          NEXT_PUBLIC_API_URL: https://api.example.com/api
          NEXT_PUBLIC_ENVIRONMENT: production
          PROD_DATABASE_URL: ${{ secrets.PROD_DATABASE_URL }}
          PROD_API_SECRET_KEY: ${{ secrets.PROD_API_SECRET_KEY }}
          PROD_JWT_SECRET: ${{ secrets.PROD_JWT_SECRET }}
        run: npm run build:prod
      
      - name: Deploy to production
        run: npm run deploy:prod
```

### AWS Systems Manager Parameter Store

```bash
# Store secrets
aws ssm put-parameter --name /env/staging/db-password --value "password" --type SecureString
aws ssm put-parameter --name /env/prod/api-key --value "key" --type SecureString

# Retrieve in CI/CD
export STAGING_DB_PASSWORD=$(aws ssm get-parameter --name /env/staging/db-password --query 'Parameter.Value' --output text)
npm run build:staging
```

### Azure Key Vault

```bash
# Store secrets
az keyvault secret set --vault-name mykeyvault --name staging-db-password --value "password"
az keyvault secret set --vault-name mykeyvault --name prod-api-key --value "key"

# Retrieve in CI/CD
export PROD_API_SECRET_KEY=$(az keyvault secret show --vault-name mykeyvault --name prod-api-key --query value -o tsv)
npm run build:prod
```

## 📝 Configuration Files

### `next.config.ts`

Automatically loads the correct `.env` file based on `NODE_ENV`:

```typescript
import dotenv from "dotenv";
import path from "path";

const environment = process.env.NODE_ENV || "development";
const envFilePath = path.resolve(process.cwd(), `.env.${environment}`);

dotenv.config({ path: envFilePath });

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_ENVIRONMENT: environment,
  },
};

export default nextConfig;
```

### `lib/config.ts`

Type-safe server-side configuration:

```typescript
export const env: EnvironmentConfig = {
  apiUrl: getEnv("NEXT_PUBLIC_API_URL"),
  appName: getEnv("NEXT_PUBLIC_APP_NAME"),
  environment: getEnv("NEXT_PUBLIC_ENVIRONMENT") as any,
};

// Server-only secrets
export const secrets = {
  databaseUrl: process.env.DATABASE_URL,
  apiSecretKey: process.env.API_SECRET_KEY,
  jwtSecret: process.env.JWT_SECRET,
};
```

### `lib/client-env.ts`

Safe client-side access to public variables:

```typescript
'use client';

export const clientEnv = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL,
  appName: process.env.NEXT_PUBLIC_APP_NAME,
  environment: process.env.NEXT_PUBLIC_ENVIRONMENT,
} as const;
```

## ✅ Security Checklist

- [x] `.env` files excluded from git (`.gitignore`)
- [x] `.env.example` tracked in git (no secrets)
- [x] `NEXT_PUBLIC_*` variables are safe to expose
- [x] Server-only secrets never logged or sent to browser
- [x] Environment variables loaded at build time
- [x] Different configs for development/staging/production
- [x] Type-safe configuration access
- [x] Secrets injected via CI/CD (not hardcoded)
- [x] Security headers set for each request
- [x] Build logs don't contain secrets

## 🚀 Running the Application

### Development

```bash
# Install dependencies
npm install

# Run development server (uses .env.development)
npm run dev

# Visit http://localhost:3000
```

### Staging Build

```bash
# Create staging environment file
cp .env.example .env.staging
# Edit .env.staging with staging values

# Build for staging
npm run build:staging

# Start production server
npm start
```

### Production Build

```bash
# Create production environment file
cp .env.example .env.production
# Edit .env.production with production values (use secrets from CI/CD)

# Build for production
npm run build:prod

# Start production server
npm start
```

## 📊 Environment Comparison

| Feature | Development | Staging | Production |
|---------|-------------|---------|------------|
| Debug Mode | ✓ Enabled | ✗ Disabled | ✗ Disabled |
| Analytics | ✗ Disabled | ✓ Enabled | ✓ Enabled |
| API URL | localhost:3001 | staging-api.example.com | api.example.com |
| Database | Local PostgreSQL | AWS RDS | AWS RDS |
| Secrets | Hardcoded (dev only) | GitHub Secrets | GitHub Secrets |
| Log Level | debug | info | warn |

## 🛠️ Common Issues & Solutions

### Issue: "Missing required environment variable: NEXT_PUBLIC_API_URL"

**Solution:** Ensure the correct `.env.{environment}` file exists and contains all required variables.

```bash
# Check which environment you're building for
echo $NODE_ENV

# Verify .env file exists
ls -la .env.*

# Copy template and add values
cp .env.example .env.development
```

### Issue: Secrets exposed in build output

**Solution:** Check that you're not logging environment variables:

```typescript
// ❌ Wrong - secrets visible in logs
console.log(process.env.API_SECRET_KEY);

// ✓ Correct - only log public variables
console.log(process.env.NEXT_PUBLIC_API_URL);
```

### Issue: Different behavior in different environments

**Solution:** Verify the correct values for each environment:

```typescript
import { env } from '@/lib/config';

console.log(`Building for: ${env.environment}`);
console.log(`API URL: ${env.apiUrl}`);
```

## 📚 Why Multi-Environment Setups Matter

1. **Safety**: Prevents accidental use of production data in development
2. **Testing**: Allows thorough testing in staging before production release
3. **Reliability**: Different configurations prevent environment-specific bugs
4. **Security**: Secrets never exposed in source code
5. **Scalability**: Easy to manage multiple deployments
6. **Compliance**: Meets security standards for enterprise applications

This setup mirrors real-world DevOps practices used by major companies like Netflix, Uber, and AWS.

## 📖 References

- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [GitHub Secrets Documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [AWS Parameter Store Guide](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)
- [Azure Key Vault Documentation](https://docs.microsoft.com/en-us/azure/key-vault/)
- [The Twelve-Factor App - Config](https://12factor.net/config)

## 🎓 Learning Outcomes

After completing this project, you'll understand:
- ✓ How to set up environment-specific configurations
- ✓ Best practices for secrets management
- ✓ CI/CD pipeline integration with secrets
- ✓ Type-safe configuration in TypeScript
- ✓ Why separating environments is crucial for production
- ✓ How real-world applications handle deployments

---

**Created as part of Kalvium's Advanced DevOps Concept assignment**

Build it right. Deploy it safely. 🚀

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
