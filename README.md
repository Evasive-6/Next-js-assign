# Next.js Environment-Aware Builds & Secrets Management

A comprehensive Next.js project demonstrating **production-grade multi-environment deployments** with secure secrets management, CI/CD integration, and best practices for development, staging, and production environments.

## 📋 Table of Contents

- [Objective](#objective)
- [Project Overview](#project-overview)
- [What's Implemented](#whats-implemented)
- [Environment Setup](#environment-setup)
- [Build Scripts](#build-scripts)
- [Secrets Management](#secrets-management)
- [CI/CD Integration](#cicd-integration)
- [Running the App](#running-the-app)
- [Security Checklist](#security-checklist)
- [Video Walkthrough](#video-walkthrough)

## 🎯 Objective

This assignment demonstrates understanding of:
- ✅ **Multi-environment configurations** - Separate setups for dev, staging, and production
- ✅ **Secure secrets management** - Using GitHub Secrets, AWS Parameter Store, or Azure Key Vault
- ✅ **Environment-aware builds** - Different build outputs for different deployment targets
- ✅ **CI/CD best practices** - Automated testing and deployment pipelines
- ✅ **Zero-exposure security** - Ensuring no sensitive data is ever committed to GitHub

---

## 📂 Project Overview

```
Next-js-assign/
├── README.md                          # Main documentation (this file)
├── GITHUB_SECRETS_SETUP.md            # GitHub Secrets configuration guide
├── QUICKSTART.md                      # Quick start instructions
├── REFLECTION.md                      # Learning reflection & challenges faced
├── .github/
│   └── workflows/
│       └── build-deploy.yml           # CI/CD pipeline configuration
└── env-aware-nextjs/                  # Main Next.js application
    ├── .env.example                   # Template file (TRACKED in git)
    ├── .env.development               # Dev config (NOT tracked)
    ├── .env.staging                   # Staging config (NOT tracked)
    ├── .env.production                # Prod config (NOT tracked)
    ├── .gitignore                     # Ensures .env files aren't committed
    ├── next.config.ts                 # Loads correct .env based on NODE_ENV
    ├── package.json                   # Build scripts for each environment
    ├── tsconfig.json                  # TypeScript configuration
    ├── postcss.config.mjs             # Tailwind CSS config
    ├── src/
    │   ├── lib/
    │   │   ├── config.ts              # ✅ Server-side config (includes secrets)
    │   │   └── client-env.ts          # ✅ Client-side config (public only)
    │   ├── components/
    │   │   └── EnvironmentInfo.tsx    # Display environment info
    │   └── app/
    │       ├── layout.tsx
    │       ├── page.tsx
    │       └── globals.css
    └── public/                        # Static files
```

---

## 🏗️ What's Implemented

### 1. **Environment Configuration Files**

#### `.env.example` (TRACKED - Safe Template)
```env
# Public variables - safe to expose in browser
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=Env-Aware App
NEXT_PUBLIC_ENVIRONMENT=development

# Server-only variables - NEVER exposed to client
DATABASE_URL=postgres://user:pass@localhost:5432/db
API_SECRET_KEY=your-secret-key-here
JWT_SECRET=your-jwt-secret
AUTH_TOKEN=your-auth-token
ENABLE_ANALYTICS=false
ENABLE_DEBUG_MODE=true
LOG_LEVEL=debug
```

#### `.env.development` (NOT TRACKED - Dev Secrets)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=App (DEV)
NEXT_PUBLIC_ENVIRONMENT=development
DATABASE_URL=postgres://dev_user:dev_pass@localhost:5432/dev_db
API_SECRET_KEY=dev-secret-12345
ENABLE_DEBUG_MODE=true
LOG_LEVEL=debug
```

#### `.env.staging` (NOT TRACKED - Staging Secrets)
```env
NEXT_PUBLIC_API_URL=https://staging-api.example.com/api
NEXT_PUBLIC_APP_NAME=App (STAGING)
NEXT_PUBLIC_ENVIRONMENT=staging
DATABASE_URL=$STAGING_DB_PASSWORD  # Injected from GitHub Secrets
API_SECRET_KEY=$STAGING_API_SECRET_KEY
ENABLE_DEBUG_MODE=false
LOG_LEVEL=info
```

#### `.env.production` (NOT TRACKED - Prod Secrets)
```env
NEXT_PUBLIC_API_URL=https://api.example.com/api
NEXT_PUBLIC_APP_NAME=App
NEXT_PUBLIC_ENVIRONMENT=production
DATABASE_URL=$PROD_DATABASE_URL
API_SECRET_KEY=$PROD_API_SECRET_KEY
JWT_SECRET=$PROD_JWT_SECRET
ENABLE_DEBUG_MODE=false
LOG_LEVEL=warn
```

### 2. **Type-Safe Configuration Access**

#### `src/lib/config.ts` - Server-Side Config
```typescript
export interface EnvironmentConfig {
  apiUrl: string;
  appName: string;
  environment: "development" | "staging" | "production";
  enableAnalytics: boolean;
  enableDebugMode: boolean;
  logLevel: "debug" | "info" | "warn" | "error";
}

export const env: EnvironmentConfig = {
  apiUrl: getEnv("NEXT_PUBLIC_API_URL"),
  appName: getEnv("NEXT_PUBLIC_APP_NAME"),
  environment: getEnv("NEXT_PUBLIC_ENVIRONMENT") as any,
  enableAnalytics: getBooleanEnv("ENABLE_ANALYTICS", false),
  enableDebugMode: getBooleanEnv("ENABLE_DEBUG_MODE", false),
  logLevel: getEnv("LOG_LEVEL", "info") as any,
};

// Server-only secrets - NEVER exposed to browser
export const secrets = {
  databaseUrl: process.env.DATABASE_URL,
  apiSecretKey: process.env.API_SECRET_KEY,
  jwtSecret: process.env.JWT_SECRET,
  authToken: process.env.AUTH_TOKEN,
};
```

#### `src/lib/client-env.ts` - Client-Side Config
```typescript
'use client';

// Only public variables
export const clientEnv = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL,
  appName: process.env.NEXT_PUBLIC_APP_NAME,
  environment: process.env.NEXT_PUBLIC_ENVIRONMENT,
} as const;
```

### 3. **Build Scripts** (package.json)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "build:development": "NODE_ENV=development next build",
    "build:staging": "NODE_ENV=staging next build",
    "build:production": "NODE_ENV=production next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

---

## 🔐 Secrets Management

### How Secrets Are Handled

| Variable Type | Exposure | Storage | Tracking |
|---------------|----------|---------|----------|
| `NEXT_PUBLIC_*` | Browser | `.env.example` | ✅ Tracked in git |
| `DB_PASSWORD`, `API_KEY`, `JWT_*` | Server-only | GitHub Secrets / .env.* | ❌ NOT tracked |

### Key Principles

1. **Never Commit Secrets**
   ```bash
   # .gitignore ensures .env files are never committed
   .env.development
   .env.staging
   .env.production
   ```

2. **Public Variables Only in .env.example**
   ```env
   ✅ NEXT_PUBLIC_API_URL=https://api.example.com (SAFE)
   ❌ API_SECRET_KEY=secret123 (DANGEROUS - use GitHub Secrets)
   ```

3. **Server-Only Access**
   ```typescript
   // ✓ Server Component - can access secrets
   import { secrets } from '@/lib/config';
   const dbUrl = secrets.databaseUrl;
   
   // ✗ Browser - cannot access secrets
   const apiKey = process.env.API_SECRET_KEY; // undefined
   ```

---

## 🔑 Storing Secrets

### Option 1: GitHub Secrets (Recommended)

1. **Go to Repository Settings → Secrets and Variables → Actions**
2. **Add secrets for each environment:**
   ```
   STAGING_DB_PASSWORD
   STAGING_API_SECRET_KEY
   PROD_DATABASE_URL
   PROD_API_SECRET_KEY
   PROD_JWT_SECRET
   ```
3. **Reference in CI/CD workflow:**
   ```yaml
   env:
     PROD_API_SECRET_KEY: ${{ secrets.PROD_API_SECRET_KEY }}
   ```

### Option 2: AWS Systems Manager Parameter Store

```bash
# Store secrets
aws ssm put-parameter --name /env/prod/api-key --value "key" --type SecureString

# Retrieve in CI/CD
export PROD_API_SECRET_KEY=$(aws ssm get-parameter --name /env/prod/api-key --query 'Parameter.Value' --output text)
npm run build:production
```

### Option 3: Azure Key Vault

```bash
# Store secrets
az keyvault secret set --vault-name mykeyvault --name prod-api-key --value "key"

# Retrieve in CI/CD
export PROD_API_SECRET_KEY=$(az keyvault secret show --vault-name mykeyvault --name prod-api-key --query value -o tsv)
npm run build:production
```

---

## 🚀 CI/CD Integration

### GitHub Actions Workflow (`.github/workflows/build-deploy.yml`)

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
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build for staging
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
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build for production
        env:
          NODE_ENV: production
          NEXT_PUBLIC_API_URL: https://api.example.com/api
          NEXT_PUBLIC_ENVIRONMENT: production
          PROD_DATABASE_URL: ${{ secrets.PROD_DATABASE_URL }}
          PROD_API_SECRET_KEY: ${{ secrets.PROD_API_SECRET_KEY }}
          PROD_JWT_SECRET: ${{ secrets.PROD_JWT_SECRET }}
        run: npm run build:production
      
      - name: Deploy to production
        run: npm run deploy:prod
```

---

## 🎮 Running the App

### Development

```bash
cd env-aware-nextjs

# Install dependencies
npm install

# Run dev server (loads .env.development)
npm run dev

# Open http://localhost:3000
```

### Build for Staging

```bash
# Create .env.staging from template
cp .env.example .env.staging

# Edit with staging values
# DATABASE_URL=staging-db-url
# API_SECRET_KEY=staging-key

# Build
npm run build:staging

# Start
npm start
```

### Build for Production

```bash
# Create .env.production from template (or use CI/CD)
cp .env.example .env.production

# Edit with production values
# DATABASE_URL=$PROD_DATABASE_URL (from GitHub Secrets)
# API_SECRET_KEY=$PROD_API_SECRET_KEY

# Build
npm run build:production

# Start
npm start
```

---

## ✅ Security Checklist

- [x] `.env*` files (except `.env.example`) in `.gitignore`
- [x] `.env.example` tracked for reference
- [x] Secrets stored in GitHub Secrets, not in code
- [x] `NEXT_PUBLIC_*` variables safe to expose
- [x] Server-only secrets never logged
- [x] Different builds for different environments
- [x] Type-safe configuration access (TypeScript)
- [x] No hardcoded credentials
- [x] Environment-specific API endpoints
- [x] Security headers in `next.config.ts`
- [x] Build logs don't contain secrets

---

## 🎥 Video Walkthrough

See `REFLECTION.md` for:
- Video link (3-5 minute walkthrough on Google Drive)
- Environment setup explanation
- Secrets management strategy
- Build differentiation demo
- Challenges faced and solutions

---

## 📊 Environment Comparison

| Feature | Development | Staging | Production |
|---------|:----------:|:--------:|:----------:|
| Debug Mode | ✅ | ❌ | ❌ |
| Analytics | ❌ | ✅ | ✅ |
| API URL | localhost:3001 | staging-api.* | api.* |
| Database | PostgreSQL Local | AWS RDS | AWS RDS |
| Log Level | debug | info | warn |
| Secrets Storage | Hardcoded (dev only) | GitHub Secrets | GitHub Secrets |

---

## 🛠️ Common Issues & Solutions

### "Missing required environment variable"
```bash
# Verify NODE_ENV is set
echo $NODE_ENV

# Ensure .env.{environment} exists
ls -la .env.*

# Copy from template
cp .env.example .env.development
```

### Secrets visible in build logs
```typescript
// ❌ Wrong
console.log(process.env.API_SECRET_KEY);

// ✅ Correct
console.log(process.env.NEXT_PUBLIC_API_URL);
```

### Different behavior per environment
```typescript
import { env } from '@/lib/config';

if (env.environment === 'production') {
  // Only in production
}
```

---

## 📚 Why Multi-Environment Setups Matter

1. **Safety** - Prevents using production data in development
2. **Testing** - Thorough staging before production
3. **Reliability** - Catches environment-specific bugs
4. **Security** - Secrets never in source code
5. **Compliance** - Meets enterprise security standards
6. **Scalability** - Manage multiple deployments easily

This mirrors real-world DevOps practices at Netflix, Uber, Amazon, and Microsoft.

---

## 📖 Additional Resources

- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [GitHub Secrets Documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [AWS Parameter Store Guide](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)
- [Azure Key Vault](https://docs.microsoft.com/en-us/azure/key-vault/)
- [The Twelve-Factor App - Config](https://12factor.net/config)

---

## 📝 Documentation Files

- **[QUICKSTART.md](./QUICKSTART.md)** - Get up and running in 5 minutes
- **[GITHUB_SECRETS_SETUP.md](./GITHUB_SECRETS_SETUP.md)** - Detailed GitHub Secrets setup
- **[REFLECTION.md](./REFLECTION.md)** - Learning reflection & video link
- **[env-aware-nextjs/README.md](./env-aware-nextjs/README.md)** - Technical deep dive

---

**Kalvium Advanced DevOps Concept Assignment - Environment-Aware Builds & Secrets Management**

*Build it right. Deploy it safely. Scale it confidently. 🚀*