import { ErrorMessage } from '@/components/ui/error-message';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WeatherErrorMessageProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function WeatherErrorMessage({ 
  message, 
  onRetry,
  className 
}: WeatherErrorMessageProps) {
  return (
    <div className={cn('text-center', className)}>
      <ErrorMessage message={message} className="mb-4" />
      {onRetry && (
        <Button onClick={onRetry} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      )}
    </div>
  );
} 