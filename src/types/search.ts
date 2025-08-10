export interface SearchHistoryItem {
  id: string;
  query: string;
  location: {
    name: string;
    country: string;
    lat: number;
    lon: number;
  };
  timestamp: number;
}

export interface SearchFormData {
  query: string;
}

export interface SearchResult {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

export interface SearchError {
  message: string;
  code?: string;
} 