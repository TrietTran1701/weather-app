import { Metadata } from 'next';
import { StructuredData } from './structured-data';

interface SEOHeadProps {
  structuredData?: Record<string, any>;
  additionalMeta?: Record<string, string>;
  preloadFonts?: string[];
  preconnectDomains?: string[];
}

export function SEOHead({
  structuredData,
  additionalMeta = {},
  preloadFonts = [],
  preconnectDomains = [],
}: SEOHeadProps) {
  return (
    <>
      {/* Structured Data */}
      {structuredData && <StructuredData data={structuredData} />}
      
      {/* Preload critical fonts */}
      {preloadFonts.map((font, index) => (
        <link
          key={index}
          rel="preload"
          href={font}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      ))}
      
      {/* Preconnect to external domains */}
      {preconnectDomains.map((domain, index) => (
        <link key={index} rel="preconnect" href={domain} />
      ))}
      
      {/* Additional meta tags */}
      {Object.entries(additionalMeta).map(([name, content]) => (
        <meta key={name} name={name} content={content} />
      ))}
      
      {/* Performance hints */}
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <meta name="color-scheme" content="light dark" />
    </>
  );
}

// Utility function to generate comprehensive metadata
export function generatePageMetadata({
  title,
  description,
  path,
  image,
  structuredData,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  structuredData?: Record<string, any>;
  noindex?: boolean;
}): Metadata {
  const url = `https://weather-app.vercel.app${path}`;
  
  return {
    title,
    description,
    robots: {
      index: !noindex,
      follow: !noindex,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Weather App',
      images: image ? [{ url: image }] : undefined,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
    alternates: {
      canonical: url,
    },
  };
}