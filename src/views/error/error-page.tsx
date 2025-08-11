import { Layout, Section } from '@/components/layout';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface ErrorPageProps {
  error?: Error;
  reset?: () => void;
}

export function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <Layout>
      <Section className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">Something went wrong!</h1>
          <p className="text-muted-foreground mb-6">
            {error?.message || 'An unexpected error occurred. Please try again.'}
          </p>
          <div className="flex gap-4 justify-center">
            {reset && (
              <Button onClick={reset}>
                Try again
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/">
                Go back home
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </Layout>
  );
} 