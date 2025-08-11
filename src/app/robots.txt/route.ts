import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export function GET(): Response {
  const robots: MetadataRoute.Robots = {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/_next/', '/.well-known/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };

  const robotsText = `# Robots.txt for ${siteConfig.name}
# Generated automatically

${robots.rules
  .map(
    (rule) => `
User-agent: ${rule.userAgent}
${rule.allow?.map((path) => `Allow: ${path}`).join('\n') || ''}
${rule.disallow?.map((path) => `Disallow: ${path}`).join('\n') || ''}
`
  )
  .join('\n')}

Sitemap: ${robots.sitemap}
Host: ${robots.host}

# Additional directives
Crawl-delay: 1
`;

  return new Response(robotsText, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400', // Cache for 24 hours
    },
  });
}