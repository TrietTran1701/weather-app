import { WeatherData, ForecastData } from '@/types/weather';

export const mockWeatherData: WeatherData = {
  coord: {
    lon: 103.8198,
    lat: 1.3521,
  },
  weather: [
    {
      id: 800,
      main: 'Clear',
      description: 'clear sky',
      icon: '01d',
    },
  ],
  base: 'stations',
  main: {
    temp: 300.15,
    feels_like: 301.15,
    temp_min: 298.15,
    temp_max: 302.15,
    pressure: 1013,
    humidity: 70,
  },
  visibility: 10000,
  wind: {
    speed: 2.1,
    deg: 180,
  },
  clouds: {
    all: 20,
  },
  dt: 1640995200,
  sys: {
    type: 2,
    id: 2004026,
    country: 'SG',
    sunrise: 1640995200,
    sunset: 1641038400,
  },
  timezone: 28800,
  id: 1880252,
  name: 'Singapore',
  cod: 200,
};

export const mockForecastData: ForecastData = {
  cod: '200',
  message: 0,
  cnt: 40,
  list: [
    {
      dt: 1640995200,
      main: {
        temp: 300.15,
        feels_like: 301.15,
        temp_min: 298.15,
        temp_max: 302.15,
        pressure: 1013,
        sea_level: 1013,
        grnd_level: 1010,
        humidity: 70,
        temp_kf: 0,
      },
      weather: [
        {
          id: 800,
          main: 'Clear',
          description: 'clear sky',
          icon: '01d',
        },
      ],
      clouds: {
        all: 20,
      },
      wind: {
        speed: 2.1,
        deg: 180,
        gust: 3.2,
      },
      visibility: 10000,
      pop: 0.1,
      sys: {
        pod: 'd',
      },
      dt_txt: '2022-01-01 12:00:00',
    },
  ],
  city: {
    id: 1880252,
    name: 'Singapore',
    coord: {
      lat: 1.3521,
      lon: 103.8198,
    },
    country: 'SG',
    population: 5638676,
    timezone: 28800,
    sunrise: 1640995200,
    sunset: 1641038400,
  },
}; 