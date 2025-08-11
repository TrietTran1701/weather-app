'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Layout, Section } from '@/components/layout';
import { useSearchStore } from '@/lib/store/search-store';
import { useWeatherStore } from '@/lib/store/weather-store';
import { useDebounce } from '@/lib/hooks/use-debounce';
import { useLocalStorage } from '@/lib/hooks/use-local-storage';
import { SearchHistoryItem } from '@/types/search';
import { APP_CONSTANTS } from '@/lib/utils/constants';
import { SearchForm } from './search-form';
import { SearchResults } from './search-results';
import { SearchHistory } from './search-history';
import { SearchLoadingView } from './search-loading-view';
import { useSearchActions } from './search-actions';

export function SearchPage() {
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

  const { performSearch, handleLocationSelect, handleHistorySelect, removeFromHistory } = useSearchActions({
    setLoading,
    setError,
    setSearchResults,
    setCurrentWeather,
    setForecast,
    setCurrentLocation,
    addToHistory,
    setSearchHistory,
    router,
  });

  // Search effect
  useEffect(() => {
    if (debouncedQuery.length >= APP_CONSTANTS.SEARCH.MIN_QUERY_LENGTH) {
      performSearch(debouncedQuery);
    } else {
      setSearchResults([]);
    }
  }, [debouncedQuery, performSearch, setSearchResults]);

  return (
    <Layout headerProps={{ showBackButton: true, title: 'Search Location' }}>
      <Section spacing="lg">
        {/* Search Form */}
        <SearchForm 
          query={query}
          setQuery={setQuery}
          error={error}
          isLoading={isLoading}
          onSearch={() => performSearch(query)}
        />

        {/* Search Results */}
        {searchResults.length > 0 && (
          <SearchResults 
            results={searchResults}
            onLocationSelect={handleLocationSelect}
          />
        )}

        {/* Search History */}
        {searchHistory.length > 0 && (
          <SearchHistory 
            history={searchHistory}
            onHistorySelect={handleHistorySelect}
            onRemoveHistory={removeFromHistory}
          />
        )}

        {/* Loading State */}
        {isLoading && <SearchLoadingView />}
      </Section>
    </Layout>
  );
} 