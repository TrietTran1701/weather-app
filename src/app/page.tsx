import { HomePage, getHomeWeatherData } from '@/views/home';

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


