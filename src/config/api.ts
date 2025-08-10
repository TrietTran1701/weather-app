import { env } from './env';

export const API_CONFIG = {
  WEATHER: {
    BASE_URL: env.NEXT_PUBLIC_OPENWEATHER_BASE_URL,
    ENDPOINTS: {
      CURRENT: '/weather',
      FORECAST: '/forecast',
    },
  },
  GEOCODING: {
    BASE_URL: env.NEXT_PUBLIC_GEOCODING_BASE_URL,
    ENDPOINTS: {
      DIRECT: '/direct',
      REVERSE: '/reverse',
    },
  },
  ICONS: {
    BASE_URL: 'https://openweathermap.org/img/wn',
    SUFFIX: '@2x.png',
  },
} as const;

export const DEFAULT_LOCATION = {
  city: 'Singapore',
  country: 'SG',
  lat: 1.3521,
  lon: 103.8198,
} as const; 