import { create } from 'zustand';
import { WeatherData, ForecastData, Location } from '@/types/weather';
import { DEFAULT_LOCATION } from '@/config/api';

interface WeatherState {
  currentWeather: WeatherData | null;
  forecast: ForecastData | null;
  currentLocation: Location;
  isLoading: boolean;
  error: string | null;
  unit: 'C' | 'F';
  
  // Actions
  setCurrentWeather: (weather: WeatherData) => void;
  setForecast: (forecast: ForecastData) => void;
  setCurrentLocation: (location: Location) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setUnit: (unit: 'C' | 'F') => void;
  reset: () => void;
}

const initialState = {
  currentWeather: null,
  forecast: null,
  currentLocation: {
    name: DEFAULT_LOCATION.city,
    lat: DEFAULT_LOCATION.lat,
    lon: DEFAULT_LOCATION.lon,
    country: DEFAULT_LOCATION.country,
  },
  isLoading: false,
  error: null,
  unit: 'C' as const,
};

export const useWeatherStore = create<WeatherState>((set) => ({
  ...initialState,
  
  setCurrentWeather: (weather) => set({ currentWeather: weather, error: null }),
  setForecast: (forecast) => set({ forecast, error: null }),
  setCurrentLocation: (location) => set({ currentLocation: location }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error, isLoading: false }),
  setUnit: (unit) => set({ unit }),
  reset: () => set(initialState),
})); 