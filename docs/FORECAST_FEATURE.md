# 5-Day Forecast Feature Documentation

## Overview

The 5-day forecast feature is implemented following the [OpenWeather 5-Day Forecast API](https://openweathermap.org/forecast5) specification. This feature provides detailed weather forecasts for any location on Earth with 3-hour intervals over a 5-day period.

## API Integration

### OpenWeather API Endpoint
```
GET https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}&units={units}&lang={lang}
```

### Parameters Supported
- **lat** (required): Latitude coordinate
- **lon** (required): Longitude coordinate  
- **appid** (required): OpenWeather API key
- **units** (optional): Units of measurement (standard, metric, imperial)
- **lang** (optional): Language for weather descriptions
- **mode** (optional): Response format (JSON/XML)
- **cnt** (optional): Number of timestamps to return

### Response Structure
The API returns 40 data points (5 days × 8 intervals per day) with detailed weather information for each 3-hour period.

## Implementation Details

### Server-Side Rendering (SSR)
The forecast data is fetched server-side for optimal performance and SEO:

```tsx
// Server-side data fetching in src/app/page.tsx
async function getWeatherData() {
  try {
    const { current, forecast } = await weatherService.getWeatherData(
      DEFAULT_LOCATION.lat,
      DEFAULT_LOCATION.lon,
      'metric' // Explicitly use metric units for Celsius
    );
    return { current, forecast, error: null };
  } catch (error) {
    return { 
      current: null, 
      forecast: null, 
      error: error instanceof Error ? error.message : 'Failed to fetch weather data' 
    };
  }
}
```

### Enhanced ForecastCard Component

The new `ForecastCard` component (`src/components/weather/forecast-card.tsx`) provides:

#### Features
1. **Daily Grouping**: Forecasts are grouped by day for better organization
2. **3-Hour Intervals**: Each interval shows detailed weather information
3. **Daily Statistics**: Min/max temperatures and precipitation probability
4. **Comprehensive Data**: Temperature, feels like, humidity, wind, clouds, precipitation
5. **Visual Indicators**: Weather icons, wind direction arrows, emoji indicators

#### Data Display
- **Time**: 3-hour intervals (00:00, 03:00, 06:00, etc.)
- **Temperature**: Current, feels like, min/max for each day
- **Weather Conditions**: Description and icons from OpenWeather
- **Wind**: Speed, direction with visual arrows
- **Humidity**: Percentage with water drop emoji
- **Precipitation**: Probability percentage with umbrella emoji
- **Cloud Coverage**: Percentage with cloud emoji

### Data Types

#### ForecastData Interface
```typescript
export interface ForecastData {
  cod: string;
  message: number;
  cnt: number; // Number of timestamps (40 for 5 days)
  list: Array<{
    dt: number; // Timestamp
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
      pressure: number;
      sea_level: number;
      grnd_level: number;
      humidity: number;
      temp_kf: number; // Temperature adjustment
    };
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
    clouds: { all: number };
    wind: {
      speed: number;
      deg: number;
      gust: number;
    };
    visibility: number;
    pop: number; // Probability of precipitation
    sys: { pod: string }; // Part of day (d/n)
    dt_txt: string; // Formatted date/time
  }>;
  city: {
    id: number;
    name: string;
    coord: { lat: number; lon: number };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}
```

## Weather Condition Codes

The API uses standardized weather condition codes that are mapped to descriptions and icons:

### Common Weather Conditions
- **200-299**: Thunderstorm
- **300-399**: Drizzle  
- **500-599**: Rain
- **600-699**: Snow
- **700-799**: Atmosphere (fog, mist, etc.)
- **800**: Clear
- **801-899**: Clouds

### Icon Mapping
- Icons are fetched from OpenWeather CDN
- Format: `https://openweathermap.org/img/wn/{icon}@2x.png`
- Icons include day/night variants (d/n suffix)

## Units Support

### Temperature Units
- **Standard**: Kelvin (default)
- **Metric**: Celsius
- **Imperial**: Fahrenheit

### Wind Speed Units
- **Standard**: m/s
- **Metric**: m/s  
- **Imperial**: mph

### Pressure Units
- **All units**: hPa (hectopascals)

## Language Support

The API supports multiple languages for weather descriptions:

### Supported Languages
- English (en) - Default
- Chinese Simplified (zh_cn)
- Chinese Traditional (zh_tw)
- Spanish (sp, es)
- French (fr)
- German (de)
- Japanese (ja)
- Korean (kr)
- And many more...

### Usage
```typescript
// In API calls
const response = await fetchForecast(lat, lon, 'metric', 'en');
```

## Error Handling

### API Error Responses
- **401**: Invalid API key
- **404**: Location not found
- **429**: Rate limit exceeded
- **500**: Server error

### Implementation
```typescript
const handleApiResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};
```

## Performance Optimizations

### Server-Side Rendering Benefits
1. **SEO Friendly**: Search engines see complete forecast data
2. **Fast Initial Load**: No loading spinners on first visit
3. **Better UX**: Immediate content display
4. **Reduced Client-Side Processing**: Data pre-processed on server

### Caching Strategy
- Weather data cached in Zustand store
- Auto-refresh every 30 minutes
- Error retry mechanism

## Usage Examples

### Basic Implementation
```tsx
import { ForecastCard } from '@/components/weather';

function WeatherPage() {
  return (
    <ForecastCard 
      forecast={forecastData} 
      unit="C" 
    />
  );
}
```

### With Custom Styling
```tsx
<ForecastCard 
  forecast={forecastData} 
  unit="F"
  className="my-custom-class" 
/>
```

## Testing

### Unit Tests
```typescript
// Test forecast data processing
describe('ForecastCard', () => {
  it('should group forecasts by day', () => {
    // Test implementation
  });
  
  it('should calculate daily statistics correctly', () => {
    // Test implementation
  });
});
```

### Integration Tests
```typescript
// Test API integration
describe('Forecast API', () => {
  it('should fetch 5-day forecast data', async () => {
    // Test implementation
  });
});
```

## File Structure

```
src/
├── components/weather/
│   ├── forecast-card.tsx          # Enhanced forecast component
│   ├── weather-icon.tsx           # Weather icon display
│   ├── wind-direction.tsx         # Wind direction component
│   └── index.ts                   # Component exports
├── lib/api/
│   └── weather.ts                 # API functions
├── lib/services/
│   └── weather-service.ts         # Weather service class
├── types/
│   └── weather.ts                 # TypeScript interfaces
└── app/
    └── page.tsx                   # Main page with SSR
```

## Best Practices

### Code Organization
1. **Separation of Concerns**: API logic, UI components, and data processing are separated
2. **Type Safety**: Full TypeScript support with proper interfaces
3. **Reusability**: Components are modular and reusable
4. **Error Boundaries**: Proper error handling at all levels

### Performance
1. **Server-Side Rendering**: Data fetched on server for better performance
2. **Lazy Loading**: Images loaded with lazy attribute
3. **Efficient Re-renders**: Optimized component structure
4. **Memory Management**: Proper cleanup and state management

### Accessibility
1. **Semantic HTML**: Proper heading structure and landmarks
2. **Alt Text**: Weather icons include descriptive alt text
3. **Keyboard Navigation**: Full keyboard accessibility
4. **Screen Reader Support**: Proper ARIA labels and descriptions

## Future Enhancements

### Planned Features
1. **Interactive Charts**: Temperature and precipitation charts
2. **Weather Maps**: Visual weather map integration
3. **Alerts**: Severe weather alerts and notifications
4. **Historical Data**: Past weather data comparison
5. **Multiple Locations**: Compare forecasts across cities

### API Enhancements
1. **Bulk Download**: Support for bulk weather data
2. **WebSocket**: Real-time weather updates
3. **Advanced Parameters**: More granular control over API calls
4. **Rate Limiting**: Better rate limit handling

## Troubleshooting

### Common Issues
1. **API Key Issues**: Ensure valid OpenWeather API key
2. **CORS Errors**: Server-side rendering avoids CORS issues
3. **Data Format**: Verify API response structure matches interfaces
4. **Timezone Issues**: Handle different timezone offsets correctly

### Debug Tips
1. Check browser network tab for API calls
2. Verify environment variables are set correctly
3. Test API endpoints directly with curl
4. Check server logs for SSR errors

## References

- [OpenWeather 5-Day Forecast API](https://openweathermap.org/forecast5)
- [Weather Condition Codes](https://openweathermap.org/weather-conditions)
- [API Documentation](https://openweathermap.org/api)
- [Units of Measurement](https://openweathermap.org/api#data)
- [Multilingual Support](https://openweathermap.org/api#multi) 