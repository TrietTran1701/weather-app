export const APP_CONSTANTS = {
  STORAGE_KEYS: {
    SEARCH_HISTORY: 'weather-app-search-history',
    WEATHER_UNIT: 'weather-app-unit',
    LAST_LOCATION: 'weather-app-last-location',
  },
  UNITS: {
    CELSIUS: 'C',
    FAHRENHEIT: 'F',
  },
  SEARCH: {
    MIN_QUERY_LENGTH: 2,
    MAX_HISTORY_ITEMS: 10,
    DEBOUNCE_DELAY: 300,
  },
  WEATHER: {
    UPDATE_INTERVAL: 5 * 60 * 1000, // 5 minutes
    FORECAST_DAYS: 5,
    FORECAST_INTERVALS: 3, // hours
  },
  API: {
    TIMEOUT: 10000, // 10 seconds
    RETRY_ATTEMPTS: 3,
  },
} as const;

export const ERROR_MESSAGES = {
  INVALID_SEARCH: 'Invalid country or city',
  API_ERROR: 'Failed to fetch weather data',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  LOCATION_NOT_FOUND: 'Location not found',
  DEFAULT: 'Something went wrong. Please try again.',
} as const; 