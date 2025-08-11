import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Layout, Section } from '@/components/layout';
import { generateMetadata as createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Page Not Found - 404 Error",
  description: "The page you're looking for doesn't exist. Return to the Weather App homepage to check current weather conditions and forecasts.",
  url: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <Layout>
      <Section className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Button asChild>
            <Link href="/">Go back home</Link>
          </Button>
        </div>
      </Section>
    </Layout>
  );
} 