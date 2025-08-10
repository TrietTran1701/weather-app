'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, MapPin, Trash2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSearchStore } from '@/lib/store/search-store';
import { useWeatherStore } from '@/lib/store/weather-store';
import { useDebounce } from '@/lib/hooks/use-debounce';
import { useLocalStorage } from '@/lib/hooks/use-local-storage';
import { searchLocation } from '@/lib/api/geocoding';
import { fetchCurrentWeather, fetchForecast } from '@/lib/api/weather';
import { SearchHistoryItem } from '@/types/search';
import { Location } from '@/types/weather';
import { APP_CONSTANTS, ERROR_MESSAGES } from '@/lib/utils/constants';
import { searchQuerySchema } from '@/lib/validations/search';

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [searchHistory, setSearchHistory] = useLocalStorage<SearchHistoryItem[]>(
    APP_CONSTANTS.STORAGE_KEYS.SEARCH_HISTORY,
    []
  );
  
  const { 
    searchResults, 
    isLoading, 
    error, 
    setSearchResults, 
    setLoading, 
    setError,
    addToHistory 
  } = useSearchStore();
  
  const { setCurrentWeather, setForecast, setCurrentLocation } = useWeatherStore();
  
  const debouncedQuery = useDebounce(query, APP_CONSTANTS.SEARCH.DEBOUNCE_DELAY);

  // Search effect
  useEffect(() => {
    if (debouncedQuery.length >= APP_CONSTANTS.SEARCH.MIN_QUERY_LENGTH) {
      performSearch(debouncedQuery);
    } else {
      setSearchResults([]);
    }
  }, [debouncedQuery]);

  const performSearch = async (searchQuery: string) => {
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
  };

  const handleLocationSelect = async (location: Location) => {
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
  };

  const handleHistorySelect = async (historyItem: SearchHistoryItem) => {
    await handleLocationSelect(historyItem.location);
  };

  const removeFromHistory = (id: string) => {
    setSearchHistory(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="sm">
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">Search Location</h1>
      </div>

      {/* Search Form */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Search for a city or country</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Enter city name, country..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button 
              onClick={() => performSearch(query)}
              disabled={query.length < APP_CONSTANTS.SEARCH.MIN_QUERY_LENGTH || isLoading}
            >
              Search
            </Button>
          </div>
          
          {error && (
            <p className="text-destructive text-sm mt-2">{error}</p>
          )}
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {searchResults.map((result, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
                  onClick={() => handleLocationSelect(result)}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{result.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {result.country}{result.state ? `, ${result.state}` : ''}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search History */}
      {searchHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Searches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {searchHistory.map((historyItem) => (
                <div
                  key={historyItem.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                >
                  <div
                    className="flex items-center gap-2 flex-1 cursor-pointer"
                    onClick={() => handleHistorySelect(historyItem)}
                  >
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{historyItem.location.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {historyItem.location.country}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromHistory(historyItem.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      )}
    </div>
  );
} 