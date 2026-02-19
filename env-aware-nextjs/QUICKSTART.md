# 🚀 Quick Start Guide

Get the environment-aware Next.js app running in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git

## Installation

```bash
# 1. Navigate to the project
cd env-aware-nextjs

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env.development

# 4. Edit the development environment (local values are fine)
# nano .env.development (or your editor)

# 5. Start development server
npm run dev

# 6. Open http://localhost:3000
```

## Building for Different Environments

### Development Build
```bash
npm run build:dev
npm start
```

### Staging Build
```bash
npm run build:staging
npm start
```

### Production Build
```bash
npm run build:prod
npm start
```

## View Environment Info

When you run the app, you'll see:
- Current environment name (colored badge)
- API URL for that environment
- App configuration
- Environment-specific alerts

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Home page with environment info
│   └── layout.tsx        # Root layout
├── components/
│   └── EnvironmentInfo.tsx  # Environment display component
├── lib/
│   ├── config.ts         # Server-side config (with secrets)
│   └── client-env.ts     # Client-side public config
```

## Key Concepts

### Environment Files

Three configuration files determine how the app behaves:

- **`.env.development`** - Local development (localhost)
- **`.env.staging`** - Staging deployment (staging API)
- **`.env.production`** - Production (live API)

Copy `.env.example` to create each one.

### Build Scripts

```bash
npm run build:dev       # Set NODE_ENV=development
npm run build:staging   # Set NODE_ENV=staging  
npm run build:prod      # Set NODE_ENV=production
```

Each loads the corresponding `.env.{environment}` file.

### Public vs Secret Variables

**Public** (safe to expose):
```env
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_APP_NAME=My App
```

**Secret** (server-only):
```env
DATABASE_URL=postgres://...
API_SECRET_KEY=sk_...
JWT_SECRET=...
```

## Development Workflow

```bash
# Start dev server
npm run dev

# Make changes to src/
# Changes auto-reload

# Check configuration
echo $NEXT_PUBLIC_API_URL

# Build for production
npm run build:prod

# Test production build locally
npm start
```

## Troubleshooting

### "Module not found: dotenv"
```bash
npm install
```

### "Missing required environment variable"
```bash
# Copy example
cp .env.example .env.development

# Check file exists
ls -la .env.*

# Verify values
cat .env.development
```

### Environment info not showing
- Check that `.env.{environment}` file exists
- Verify `NEXT_PUBLIC_API_URL` is set
- Restart development server

### Different environment not building
```bash
# Check NODE_ENV
echo $NODE_ENV

# Verify correct .env file
cat .env.${NODE_ENV}

# Clean and rebuild
rm -rf .next
npm run build:prod
```

## Configuration Files

### .env.development (local development)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=Env-Aware App (DEV)
NEXT_PUBLIC_ENVIRONMENT=development
ENABLE_DEBUG_MODE=true
LOG_LEVEL=debug
```

### .env.staging (before production)
```env
NEXT_PUBLIC_API_URL=https://staging-api.example.com/api
NEXT_PUBLIC_APP_NAME=Env-Aware App (STAGING)
NEXT_PUBLIC_ENVIRONMENT=staging
ENABLE_DEBUG_MODE=false
LOG_LEVEL=info
```

### .env.production (live)
```env
NEXT_PUBLIC_API_URL=https://api.example.com/api
NEXT_PUBLIC_APP_NAME=Env-Aware App
NEXT_PUBLIC_ENVIRONMENT=production
ENABLE_DEBUG_MODE=false
LOG_LEVEL=warn
```

## Next Steps

1. **Understand the setup** - Read [README.md](./README.md)
2. **Configure secrets** - See [GITHUB_SECRETS_SETUP.md](./GITHUB_SECRETS_SETUP.md)
3. **Review implementation** - Check [REFLECTION.md](./REFLECTION.md)
4. **Deploy to production** - Use `.github/workflows/build-deploy.yml`

## Useful Commands

```bash
# Development
npm run dev              # Start dev server on :3000

# Building
npm run build:dev        # Build for development
npm run build:staging    # Build for staging
npm run build:prod       # Build for production

# Running
npm start                # Start production server

# Code quality
npm run lint             # Run ESLint

# Checking
echo $NODE_ENV           # Check current environment
cat .env.development     # View environment variables
npm list                 # View installed packages
```

## Need Help?

- Check [README.md](./README.md) for full documentation
- See [REFLECTION.md](./REFLECTION.md) for detailed explanations
- Review `.github/workflows/build-deploy.yml` for CI/CD setup
- Check [GITHUB_SECRETS_SETUP.md](./GITHUB_SECRETS_SETUP.md) for secrets

---

**Happy building!** 🚀
