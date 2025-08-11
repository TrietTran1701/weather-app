import type { Metadata } from 'next';
import { HomePage, getHomeWeatherData } from '@/views/home';
import { generateMetadata as createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Current Weather & 5-Day Forecast",
  description: "Get real-time weather conditions and accurate 5-day weather forecasts for your location. View temperature, humidity, wind speed, and weather alerts.",
  url: "/",
  keywords: [
    "current weather",
    "weather forecast",
    "5 day forecast",
    "weather today",
    "local weather",
    "weather conditions",
    "temperature",
    "humidity",
    "wind speed",
  ],
});

export default async function Page() {
  // Server-side data fetching
  const { current: currentWeather, forecast, error } = await getHomeWeatherData();

  return (
    <HomePage 
      currentWeather={currentWeather}
      forecast={forecast}
      error={error}
    />
  );
}


