import { WeatherData, ForecastData } from '@/types/weather';
import { WeatherApiResponse, ForecastApiResponse } from './types';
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

export const fetchCurrentWeather = async (
  lat: number,
  lon: number,
  units: 'standard' | 'metric' | 'imperial' = 'metric',
  lang: string = 'en'
): Promise<WeatherApiResponse> => {
  try {
    // Use appropriate environment configuration based on runtime environment
    const envConfig = typeof window !== 'undefined' ? getClientEnv() : env;
    const url = `${API_CONFIG.WEATHER.BASE_URL}${API_CONFIG.WEATHER.ENDPOINTS.CURRENT}?lat=${lat}&lon=${lon}&units=${units}&lang=${lang}&appid=${envConfig.NEXT_PUBLIC_OPENWEATHER_API_KEY}`;
    
    const response = await fetch(url);
    const data = await handleApiResponse<WeatherData>(response);
    
    return {
      data,
      error: null,
      status: response.status,
    };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch weather data',
      status: 500,
    };
  }
};

export const fetchForecast = async (
  lat: number,
  lon: number,
  units: 'standard' | 'metric' | 'imperial' = 'metric',
  lang: string = 'en'
): Promise<ForecastApiResponse> => {
  try {
    // Use appropriate environment configuration based on runtime environment
    const envConfig = typeof window !== 'undefined' ? getClientEnv() : env;
    const url = `${API_CONFIG.WEATHER.BASE_URL}${API_CONFIG.WEATHER.ENDPOINTS.FORECAST}?lat=${lat}&lon=${lon}&units=${units}&lang=${lang}&appid=${envConfig.NEXT_PUBLIC_OPENWEATHER_API_KEY}`;
    
    const response = await fetch(url);
    const data = await handleApiResponse<ForecastData>(response);
    
    return {
      data,
      error: null,
      status: response.status,
    };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Failed to fetch forecast data',
      status: 500,
    };
  }
}; 