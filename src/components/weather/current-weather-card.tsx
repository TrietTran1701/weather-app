'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WeatherData } from '@/types/weather';
import { formatDate } from '@/lib/utils/format-date';
import { formatTemperature } from '@/lib/utils/format-temperature';
import { getWindDirectionArrow } from '@/lib/utils/wind-direction';
import { API_CONFIG } from '@/config/api';
import { WeatherIcon } from './weather-icon';

interface CurrentWeatherCardProps {
  weather: WeatherData;
  unit: 'C' | 'F';
  className?: string;
}

export function CurrentWeatherCard({ weather, unit, className }: CurrentWeatherCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Current Weather</span>
          <span className="text-sm text-muted-foreground">
            {formatDate(weather.dt, 'EEEE, MMM dd, yyyy')}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weather Icon and Temperature */}
          <div className="flex items-center gap-4">
            <WeatherIcon 
              icon={weather.weather[0].icon}
              size={64}
              alt={weather.weather[0].description}
            />
            <div>
              <div className="text-3xl font-bold">
                {formatTemperature(weather.main.temp, unit, false)}
              </div>
              <div className="text-muted-foreground capitalize">
                {weather.weather[0].description}
              </div>
            </div>
          </div>
          
          {/* Weather Details */}
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Feels like:</span>
              <span className="font-medium">
                {formatTemperature(weather.main.feels_like, unit, false)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Humidity:</span>
              <span className="font-medium">{weather.main.humidity}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Wind:</span>
              <span className="flex items-center gap-1 font-medium">
                {getWindDirectionArrow(weather.wind.deg)}
                {weather.wind.speed} m/s
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Visibility:</span>
              <span className="font-medium">
                {(weather.visibility / 1000).toFixed(1)} km
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pressure:</span>
              <span className="font-medium">{weather.main.pressure} hPa</span>
            </div>
            {weather.main.temp_min && weather.main.temp_max && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Temperature Range:</span>
                <span className="font-medium">
                  {formatTemperature(weather.main.temp_min, unit, false)} - {formatTemperature(weather.main.temp_max, unit, false)}
                </span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 