# Deployment Guide

## Overview

This guide covers deploying the Weather App to various hosting platforms.

## Prerequisites

- Node.js 18+ installed
- Git repository set up
- OpenWeather API key
- Environment variables configured

## Environment Setup

### Required Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_openweather_api_key_here
NEXT_PUBLIC_OPENWEATHER_BASE_URL=https://api.openweathermap.org/data/2.5
NEXT_PUBLIC_GEOCODING_BASE_URL=https://api.openweathermap.org/geo/1.0
```

### Getting OpenWeather API Key

1. Visit [OpenWeather](https://openweathermap.org/)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key

## Deployment Options

### Vercel (Recommended)

Vercel is the easiest platform for deploying Next.js applications.

#### Steps:

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Set Environment Variables**:
   - Go to your Vercel dashboard
   - Navigate to your project
   - Go to Settings > Environment Variables
   - Add your environment variables

5. **Automatic Deployments**:
   - Connect your GitHub repository
   - Vercel will automatically deploy on push to main branch

#### Vercel Configuration

Create a `vercel.json` file (optional):

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "installCommand": "npm install"
}
```

### Netlify

#### Steps:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Drag and drop the `.next` folder to Netlify
   - Or use Netlify CLI:
     ```bash
     npm install -g netlify-cli
     netlify deploy
     ```

3. **Set Environment Variables**:
   - Go to Site settings > Environment variables
   - Add your environment variables

#### Netlify Configuration

Create a `netlify.toml` file:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Railway

#### Steps:

1. **Connect Repository**:
   - Go to Railway dashboard
   - Connect your GitHub repository

2. **Set Environment Variables**:
   - Add environment variables in Railway dashboard

3. **Deploy**:
   - Railway will automatically deploy your app

### Docker Deployment

#### Dockerfile

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js collects completely anonymous telemetry data about general usage.
# Learn more here: https://nextjs.org/telemetry
# Uncomment the following line in case you want to disable telemetry during the build.
ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

#### Docker Compose

Create a `docker-compose.yml`:

```yaml
version: '3.8'
services:
  weather-app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_OPENWEATHER_API_KEY=${NEXT_PUBLIC_OPENWEATHER_API_KEY}
      - NEXT_PUBLIC_OPENWEATHER_BASE_URL=${NEXT_PUBLIC_OPENWEATHER_BASE_URL}
      - NEXT_PUBLIC_GEOCODING_BASE_URL=${NEXT_PUBLIC_GEOCODING_BASE_URL}
```

#### Build and Run

```bash
# Build the image
docker build -t weather-app .

# Run the container
docker run -p 3000:3000 --env-file .env.local weather-app
```

## Performance Optimization

### Build Optimization

1. **Enable Compression**:
   ```bash
   npm run build
   ```

2. **Analyze Bundle**:
   ```bash
   npm install -g @next/bundle-analyzer
   ANALYZE=true npm run build
   ```

### Runtime Optimization

1. **Enable Caching**:
   - Configure CDN caching headers
   - Use Next.js built-in caching

2. **Image Optimization**:
   - Use Next.js Image component
   - Optimize weather icons

3. **API Optimization**:
   - Implement request caching
   - Use proper error handling

## Monitoring and Analytics

### Vercel Analytics

Enable Vercel Analytics for performance monitoring:

```bash
npm install @vercel/analytics
```

### Error Monitoring

Consider adding error monitoring:

```bash
npm install @sentry/nextjs
```

## Security Considerations

### Environment Variables

- Never commit `.env.local` to version control
- Use platform-specific secret management
- Rotate API keys regularly

### API Security

- Implement rate limiting
- Validate API responses
- Handle errors gracefully

### Content Security Policy

Add CSP headers in `next.config.js`:

```javascript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
          }
        ]
      }
    ]
  }
}
```

## Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check Node.js version (18+)
   - Clear `.next` folder
   - Reinstall dependencies

2. **Environment Variables**:
   - Ensure all required variables are set
   - Check variable names (case-sensitive)
   - Verify API key is valid

3. **API Errors**:
   - Check OpenWeather API status
   - Verify API key permissions
   - Check rate limits

### Debug Commands

```bash
# Check build output
npm run build

# Run tests
npm run test

# Lint code
npm run lint

# Check TypeScript
npx tsc --noEmit
```

## Support

For deployment issues:

1. Check platform-specific documentation
2. Review error logs
3. Verify environment configuration
4. Test locally before deploying 