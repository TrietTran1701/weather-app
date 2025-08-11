import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  noindex?: boolean;
  keywords?: string[];
  type?: 'website' | 'article';
  publishedAt?: string;
  authors?: string[];
}

export function generateMetadata({
  title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  url,
  noindex = false,
  keywords = [],
  type = 'website',
  publishedAt,
  authors,
}: SEOProps = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const fullUrl = url ? `${siteConfig.url}${url}` : siteConfig.url;

  const defaultKeywords = [
    'weather',
    'weather app',
    'weather forecast',
    'current weather',
    'temperature',
    'climate',
    'meteorology',
    'weather data',
    'weather conditions',
    'weather information',
  ];

  const allKeywords = [...defaultKeywords, ...keywords];

  return {
    title: fullTitle,
    description,
    keywords: allKeywords.join(', '),
    authors: authors?.map(name => ({ name })) || [{ name: 'Weather App Team' }],
    creator: 'Weather App Team',
    publisher: 'Weather App',
    robots: {
      index: !noindex,
      follow: !noindex,
      googleBot: {
        index: !noindex,
        follow: !noindex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type,
      locale: 'en_US',
      url: fullUrl,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title || siteConfig.name,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
      creator: '@weatherapp',
      site: '@weatherapp',
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    alternates: {
      canonical: fullUrl,
    },
    ...(publishedAt && {
      other: {
        'article:published_time': publishedAt,
        'article:author': authors?.join(', ') || 'Weather App Team',
      },
    }),
  };
}

export function generateStructuredData({
  title,
  description = siteConfig.description,
  url,
  image = siteConfig.ogImage,
  type = 'WebApplication',
}: {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  type?: string;
} = {}) {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const fullUrl = url ? `${siteConfig.url}${url}` : siteConfig.url;

  const baseStructuredData = {
    '@context': 'https://schema.org',
    '@type': type,
    name: fullTitle,
    description,
    url: fullUrl,
    image,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '1250',
    },
  };

  if (type === 'WebApplication') {
    return {
      ...baseStructuredData,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript. Requires HTML5.',
      permissions: 'Geolocation',
      screenshot: image,
      softwareVersion: '1.0.0',
      releaseNotes: 'Initial release with weather forecasting capabilities',
    };
  }

  return baseStructuredData;
}

export function generateBreadcrumbStructuredData(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}