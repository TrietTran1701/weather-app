# Current Weather Feature Documentation

## Overview

The current weather feature is implemented following the [OpenWeather Current Weather API](https://openweathermap.org/current) specification. This feature provides real-time weather data for any location on Earth with comprehensive weather information.

## API Integration

### OpenWeather API Endpoint
```
GET https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}&units={units}&lang={lang}
```

### Parameters
- **lat** (required): Latitude of the location
- **lon** (required): Longitude of the location  
- **appid** (required): Your OpenWeather API key
- **units** (optional): Units of measurement (standard, metric, imperial)
- **lang** (optional): Language for weather descriptions

### Response Structure
The API returns comprehensive weather data including:
- **Coordinates**: Latitude and longitude
- **Weather**: Array of weather conditions with ID, main type, description, and icon
- **Main**: Temperature, feels like, pressure, humidity, min/max temperature
- **Wind**: Speed and direction
- **Visibility**: Visibility in meters
- **Clouds**: Cloud coverage percentage
- **System**: Country, sunrise, sunset times
- **Location**: City name and ID

## Components

### CurrentWeatherCard
Main component for displaying current weather information.

```tsx
import { CurrentWeatherCard } from '@/components/weather';

<CurrentWeatherCard 
  weather={weatherData} 
  unit="C" 
  className="mb-8"
/>
```

**Features:**
- Displays current temperature with weather icon
- Shows weather description
- Displays detailed weather metrics (humidity, wind, visibility, pressure)
- Responsive design with grid layout
- Temperature range display (min/max)

### WeatherIcon
Component for displaying OpenWeather icons.

```tsx
import { WeatherIcon } from '@/components/weather';

<WeatherIcon 
  icon="01d" 
  size={64} 
  alt="Clear sky"
/>
```

**Features:**
- Uses OpenWeather icon CDN
- Configurable size
- Lazy loading for performance
- Proper alt text for accessibility

### WindDirection
Component for displaying wind information with visual indicators.

```tsx
import { WindDirection } from '@/components/weather';

<WindDirection 
  degrees={180} 
  speed={5.2} 
  showArrow={true} 
  showText={true}
/>
```

**Features:**
- Rotating arrow indicator
- Wind direction text (N, NE, E, etc.)
- Wind speed display
- Configurable display options

### WeatherLoadingSpinner
Loading state component for weather data.

```tsx
import { WeatherLoadingSpinner } from '@/components/weather';

<WeatherLoadingSpinner 
  size="lg" 
  message="Loading weather data..."
/>
```

### WeatherErrorMessage
Error state component with retry functionality.

```tsx
import { WeatherErrorMessage } from '@/components/weather';

<WeatherErrorMessage 
  message="Failed to load weather data" 
  onRetry={handleRetry}
/>
```

## Services

### WeatherService
Comprehensive service class for weather operations.

```tsx
import { weatherService } from '@/lib/services/weather-service';

// Get current weather
const weather = await weatherService.getCurrentWeather(lat, lon);

// Get weather by location name
const data = await weatherService.getWeatherByLocationName('London');

// Search locations
const locations = await weatherService.searchLocations('Paris');
```

**Methods:**
- `getCurrentWeather(lat, lon)`: Get current weather by coordinates
- `getForecast(lat, lon)`: Get 5-day forecast by coordinates
- `getWeatherData(lat, lon)`: Get both current and forecast data
- `searchLocations(query)`: Search for locations by name
- `getWeatherByLocationName(name)`: Get weather data by location name
- `validateWeatherData(data)`: Validate weather data structure
- `getWeatherDescription(id)`: Get human-readable weather description

## Hooks

### useWeather
Custom hook for managing weather state and operations.

```tsx
import { useWeather } from '@/lib/hooks/use-weather';

const { 
  currentWeather, 
  forecast, 
  isLoading, 
  error, 
  fetchWeatherData,
  refreshWeather 
} = useWeather();
```

**Features:**
- Automatic initial data loading
- Auto-refresh every 5 minutes
- Error handling
- Loading states
- Unit conversion (Celsius/Fahrenheit)

## Data Types

### WeatherData
```typescript
interface WeatherData {
  coord: { lon: number; lat: number };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: { speed: number; deg: number };
  visibility: number;
  clouds: { all: number };
  dt: number;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  name: string;
}
```

## Weather Condition Codes

The implementation includes comprehensive weather condition codes from OpenWeather API:

- **200-299**: Thunderstorm conditions
- **300-399**: Drizzle conditions  
- **500-599**: Rain conditions
- **600-699**: Snow conditions
- **700-799**: Atmosphere conditions (fog, mist, etc.)
- **800**: Clear sky
- **801-899**: Cloud conditions

## Units Support

The feature supports three unit systems:

- **Standard**: Kelvin temperatures, m/s wind speed
- **Metric**: Celsius temperatures, m/s wind speed
- **Imperial**: Fahrenheit temperatures, mph wind speed

## Language Support

Weather descriptions are available in multiple languages:
- English (en)
- French (fr)
- German (de)
- Spanish (es)
- And many more...

## Error Handling

Comprehensive error handling for:
- Network errors
- API rate limiting
- Invalid API keys
- Location not found
- Server errors

## Performance Optimizations

- **Lazy loading**: Weather icons load on demand
- **Caching**: Weather data cached in Zustand store
- **Debouncing**: Search requests debounced to prevent API spam
- **Auto-refresh**: Smart refresh intervals
- **Error boundaries**: Graceful error handling

## Usage Examples

### Basic Current Weather Display
```tsx
import { CurrentWeatherCard } from '@/components/weather';
import { useWeather } from '@/lib/hooks/use-weather';

export default function WeatherPage() {
  const { currentWeather, isLoading, error } = useWeather();

  if (isLoading) return <WeatherLoadingSpinner />;
  if (error) return <WeatherErrorMessage message={error} />;
  if (!currentWeather) return <div>No weather data</div>;

  return (
    <CurrentWeatherCard 
      weather={currentWeather} 
      unit="C" 
    />
  );
}
```

### Custom Weather Service Usage
```tsx
import { weatherService } from '@/lib/services/weather-service';

async function getWeatherForLocation(lat: number, lon: number) {
  try {
    const weather = await weatherService.getCurrentWeather(lat, lon);
    console.log(`Temperature: ${weather.main.temp}°C`);
    console.log(`Weather: ${weather.weather[0].description}`);
  } catch (error) {
    console.error('Failed to fetch weather:', error);
  }
}
```

## File Structure

```
src/
├── components/weather/
│   ├── current-weather-card.tsx    # Main weather display
│   ├── weather-icon.tsx            # Weather icon component
│   ├── wind-direction.tsx          # Wind display component
│   ├── loading-spinner.tsx         # Loading state
│   ├── error-message.tsx           # Error state
│   └── index.ts                    # Component exports
├── lib/
│   ├── api/weather.ts              # API functions
│   ├── services/weather-service.ts # Weather service class
│   ├── hooks/use-weather.ts        # Weather hook
│   └── utils/
│       ├── format-temperature.ts   # Temperature formatting
│       └── wind-direction.ts       # Wind utilities
└── types/weather.ts                # TypeScript types
```

## Testing

The current weather feature includes comprehensive testing:

- **Unit tests**: Component testing with Vitest
- **API mocking**: MSW for API response mocking
- **Mock data**: Realistic weather data for testing
- **Error scenarios**: Error handling tests

## Best Practices

1. **Always handle loading states**: Show loading spinners during API calls
2. **Implement error boundaries**: Graceful error handling with retry options
3. **Use proper TypeScript types**: Full type safety for weather data
4. **Optimize for performance**: Lazy loading and caching strategies
5. **Follow accessibility guidelines**: Proper alt text and ARIA labels
6. **Responsive design**: Mobile-first approach
7. **Internationalization**: Support for multiple languages
8. **Unit conversion**: Proper handling of different unit systems 