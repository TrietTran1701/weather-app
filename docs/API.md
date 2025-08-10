# API Documentation

## Overview

The Weather App integrates with OpenWeather API to provide weather data and geocoding services.

## Environment Variables

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
NEXT_PUBLIC_OPENWEATHER_BASE_URL=https://api.openweathermap.org/data/2.5
NEXT_PUBLIC_GEOCODING_BASE_URL=https://api.openweathermap.org/geo/1.0
```

## API Endpoints

### Weather API

#### Get Current Weather
- **URL**: `/weather`
- **Method**: `GET`
- **Parameters**:
  - `lat`: Latitude (required)
  - `lon`: Longitude (required)
  - `appid`: API key (required)

#### Get 5-Day Forecast
- **URL**: `/forecast`
- **Method**: `GET`
- **Parameters**:
  - `lat`: Latitude (required)
  - `lon`: Longitude (required)
  - `appid`: API key (required)

### Geocoding API

#### Direct Geocoding
- **URL**: `/direct`
- **Method**: `GET`
- **Parameters**:
  - `q`: Query string (required)
  - `limit`: Number of results (optional, default: 5)
  - `appid`: API key (required)

#### Reverse Geocoding
- **URL**: `/reverse`
- **Method**: `GET`
- **Parameters**:
  - `lat`: Latitude (required)
  - `lon`: Longitude (required)
  - `limit`: Number of results (optional, default: 1)
  - `appid`: API key (required)

## Response Types

### Weather Data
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
  dt: number;
  sys: { country: string; sunrise: number; sunset: number };
  name: string;
}
```

### Forecast Data
```typescript
interface ForecastData {
  list: Array<{
    dt: number;
    main: { temp: number; temp_min: number; temp_max: number; humidity: number };
    weather: Array<{ id: number; main: string; description: string; icon: string }>;
    wind: { speed: number; deg: number };
    dt_txt: string;
  }>;
  city: { name: string; country: string; coord: { lat: number; lon: number } };
}
```

### Location Data
```typescript
interface Location {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}
```

## Error Handling

The API layer includes comprehensive error handling:

- Network errors
- API rate limiting
- Invalid API keys
- Location not found
- Server errors

## Rate Limits

OpenWeather API has the following rate limits:
- Free tier: 60 calls/minute
- Paid tiers: Higher limits available

## Weather Icons

Weather icons are served from OpenWeather's CDN:
```
https://openweathermap.org/img/wn/{icon_code}@2x.png
```

Common icon codes:
- `01d` - Clear sky (day)
- `01n` - Clear sky (night)
- `02d` - Few clouds (day)
- `02n` - Few clouds (night)
- `03d` - Scattered clouds
- `04d` - Broken clouds
- `09d` - Shower rain
- `10d` - Rain
- `11d` - Thunderstorm
- `13d` - Snow
- `50d` - Mist 