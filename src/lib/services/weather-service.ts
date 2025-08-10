import { fetchCurrentWeather, fetchForecast } from '@/lib/api/weather';
import { searchLocation } from '@/lib/api/geocoding';
import { WeatherData, ForecastData, Location } from '@/types/weather';
import { SearchResult } from '@/types/search';
import { APP_CONSTANTS } from '@/lib/utils/constants';

export interface WeatherServiceConfig {
  units: 'standard' | 'metric' | 'imperial';
  lang: string;
  apiKey: string;
}

export class WeatherService {
  private config: WeatherServiceConfig;

  constructor(config: WeatherServiceConfig) {
    this.config = config;
  }

  /**
   * Get current weather for a location by coordinates
   */
  async getCurrentWeather(lat: number, lon: number, units?: 'standard' | 'metric' | 'imperial'): Promise<WeatherData> {
    const unitsToUse = units || this.config.units;
    
    const response = await fetchCurrentWeather(
      lat, 
      lon, 
      unitsToUse, 
      this.config.lang
    );

    if (response.error || !response.data) {
      throw new Error(response.error || 'Failed to fetch current weather');
    }

    return response.data;
  }

  /**
   * Get 5-day forecast for a location by coordinates
   */
  async getForecast(lat: number, lon: number, units?: 'standard' | 'metric' | 'imperial'): Promise<ForecastData> {
    const unitsToUse = units || this.config.units;
    
    const response = await fetchForecast(
      lat, 
      lon, 
      unitsToUse, 
      this.config.lang
    );

    if (response.error || !response.data) {
      throw new Error(response.error || 'Failed to fetch forecast');
    }

    return response.data;
  }

  /**
   * Get both current weather and forecast for a location
   */
  async getWeatherData(lat: number, lon: number, units?: 'standard' | 'metric' | 'imperial'): Promise<{
    current: WeatherData;
    forecast: ForecastData;
  }> {
    const unitsToUse = units || this.config.units;
    
    const [currentResponse, forecastResponse] = await Promise.all([
      this.getCurrentWeather(lat, lon, unitsToUse),
      this.getForecast(lat, lon, unitsToUse),
    ]);

    return {
      current: currentResponse,
      forecast: forecastResponse,
    };
  }

  /**
   * Search for locations by name
   */
  async searchLocations(query: string, limit: number = 5): Promise<SearchResult[]> {
    const response = await searchLocation(query);

    if (response.error || !response.data) {
      throw new Error(response.error || 'Failed to search locations');
    }

    return response.data.slice(0, limit);
  }

  /**
   * Get weather data for a location by name
   */
  async getWeatherByLocationName(locationName: string): Promise<{
    location: Location;
    current: WeatherData;
    forecast: ForecastData;
  }> {
    // First, search for the location
    const searchResults = await this.searchLocations(locationName, 1);
    
    if (searchResults.length === 0) {
      throw new Error('Location not found');
    }

    const location = searchResults[0];
    
    // Then get weather data for the found location
    const weatherData = await this.getWeatherData(location.lat, location.lon);

    return {
      location: {
        name: location.name,
        lat: location.lat,
        lon: location.lon,
        country: location.country,
        state: location.state,
      },
      current: weatherData.current,
      forecast: weatherData.forecast,
    };
  }

  /**
   * Validate weather data structure
   */
  validateWeatherData(data: WeatherData): boolean {
    return !!(
      data.coord &&
      data.weather &&
      data.weather.length > 0 &&
      data.main &&
      data.main.temp !== undefined &&
      data.name
    );
  }

  /**
   * Get weather condition description
   */
  getWeatherDescription(weatherId: number): string {
    // Weather condition codes from OpenWeather API
    const weatherConditions: Record<number, string> = {
      200: 'Thunderstorm with light rain',
      201: 'Thunderstorm with rain',
      202: 'Thunderstorm with heavy rain',
      210: 'Light thunderstorm',
      211: 'Thunderstorm',
      212: 'Heavy thunderstorm',
      221: 'Ragged thunderstorm',
      230: 'Thunderstorm with light drizzle',
      231: 'Thunderstorm with drizzle',
      232: 'Thunderstorm with heavy drizzle',
      300: 'Light intensity drizzle',
      301: 'Drizzle',
      302: 'Heavy intensity drizzle',
      310: 'Light intensity drizzle rain',
      311: 'Drizzle rain',
      312: 'Heavy intensity drizzle rain',
      313: 'Shower rain and drizzle',
      314: 'Heavy shower rain and drizzle',
      321: 'Shower drizzle',
      500: 'Light rain',
      501: 'Moderate rain',
      502: 'Heavy intensity rain',
      503: 'Very heavy rain',
      504: 'Extreme rain',
      511: 'Freezing rain',
      520: 'Light intensity shower rain',
      521: 'Shower rain',
      522: 'Heavy intensity shower rain',
      531: 'Ragged shower rain',
      600: 'Light snow',
      601: 'Snow',
      602: 'Heavy snow',
      611: 'Sleet',
      612: 'Light shower sleet',
      613: 'Shower sleet',
      615: 'Light rain and snow',
      616: 'Rain and snow',
      620: 'Light shower snow',
      621: 'Shower snow',
      622: 'Heavy shower snow',
      701: 'Mist',
      711: 'Smoke',
      721: 'Haze',
      731: 'Sand/dust whirls',
      741: 'Fog',
      751: 'Sand',
      761: 'Dust',
      762: 'Volcanic ash',
      771: 'Squalls',
      781: 'Tornado',
      800: 'Clear sky',
      801: 'Few clouds',
      802: 'Scattered clouds',
      803: 'Broken clouds',
      804: 'Overcast clouds',
    };

    return weatherConditions[weatherId] || 'Unknown weather condition';
  }

  /**
   * Get temperature unit symbol
   */
  getTemperatureUnit(): string {
    switch (this.config.units) {
      case 'metric':
        return '°C';
      case 'imperial':
        return '°F';
      default:
        return 'K';
    }
  }

  /**
   * Get wind speed unit
   */
  getWindSpeedUnit(): string {
    switch (this.config.units) {
      case 'metric':
        return 'm/s';
      case 'imperial':
        return 'mph';
      default:
        return 'm/s';
    }
  }
}

// Create a default weather service instance
export const weatherService = new WeatherService({
  units: 'metric',
  lang: 'en',
  apiKey: process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY || '',
}); 