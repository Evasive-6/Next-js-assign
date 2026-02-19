# 🔐 GitHub Secrets Setup Guide

This guide walks you through setting up secure secrets management for your Next.js application using GitHub Secrets.

## What are GitHub Secrets?

GitHub Secrets allow you to store sensitive information (API keys, passwords, tokens) that can be used in CI/CD workflows without exposing them in your repository code or logs.

## Step-by-Step Setup

### Step 1: Go to Repository Settings

1. Navigate to your GitHub repository
2. Click on **Settings** (top navigation)
3. Click on **Secrets and variables** → **Actions** (left sidebar)

### Step 2: Create Secrets for Each Environment

#### Development Secrets
These are optional since development uses local values, but for consistency:

```
NEXT_PUBLIC_API_URL: http://localhost:3001/api
NEXT_PUBLIC_ENVIRONMENT: development
```

#### Staging Secrets

Click **New repository secret** and add:

1. **STAGING_DB_PASSWORD**
   - Value: `postgres_password_for_staging_db`
   
2. **STAGING_API_SECRET_KEY**
   - Value: `sk_staging_abc123xyz789`

3. **STAGING_API_URL** (optional)
   - Value: `https://staging-api.example.com/api`

Example:
```
Name: STAGING_DB_PASSWORD
Value: [paste your actual staging database password]
```

#### Production Secrets

1. **PROD_DATABASE_URL**
   - Value: `postgres://user:password@prod-db.rds.amazonaws.com:5432/prod_db`
   
2. **PROD_API_SECRET_KEY**
   - Value: `sk_live_super_secret_key_xyz`
   
3. **PROD_JWT_SECRET**
   - Value: `your_jwt_secret_for_token_signing`

4. **PROD_AUTH_TOKEN**
   - Value: `auth_token_for_external_services`

5. **VERCEL_TOKEN** (if deploying to Vercel)
   - Value: `vercel_deployment_token`

## Secret Naming Convention

Follow this pattern for clarity:

```
[ENVIRONMENT]_[SERVICE]_[TYPE]

Examples:
STAGING_DB_PASSWORD        # Database for staging
STAGING_API_SECRET_KEY     # API secret for staging
PROD_DATABASE_URL          # Database URL for production
PROD_MAIL_API_KEY          # Email service API key
VERCEL_TOKEN               # Deployment token
```

## Using Secrets in GitHub Actions

In your `.github/workflows/build-deploy.yml`:

```yaml
- name: Build for staging
  env:
    NODE_ENV: staging
    NEXT_PUBLIC_API_URL: https://staging-api.example.com/api
    # Reference secrets with ${{ secrets.SECRET_NAME }}
    STAGING_DB_PASSWORD: ${{ secrets.STAGING_DB_PASSWORD }}
    STAGING_API_SECRET_KEY: ${{ secrets.STAGING_API_SECRET_KEY }}
  run: npm run build:staging
```

## Security Best Practices

✅ **DO:**
- Use different secrets for each environment
- Rotate secrets regularly (at least annually)
- Use strong, randomly generated values
- Document what each secret is for (in a private document)
- Review who has access to secrets in your organization
- Use GitHub's secret masking (automatic)

❌ **DON'T:**
- Commit secrets to your repository
- Use the same secret for multiple environments
- Store secrets in plain text locally
- Share secrets in chat, email, or Slack
- Log secrets in your application

## Viewing and Updating Secrets

### View Secrets

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. You'll see a list of secret names
3. The values are hidden (you can't view them, only update them)

### Update a Secret

1. Find the secret in the list
2. Click **Update**
3. Enter the new value
4. Click **Update secret**

### Delete a Secret

1. Find the secret in the list
2. Click **Delete**
3. Confirm deletion

## Troubleshooting

### "Secret not found" error

**Solution:** Check the secret name matches exactly (secrets are case-sensitive)

```javascript
// ✓ Correct
process.env.PROD_API_SECRET_KEY

// ✗ Wrong
process.env.prodApiSecretKey
process.env.Prod_Api_Secret_Key
```

### Workflow not reading secrets

**Solution:** Verify the secret reference syntax:

```yaml
# ✓ Correct
env:
  API_KEY: ${{ secrets.API_KEY }}

# ✗ Wrong
env:
  API_KEY: $secrets.API_KEY
  API_KEY: ${secrets.API_KEY}
```

### Secret changed but old value still used

**Solution:** GitHub caches workflow runs. Secrets update immediately for new workflow runs.

## Example Workflow with Secrets

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build for production
        env:
          NODE_ENV: production
          NEXT_PUBLIC_API_URL: https://api.example.com
          DATABASE_URL: ${{ secrets.PROD_DATABASE_URL }}
          API_SECRET_KEY: ${{ secrets.PROD_API_SECRET_KEY }}
          JWT_SECRET: ${{ secrets.PROD_JWT_SECRET }}
        run: npm run build:prod
      
      - name: Deploy
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: npx vercel deploy --prod --token $VERCEL_TOKEN
```

## Environment Secrets Organization

Organize your secrets by environment in GitHub:

**Staging:**
- STAGING_DATABASE_URL
- STAGING_API_SECRET_KEY
- STAGING_MAIL_API_KEY
- STAGING_STRIPE_KEY

**Production:**
- PROD_DATABASE_URL
- PROD_API_SECRET_KEY
- PROD_MAIL_API_KEY
- PROD_STRIPE_KEY
- VERCEL_TOKEN
- SENTRY_AUTH_TOKEN

## Accessing Secrets in Different Contexts

### In GitHub Actions Workflow
```yaml
env:
  SECRET: ${{ secrets.MY_SECRET }}
```

### In Next.js Server-Side Code (via environment variable)
```typescript
// lib/config.ts
export const secrets = {
  apiKey: process.env.API_SECRET_KEY,
  database: process.env.PROD_DATABASE_URL,
};
```

### Never in Browser/Client Code
```typescript
// ❌ This is WRONG - secrets exposed to users
export const config = {
  apiKey: process.env.API_SECRET_KEY, // Never do this!
};
```

## Rotating Secrets

### When to Rotate
- Every 90 days (security best practice)
- When someone leaves your team
- If a secret is accidentally exposed
- When a service is compromised

### How to Rotate
1. Generate a new secret value
2. Update the secret in GitHub Settings
3. Update the dependent service (if needed)
4. Wait for new deployments
5. Revoke the old secret from the external service

## Additional Resources

- [GitHub Secrets Documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [Using encrypted secrets in workflows](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [OWASP - Secrets Management](https://owasp.org/www-community/attacks/Sensitive_Data_Exposure)

---

**Remember:** Secrets are encrypted at rest and only decrypted when used in a workflow. GitHub masks secret values in logs to prevent accidental exposure.
