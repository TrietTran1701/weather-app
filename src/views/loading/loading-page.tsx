import { Layout, Section } from '@/components/layout';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export function LoadingPage() {
  return (
    <Layout>
      <Section className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-muted-foreground">Loading weather data...</p>
        </div>
      </Section>
    </Layout>
  );
} 