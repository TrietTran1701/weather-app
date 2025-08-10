'use client';

import { Suspense } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useWeatherStore } from '@/lib/store/weather-store';
import { formatDate } from '@/lib/utils/format-date';
import { formatTemperature as formatTemp } from '@/lib/utils/format-temperature';
import { API_CONFIG } from '@/config/api';
import { ForecastData } from '@/types/weather';
import { Layout, Section } from '@/components/layout';
import { 
  CurrentWeatherCard, 
  WeatherLoadingSpinner, 
  WeatherErrorMessage,
  WeatherIcon 
} from '@/components/weather';

interface ForecastItem {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    sea_level: number;
    grnd_level: number;
    humidity: number;
    temp_kf: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust: number;
  };
  visibility: number;
  pop: number;
  sys: {
    pod: string;
  };
  dt_txt: string;
}

export default function HomePage() {
  const { currentWeather, forecast, currentLocation, isLoading, error, unit } = useWeatherStore();

  if (isLoading) {
    return (
      <Layout>
        <Section className="flex items-center justify-center min-h-[60vh]">
          <WeatherLoadingSpinner size="lg" />
        </Section>
      </Layout>
    );
  }

  if (error) {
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

  if (!currentWeather) {
    return (
      <Layout>
        <Section className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">No weather data available</p>
            <a 
              href="/search"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Search for a location
            </a>
          </div>
        </Section>
      </Layout>
    );
  }

  return (
    <Layout>
      <Section spacing="lg">
        {/* Current Weather */}
        <CurrentWeatherCard 
          weather={currentWeather} 
          unit={unit} 
          className="mb-8"
        />

        {/* Forecast */}
        {forecast && (
          <Card>
            <CardHeader>
              <CardTitle>5-Day Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<div>Loading forecast...</div>}>
                <ForecastList forecast={forecast} unit={unit} />
              </Suspense>
            </CardContent>
          </Card>
        )}
      </Section>
    </Layout>
  );
}

function ForecastList({ forecast, unit }: { forecast: ForecastData; unit: 'C' | 'F' }) {
  // Group forecast by day
  const dailyForecasts = forecast.list.reduce((acc: Record<string, ForecastItem[]>, item: ForecastItem) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {} as Record<string, ForecastItem[]>);

  return (
    <div className="space-y-4">
      {Object.entries(dailyForecasts).map(([date, items]: [string, ForecastItem[]]) => (
        <div key={date} className="border rounded-lg p-4">
          <h3 className="font-semibold mb-3">
            {formatDate(new Date(date).getTime() / 1000, 'EEEE, MMM dd')}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {items.map((item: ForecastItem) => (
              <div key={item.dt} className="text-center">
                <div className="text-sm text-muted-foreground">
                  {formatDate(item.dt, 'HH:mm')}
                </div>
                <WeatherIcon
                  icon={item.weather[0].icon}
                  size={32}
                  alt={item.weather[0].description}
                  className="mx-auto my-2"
                />
                <div className="text-sm font-medium">
                  {formatTemp(item.main.temp, unit)}
                </div>
                <div className="text-xs text-muted-foreground capitalize">
                  {item.weather[0].description}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
