'use client';

import type { Metadata } from 'next';
import { ErrorPage } from '@/views/error';

// Note: global-error.tsx cannot export metadata since it's a client component
// The metadata is handled by the error boundary layout

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <ErrorPage error={error} reset={reset} />
      </body>
    </html>
  );
}