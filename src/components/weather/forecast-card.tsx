import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ForecastData } from '@/types/weather';
import { formatDate } from '@/lib/utils/format-date';
import { formatTemperature } from '@/lib/utils/format-temperature';
import { getWindDirectionArrow } from '@/lib/utils/wind-direction';
import { WeatherIcon } from './weather-icon';
import { WindDirection } from './wind-direction';

interface ForecastCardProps {
  forecast: ForecastData;
  unit: 'C' | 'F';
  className?: string;
}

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

export function ForecastCard({ forecast, unit, className }: ForecastCardProps) {
  // Group forecast by day for better organization
  const dailyForecasts = forecast.list.reduce((acc: Record<string, ForecastItem[]>, item: ForecastItem) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {} as Record<string, ForecastItem[]>);

  // Calculate daily min/max temperatures
  const getDailyStats = (items: ForecastItem[]) => {
    const temps = items.map(item => item.main.temp);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
    const avgTemp = temps.reduce((sum, temp) => sum + temp, 0) / temps.length;
    
    const totalPop = items.reduce((sum, item) => sum + item.pop, 0) / items.length;
    
    return { minTemp, maxTemp, avgTemp, precipitationProbability: totalPop };
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>5-Day Forecast</span>
          <span className="text-sm font-normal text-muted-foreground">
            (3-hour intervals)
          </span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Location: {forecast.city.name}, {forecast.city.country}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {Object.entries(dailyForecasts).map(([date, items]: [string, ForecastItem[]]) => {
            const stats = getDailyStats(items);
            const dayName = formatDate(new Date(date).getTime() / 1000, 'EEEE');
            const dayDate = formatDate(new Date(date).getTime() / 1000, 'MMM dd');
            
            return (
              <div key={date} className="border rounded-lg p-4">
                {/* Daily Header with Stats */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{dayName}</h3>
                    <p className="text-sm text-muted-foreground">{dayDate}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">
                      {formatTemperature(stats.minTemp, unit, false)} - {formatTemperature(stats.maxTemp, unit, false)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Avg: {formatTemperature(stats.avgTemp, unit, false)}
                    </div>
                    {stats.precipitationProbability > 0 && (
                      <div className="text-xs text-blue-600">
                        {Math.round(stats.precipitationProbability * 100)}% rain
                      </div>
                    )}
                  </div>
                </div>

                {/* 3-Hour Intervals Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
                  {items.map((item: ForecastItem) => (
                    <div key={item.dt} className="text-center p-2 border rounded-lg bg-muted/30">
                      {/* Time */}
                      <div className="text-xs font-medium text-muted-foreground mb-1">
                        {formatDate(item.dt, 'HH:mm')}
                      </div>
                      
                      {/* Weather Icon */}
                      <WeatherIcon
                        icon={item.weather[0].icon}
                        size={32}
                        alt={item.weather[0].description}
                        className="mx-auto mb-1"
                      />
                      
                      {/* Temperature */}
                      <div className="text-sm font-semibold">
                        {formatTemperature(item.main.temp, unit, false)}
                      </div>
                      
                      {/* Feels Like */}
                      <div className="text-xs text-muted-foreground">
                        Feels {formatTemperature(item.main.feels_like, unit, false)}
                      </div>
                      
                      {/* Weather Description */}
                      <div className="text-xs text-muted-foreground capitalize mt-1">
                        {item.weather[0].description}
                      </div>
                      
                      {/* Wind */}
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <WindDirection 
                          degrees={item.wind.deg} 
                          speed={item.wind.speed}
                          showArrow={true}
                          showText={false}
                          className="text-xs"
                        />
                        <span className="text-xs text-muted-foreground">
                          {Math.round(item.wind.speed)} {unit === 'C' ? 'm/s' : 'mph'}
                        </span>
                      </div>
                      
                      {/* Humidity */}
                      <div className="text-xs text-muted-foreground mt-1">
                        💧 {item.main.humidity}%
                      </div>
                      
                      {/* Precipitation Probability */}
                      {item.pop > 0 && (
                        <div className="text-xs text-blue-600 mt-1">
                          ☔ {Math.round(item.pop * 100)}%
                        </div>
                      )}
                      
                      {/* Cloud Coverage */}
                      <div className="text-xs text-muted-foreground mt-1">
                        ☁️ {item.clouds.all}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Forecast Summary */}
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h4 className="font-medium mb-2">Forecast Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Total Periods:</span>
              <div className="font-medium">{forecast.cnt} (3-hour intervals)</div>
            </div>
            <div>
              <span className="text-muted-foreground">City:</span>
              <div className="font-medium">{forecast.city.name}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Country:</span>
              <div className="font-medium">{forecast.city.country}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Timezone:</span>
              <div className="font-medium">UTC{forecast.city.timezone >= 0 ? '+' : ''}{forecast.city.timezone / 3600}</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 