'use client';

import { Suspense } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useWeatherStore } from '@/lib/store/weather-store';
import { formatDate } from '@/lib/utils/format-date';
import { formatTemperature as formatTemp } from '@/lib/utils/format-temperature';
import { getWindDirectionArrow } from '@/lib/utils/wind-direction';
import { API_CONFIG } from '@/config/api';
import { ForecastData } from '@/types/weather';

interface ForecastItem {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    sea_level: number;
    grnd_level: number;
    humidity: number;
    temp_kf: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust: number;
  };
  visibility: number;
  pop: number;
  sys: {
    pod: string;
  };
  dt_txt: string;
}

export default function HomePage() {
  const { currentWeather, forecast, currentLocation, isLoading, error, unit } = useWeatherStore();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardContent className="text-center p-6">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!currentWeather) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardContent className="text-center p-6">
            <p className="text-muted-foreground mb-4">No weather data available</p>
            <Button asChild>
              <a href="/search">Search for a location</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          <h1 className="text-2xl font-bold">
            {currentLocation.name}, {currentLocation.country}
          </h1>
        </div>
        <Button asChild variant="outline" size="sm">
          <a href="/search">
            <Search className="h-4 w-4 mr-2" />
            Search
          </a>
        </Button>
      </div>

      {/* Current Weather */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Current Weather</span>
            <span className="text-sm text-muted-foreground">
              {formatDate(currentWeather.dt, 'EEEE, MMM dd, yyyy')}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4">
              <img
                src={`${API_CONFIG.ICONS.BASE_URL}/${currentWeather.weather[0].icon}${API_CONFIG.ICONS.SUFFIX}`}
                alt={currentWeather.weather[0].description}
                className="w-16 h-16"
              />
              <div>
                <div className="text-3xl font-bold">
                  {formatTemp(currentWeather.main.temp, unit)}
                </div>
                <div className="text-muted-foreground capitalize">
                  {currentWeather.weather[0].description}
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Feels like:</span>
                <span>{formatTemp(currentWeather.main.feels_like, unit)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Humidity:</span>
                <span>{currentWeather.main.humidity}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Wind:</span>
                <span className="flex items-center gap-1">
                  {getWindDirectionArrow(currentWeather.wind.deg)}
                  {currentWeather.wind.speed} m/s
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Visibility:</span>
                <span>{(currentWeather.visibility / 1000).toFixed(1)} km</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forecast */}
      {forecast && (
        <Card>
          <CardHeader>
            <CardTitle>5-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<div>Loading forecast...</div>}>
              <ForecastList forecast={forecast} unit={unit} />
            </Suspense>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function ForecastList({ forecast, unit }: { forecast: ForecastData; unit: 'C' | 'F' }) {
  // Group forecast by day
  const dailyForecasts = forecast.list.reduce((acc: Record<string, ForecastItem[]>, item: ForecastItem) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {} as Record<string, ForecastItem[]>);

  return (
    <div className="space-y-4">
      {Object.entries(dailyForecasts).map(([date, items]: [string, ForecastItem[]]) => (
        <div key={date} className="border rounded-lg p-4">
          <h3 className="font-semibold mb-3">
            {formatDate(new Date(date).getTime() / 1000, 'EEEE, MMM dd')}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {items.map((item: ForecastItem) => (
              <div key={item.dt} className="text-center">
                <div className="text-sm text-muted-foreground">
                  {formatDate(item.dt, 'HH:mm')}
                </div>
                <img
                  src={`${API_CONFIG.ICONS.BASE_URL}/${item.weather[0].icon}${API_CONFIG.ICONS.SUFFIX}`}
                  alt={item.weather[0].description}
                  className="w-8 h-8 mx-auto my-2"
                />
                <div className="text-sm font-medium">
                  {formatTemp(item.main.temp, unit)}
                </div>
                <div className="text-xs text-muted-foreground capitalize">
                  {item.weather[0].description}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
