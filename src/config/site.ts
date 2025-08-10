export const siteConfig = {
  name: 'Weather App',
  description: 'A modern weather application built with Next.js and TypeScript',
  url: 'https://weather-app.example.com',
  ogImage: 'https://weather-app.example.com/og.jpg',
  links: {
    github: 'https://github.com/yourusername/weather-app',
  },
} as const;

export type SiteConfig = typeof siteConfig; 