import { SearchResult } from '@/types/search';
import { GeocodingApiResponse } from './types';
import { API_CONFIG } from '@/config/api';
import { env } from '@/config/env';
import { getClientEnv } from '@/config/client-env';

const handleApiResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    
    // Provide specific error messages for common issues
    if (response.status === 401) {
      throw new Error('Invalid API key. Please see https://openweathermap.org/faq#error401 for more info.');
    }
    
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const searchLocation = async (query: string): Promise<GeocodingApiResponse> => {
  try {
    // Use appropriate environment configuration based on runtime environment
    const envConfig = typeof window !== 'undefined' ? getClientEnv() : env;
    
    const url = `${API_CONFIG.GEOCODING.BASE_URL}${API_CONFIG.GEOCODING.ENDPOINTS.DIRECT}?q=${encodeURIComponent(query)}&limit=5&appid=${envConfig.NEXT_PUBLIC_OPENWEATHER_API_KEY}`;
    
    const response = await fetch(url);
    const data = await handleApiResponse<SearchResult[]>(response);
    
    return {
      data,
      error: null,
      status: response.status,
    };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to search location',
      status: 500,
    };
  }
};

export const reverseGeocode = async (
  lat: number,
  lon: number
): Promise<GeocodingApiResponse> => {
  try {
    // Use appropriate environment configuration based on runtime environment
    const envConfig = typeof window !== 'undefined' ? getClientEnv() : env;
    const url = `${API_CONFIG.GEOCODING.BASE_URL}${API_CONFIG.GEOCODING.ENDPOINTS.REVERSE}?lat=${lat}&lon=${lon}&limit=1&appid=${envConfig.NEXT_PUBLIC_OPENWEATHER_API_KEY}`;
    
    const response = await fetch(url);
    const data = await handleApiResponse<SearchResult[]>(response);
    
    return {
      data,
      error: null,
      status: response.status,
    };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to reverse geocode',
      status: 500,
    };
  }
}; 