import { useLocalStorage } from './use-local-storage';
import { SearchHistoryItem } from '@/types/search';
import { APP_CONSTANTS } from '@/lib/utils/constants';

export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useLocalStorage<SearchHistoryItem[]>(
    APP_CONSTANTS.STORAGE_KEYS.SEARCH_HISTORY,
    []
  );

  const addToHistory = (item: SearchHistoryItem) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(h => h.id !== item.id);
      return [item, ...filtered].slice(0, APP_CONSTANTS.SEARCH.MAX_HISTORY_ITEMS);
    });
  };

  const removeFromHistory = (id: string) => {
    setSearchHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setSearchHistory([]);
  };

  const getHistoryByQuery = (query: string) => {
    return searchHistory.filter(item => 
      item.query.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    searchHistory,
    addToHistory,
    removeFromHistory,
    clearHistory,
    getHistoryByQuery,
  };
}; 