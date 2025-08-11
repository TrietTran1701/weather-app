import { Metadata } from 'next';
import { generateMetadata as createMetadata, generateStructuredData } from './seo';
import { WeatherData } from '@/types/weather';
import { Location } from '@/types/weather';

export function generateWeatherMetadata({
  location,
  weather,
  forecast = false,
}: {
  location: Location;
  weather?: WeatherData;
  forecast?: boolean;
}): Metadata {
  const locationName = `${location.name}, ${location.country}`;
  const title = forecast
    ? `5-Day Weather Forecast for ${locationName}`
    : `Current Weather in ${locationName}`;

  let description = `Get ${forecast ? '5-day weather forecast' : 'current weather conditions'} for ${locationName}.`;

  if (weather) {
    const temp = Math.round(weather.main.temp);
    const condition = weather.weather[0].description;
    description += ` Currently ${temp}°C with ${condition}. `;
    
    if (forecast) {
      description += `View detailed hourly and daily forecasts, precipitation chances, and weather alerts.`;
    } else {
      description += `Humidity: ${weather.main.humidity}%, Wind: ${Math.round(weather.wind.speed)} m/s.`;
    }
  }

  const keywords = [
    `weather ${location.name}`,
    `${location.name} weather`,
    `${location.country} weather`,
    `weather forecast ${location.name}`,
    `current weather ${location.name}`,
    `temperature ${location.name}`,
    `${location.name} forecast`,
    'weather conditions',
    'local weather',
  ];

  return createMetadata({
    title,
    description,
    url: `/weather/${encodeURIComponent(location.name.toLowerCase())}`,
    keywords,
  });
}

export function generateWeatherStructuredData({
  location,
  weather,
  forecast = false,
}: {
  location: Location;
  weather?: WeatherData;
  forecast?: boolean;
}) {
  const locationName = `${location.name}, ${location.country}`;

  if (!weather) {
    return generateStructuredData({
      title: `Weather Information for ${locationName}`,
      description: `Get weather information for ${locationName}`,
      type: 'WebPage',
    });
  }

  const baseData = {
    '@context': 'https://schema.org',
    '@type': 'WeatherObservation',
    name: `Weather in ${locationName}`,
    description: `Current weather conditions in ${locationName}`,
    observationDate: new Date().toISOString(),
    observedProperty: [
      {
        '@type': 'QuantitativeValue',
        name: 'Temperature',
        value: weather.main.temp,
        unitCode: 'CEL',
      },
      {
        '@type': 'QuantitativeValue',
        name: 'Humidity',
        value: weather.main.humidity,
        unitCode: 'P1', // Percentage
      },
      {
        '@type': 'QuantitativeValue',
        name: 'Atmospheric Pressure',
        value: weather.main.pressure,
        unitCode: 'HPA',
      },
      {
        '@type': 'QuantitativeValue',
        name: 'Wind Speed',
        value: weather.wind.speed,
        unitCode: 'MTS', // Meters per second
      },
    ],
    observationAbout: {
      '@type': 'Place',
      name: locationName,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: location.lat,
        longitude: location.lon,
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: location.country,
        addressLocality: location.name,
      },
    },
    provider: {
      '@type': 'Organization',
      name: 'Weather App',
      url: 'https://weather-app.vercel.app',
    },
  };

  if (forecast) {
    return {
      '@context': 'https://schema.org',
      '@type': 'WeatherForecast',
      name: `Weather Forecast for ${locationName}`,
      description: `5-day weather forecast for ${locationName}`,
      datePublished: new Date().toISOString(),
      expires: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days
      about: baseData.observationAbout,
      provider: baseData.provider,
    };
  }

  return baseData;
}

export function generateBreadcrumbsForWeather(location: Location) {
  return [
    { name: 'Home', url: '/' },
    { name: 'Weather Search', url: '/search' },
    { name: `${location.name}, ${location.country}`, url: `/weather/${encodeURIComponent(location.name.toLowerCase())}` },
  ];
}