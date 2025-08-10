import { Suspense } from 'react';


import { API_CONFIG } from '@/config/api';
import { ForecastData, WeatherData } from '@/types/weather';
import { Layout, Section } from '@/components/layout';
import { 
  WeatherLoadingSpinner, 
  WeatherErrorMessage,
  WeatherIcon,
  ForecastCard
} from '@/components/weather';
import { WeatherClientWrapper } from '@/components/weather/weather-client-wrapper';
import { weatherService } from '@/lib/services/weather-service';
import { DEFAULT_LOCATION } from '@/config/api';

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

// Server-side data fetching
async function getWeatherData() {
  try {
    const { current, forecast } = await weatherService.getWeatherData(
      DEFAULT_LOCATION.lat,
      DEFAULT_LOCATION.lon,
      'metric' // Explicitly use metric units for Celsius
    );
    return { current, forecast, error: null };
  } catch (error) {
    return { 
      current: null, 
      forecast: null, 
      error: error instanceof Error ? error.message : 'Failed to fetch weather data' 
    };
  }
}

export default async function HomePage() {
  // Server-side data fetching
  const { current: currentWeather, forecast, error } = await getWeatherData();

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
        <WeatherClientWrapper 
          initialWeather={currentWeather} 
          initialForecast={forecast!} 
          unit="C"
        />

        {/* Enhanced 5-Day Forecast with 3-hour intervals */}
        {forecast && (
          <ForecastCard forecast={forecast} unit="C" />
        )}
      </Section>
    </Layout>
  );
}


