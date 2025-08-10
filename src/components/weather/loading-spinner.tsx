import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { cn } from '@/lib/utils';

interface WeatherLoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  className?: string;
}

export function WeatherLoadingSpinner({ 
  size = 'md', 
  message = 'Loading weather data...',
  className 
}: WeatherLoadingSpinnerProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <LoadingSpinner size={size} className="mb-4" />
      {message && (
        <p className="text-muted-foreground text-center">{message}</p>
      )}
    </div>
  );
} 