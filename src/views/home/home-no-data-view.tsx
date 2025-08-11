import { Layout, Section } from '@/components/layout';
import Link from 'next/link';

export function HomeNoDataView() {
  return (
    <Layout>
      <Section className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No weather data available</p>
          <Link 
            href="/search"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Search for a location
          </Link>
        </div>
      </Section>
    </Layout>
  );
} 