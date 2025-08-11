import { weatherService } from '@/lib/services/weather-service';
import { DEFAULT_LOCATION } from '@/config/api';
import { WeatherData, ForecastData } from '@/types/weather';

export interface HomeDataResult {
  current: WeatherData | null;
  forecast: ForecastData | null;
  error: string | null;
}

// Server-side data fetching
export async function getHomeWeatherData(): Promise<HomeDataResult> {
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