import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Layout, Section } from '@/components/layout';

export default function Loading() {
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