export const siteConfig = {
  name: 'Weather App',
  description: 'Get accurate weather forecasts and current conditions for any location worldwide. Real-time weather data, 5-day forecasts, and detailed weather information.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://weather-app.vercel.app',
  ogImage: '/og-image.png',
  twitterImage: '/twitter-image.png',
  favicon: '/favicon.ico',
  author: 'Weather App Team',
  keywords: [
    'weather',
    'weather forecast',
    'current weather', 
    'weather app',
    'temperature',
    'weather conditions',
    'meteorology',
    'climate',
    'weather data',
    'weather information'
  ],
  links: {
    github: 'https://github.com/yourusername/weather-app',
    twitter: 'https://twitter.com/weatherapp',
    support: 'mailto:support@weatherapp.com',
  },
  contact: {
    email: 'support@weatherapp.com',
    twitter: '@weatherapp',
  },
} as const;

export type SiteConfig = typeof siteConfig; 