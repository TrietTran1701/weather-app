import { useEffect } from 'react';
import { useWeatherStore } from '@/lib/store/weather-store';
import { fetchCurrentWeather, fetchForecast } from '@/lib/api/weather';
import { DEFAULT_LOCATION } from '@/config/api';
import { APP_CONSTANTS } from '@/lib/utils/constants';

export const useWeather = () => {
  const {
    currentWeather,
    forecast,
    currentLocation,
    isLoading,
    error,
    unit,
    setCurrentWeather,
    setForecast,
    setLoading,
    setError,
  } = useWeatherStore();

  const fetchWeatherData = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);

    try {
      // Convert unit to API format
      const units = unit === 'C' ? 'metric' : 'imperial';
      
      const [weatherResponse, forecastResponse] = await Promise.all([
        fetchCurrentWeather(lat, lon, units),
        fetchForecast(lat, lon, units),
      ]);

      if (weatherResponse.error) {
        setError(weatherResponse.error);
        return;
      }

      if (forecastResponse.error) {
        setError(forecastResponse.error);
        return;
      }

      setCurrentWeather(weatherResponse.data!);
      setForecast(forecastResponse.data!);
    } catch (error) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const refreshWeather = () => {
    if (currentLocation) {
      fetchWeatherData(currentLocation.lat, currentLocation.lon);
    }
  };

  // Initial load with default location
  useEffect(() => {
    if (!currentWeather && !isLoading) {
      fetchWeatherData(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon);
    }
  }, []);

  // Auto-refresh weather data
  useEffect(() => {
    if (!currentWeather) return;

    const interval = setInterval(() => {
      refreshWeather();
    }, APP_CONSTANTS.WEATHER.UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, [currentWeather]);

  return {
    currentWeather,
    forecast,
    currentLocation,
    isLoading,
    error,
    fetchWeatherData,
    refreshWeather,
  };
}; 