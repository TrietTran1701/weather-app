import { Layout, Section } from '@/components/layout';
import { WeatherClientWrapper } from '@/components/weather/weather-client-wrapper';
import { ForecastCard } from '@/components/weather';
import { WeatherData, ForecastData } from '@/types/weather';
import { HomeErrorView } from './home-error-view';
import { HomeNoDataView } from './home-no-data-view';

interface HomePageProps {
  currentWeather: WeatherData | null;
  forecast: ForecastData | null;
  error: string | null;
}

export function HomePage({ currentWeather, forecast, error }: HomePageProps) {
  if (error) {
    return <HomeErrorView error={error} />;
  }

  if (!currentWeather) {
    return <HomeNoDataView />;
  }

  return (
    <Layout>
      <Section spacing="lg">
        {/* Current Weather */}
        <WeatherClientWrapper 
          initialWeather={currentWeather} 
          initialForecast={forecast!} 
          unit="C"
        />

        {/* Enhanced 5-Day Forecast with 3-hour intervals */}
        {forecast && (
          <ForecastCard forecast={forecast} unit="C" />
        )}
      </Section>
    </Layout>
  );
} 