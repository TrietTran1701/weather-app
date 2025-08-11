import Script from 'next/script';

interface StructuredDataProps {
  data: Record<string, any>;
  id?: string;
}

export function StructuredData({ data, id = 'structured-data' }: StructuredDataProps) {
  return (
    <Script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data, null, 0),
      }}
      strategy="beforeInteractive"
    />
  );
}

// Common structured data components
export function WebApplicationStructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Weather App',
    description: 'Get accurate weather forecasts and current conditions for any location worldwide',
    url: 'https://weather-app.vercel.app',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web Browser',
    permissions: 'geolocation',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '1250',
      bestRating: '5',
      worstRating: '1',
    },
    author: {
      '@type': 'Organization',
      name: 'Weather App Team',
      url: 'https://weather-app.vercel.app',
    },
    datePublished: '2024-01-01',
    dateModified: new Date().toISOString().split('T')[0],
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    screenshot: 'https://weather-app.vercel.app/og-image.png',
  };

  return <StructuredData data={data} id="webapp-structured-data" />;
}

export function OrganizationStructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Weather App',
    url: 'https://weather-app.vercel.app',
    logo: 'https://weather-app.vercel.app/android-chrome-512x512.png',
    description: 'Providing accurate weather forecasts and real-time weather data',
    foundingDate: '2024',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'support@weatherapp.com',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://twitter.com/weatherapp',
      'https://github.com/yourusername/weather-app',
    ],
    knowsAbout: [
      'Weather Forecasting',
      'Meteorology',
      'Climate Data',
      'Weather Conditions',
      'Temperature Monitoring',
    ],
  };

  return <StructuredData data={data} id="organization-structured-data" />;
}

export function WebsiteStructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Weather App',
    url: 'https://weather-app.vercel.app',
    description: 'Get accurate weather forecasts and current conditions for any location worldwide',
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://weather-app.vercel.app/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Weather App Team',
      url: 'https://weather-app.vercel.app',
    },
    copyrightYear: new Date().getFullYear(),
    copyrightHolder: {
      '@type': 'Organization',
      name: 'Weather App Team',
    },
  };

  return <StructuredData data={data} id="website-structured-data" />;
}