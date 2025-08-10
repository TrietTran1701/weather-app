import { http, HttpResponse } from 'msw';
import { mockWeatherData, mockForecastData } from './weather-data';

export const handlers = [
  // Mock weather API
  http.get('https://api.openweathermap.org/data/2.5/weather', () => {
    return HttpResponse.json(mockWeatherData);
  }),

  // Mock forecast API
  http.get('https://api.openweathermap.org/data/2.5/forecast', () => {
    return HttpResponse.json(mockForecastData);
  }),

  // Mock geocoding API
  http.get('https://api.openweathermap.org/geo/1.0/direct', () => {
    return HttpResponse.json([
      {
        name: 'Singapore',
        lat: 1.3521,
        lon: 103.8198,
        country: 'SG',
        state: 'Singapore',
      },
    ]);
  }),
];

export const server = { handlers }; 