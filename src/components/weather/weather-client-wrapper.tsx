'use client';

import { useEffect, useState } from 'react';
import { useWeatherStore } from '@/lib/store/weather-store';
import { WeatherData, ForecastData } from '@/types/weather';
import { CurrentWeatherCard } from './current-weather-card';
import { WeatherLoadingSpinner, WeatherErrorMessage } from './';
import { weatherService } from '@/lib/services/weather-service';

interface WeatherClientWrapperProps {
  initialWeather: WeatherData;
  initialForecast: ForecastData;
  unit?: 'C' | 'F';
}

export function WeatherClientWrapper({ 
  initialWeather, 
  initialForecast, 
  unit = 'C' 
}: WeatherClientWrapperProps) {
  const { 
    currentWeather, 
    forecast, 
    isLoading, 
    error, 
    setCurrentWeather, 
    setForecast, 
    setLoading, 
    setError 
  } = useWeatherStore();

  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize store with server-side data
  useEffect(() => {
    if (!isInitialized) {
      setCurrentWeather(initialWeather);
      setForecast(initialForecast);
      setIsInitialized(true);
    }
  }, [initialWeather, initialForecast, isInitialized, setCurrentWeather, setForecast]);

  // Auto-refresh functionality
  useEffect(() => {
    if (!isInitialized) return;

    const refreshWeather = async () => {
      try {
        setLoading(true);
        const { current, forecast } = await weatherService.getWeatherData(
          initialWeather.coord.lat,
          initialWeather.coord.lon
        );
        setCurrentWeather(current);
        setForecast(forecast);
        setError(null);
      } catch (error) {
        setError('Failed to refresh weather data');
      } finally {
        setLoading(false);
      }
    };

    const interval = setInterval(refreshWeather, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [isInitialized, initialWeather.coord.lat, initialWeather.coord.lon, setCurrentWeather, setForecast, setLoading, setError]);

  if (!isInitialized) {
    return <WeatherLoadingSpinner size="lg" message="Initializing..." />;
  }

  if (isLoading) {
    return <WeatherLoadingSpinner size="lg" message="Refreshing weather data..." />;
  }

  if (error) {
    return (
      <WeatherErrorMessage 
        message={error} 
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (!currentWeather) {
    return (
      <div className="text-center">
        <p className="text-muted-foreground mb-4">No weather data available</p>
        <a 
          href="/search"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
          Search for a location
        </a>
      </div>
    );
  }

  return (
    <CurrentWeatherCard 
      weather={currentWeather} 
      unit={unit} 
      className="mb-8"
    />
  );
} 