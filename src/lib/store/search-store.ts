import { create } from 'zustand';
import { SearchHistoryItem, SearchResult } from '@/types/search';

interface SearchState {
  searchHistory: SearchHistoryItem[];
  searchResults: SearchResult[];
  currentQuery: string;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  addToHistory: (item: SearchHistoryItem) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
  setSearchResults: (results: SearchResult[]) => void;
  setCurrentQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  searchHistory: [],
  searchResults: [],
  currentQuery: '',
  isLoading: false,
  error: null,
};

export const useSearchStore = create<SearchState>((set, get) => ({
  ...initialState,
  
  addToHistory: (item) => {
    const { searchHistory } = get();
    const newHistory = [item, ...searchHistory.filter(h => h.id !== item.id)].slice(0, 10);
    set({ searchHistory: newHistory });
  },
  
  removeFromHistory: (id) => {
    const { searchHistory } = get();
    set({ searchHistory: searchHistory.filter(item => item.id !== id) });
  },
  
  clearHistory: () => set({ searchHistory: [] }),
  
  setSearchResults: (results) => set({ searchResults: results, error: null }),
  setCurrentQuery: (query) => set({ currentQuery: query }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error, isLoading: false }),
  reset: () => set(initialState),
})); 