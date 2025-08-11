import { WeatherLoadingSpinner } from '@/components/weather';

export function SearchLoadingView() {
  return (
    <div className="flex items-center justify-center py-8">
      <WeatherLoadingSpinner size="md" message="Loading..." />
    </div>
  );
} 