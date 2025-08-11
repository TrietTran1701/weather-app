import { Layout, Section } from '@/components/layout';
import { WeatherErrorMessage } from '@/components/weather';

interface HomeErrorViewProps {
  error: string;
}

export function HomeErrorView({ error }: HomeErrorViewProps) {
  return (
    <Layout>
      <Section className="flex items-center justify-center min-h-[60vh]">
        <WeatherErrorMessage 
          message={error} 
          onRetry={() => window.location.reload()}
        />
      </Section>
    </Layout>
  );
} 