import { WeatherData, ForecastData } from '@/types/weather';
import { SearchResult } from '@/types/search';

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

export type WeatherApiResponse = ApiResponse<WeatherData>;
export type ForecastApiResponse = ApiResponse<ForecastData>;
export type GeocodingApiResponse = ApiResponse<SearchResult[]>;

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
} 