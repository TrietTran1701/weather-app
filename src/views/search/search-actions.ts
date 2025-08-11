import { useCallback } from 'react';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { searchLocation } from '@/lib/api/geocoding';
import { fetchCurrentWeather, fetchForecast } from '@/lib/api/weather';
import { SearchHistoryItem, SearchResult } from '@/types/search';
import { Location, WeatherData, ForecastData } from '@/types/weather';
import { APP_CONSTANTS, ERROR_MESSAGES } from '@/lib/utils/constants';
import { searchQuerySchema } from '@/lib/validations/search';

interface SearchActionsProps {
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchResults: (results: SearchResult[]) => void;
  setCurrentWeather: (weather: WeatherData) => void;
  setForecast: (forecast: ForecastData) => void;
  setCurrentLocation: (location: Location) => void;
  addToHistory: (item: SearchHistoryItem) => void;
  setSearchHistory: (updater: (prev: SearchHistoryItem[]) => SearchHistoryItem[]) => void;
  router: AppRouterInstance;
}

export function useSearchActions({
  setLoading,
  setError,
  setSearchResults,
  setCurrentWeather,
  setForecast,
  setCurrentLocation,
  addToHistory,
  setSearchHistory,
  router,
}: SearchActionsProps) {
  const performSearch = useCallback(async (searchQuery: string) => {
    setLoading(true);
    setError(null);

    try {
      const validation = searchQuerySchema.safeParse({ query: searchQuery });
      if (!validation.success) {
        setError(ERROR_MESSAGES.INVALID_SEARCH);
        return;
      }

      const response = await searchLocation(searchQuery);
      
      if (response.error) {
        setError(response.error);
        return;
      }

      if (!response.data || response.data.length === 0) {
        setError(ERROR_MESSAGES.LOCATION_NOT_FOUND);
        return;
      }

      setSearchResults(response.data);
    } catch (error) {
      setError(ERROR_MESSAGES.DEFAULT);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setSearchResults]);

  const handleLocationSelect = useCallback(async (location: Location) => {
    setLoading(true);
    
    try {
      // Fetch weather data for selected location
      const [weatherResponse, forecastResponse] = await Promise.all([
        fetchCurrentWeather(location.lat, location.lon),
        fetchForecast(location.lat, location.lon)
      ]);

      if (weatherResponse.error) {
        setError(weatherResponse.error);
        return;
      }

      if (forecastResponse.error) {
        setError(forecastResponse.error);
        return;
      }

      // Update weather store
      setCurrentWeather(weatherResponse.data!);
      setForecast(forecastResponse.data!);
      setCurrentLocation(location);

      // Add to search history
      const historyItem: SearchHistoryItem = {
        id: `${location.name}-${location.country}-${Date.now()}`,
        query: `${location.name}, ${location.country}`,
        location,
        timestamp: Date.now(),
      };
      
      addToHistory(historyItem);
      setSearchHistory(prev => [historyItem, ...prev.filter(h => h.id !== historyItem.id)].slice(0, APP_CONSTANTS.SEARCH.MAX_HISTORY_ITEMS));

      // Navigate to home page
      router.push('/');
    } catch (error) {
      setError(ERROR_MESSAGES.DEFAULT);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setCurrentWeather, setForecast, setCurrentLocation, addToHistory, setSearchHistory, router]);

  const handleHistorySelect = useCallback(async (historyItem: SearchHistoryItem) => {
    await handleLocationSelect(historyItem.location);
  }, [handleLocationSelect]);

  const removeFromHistory = useCallback((id: string) => {
    setSearchHistory(prev => prev.filter(item => item.id !== id));
  }, [setSearchHistory]);

  return {
    performSearch,
    handleLocationSelect,
    handleHistorySelect,
    removeFromHistory,
  };
} 