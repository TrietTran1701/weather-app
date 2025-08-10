# Weather App

A modern weather application built with Next.js, TypeScript, and Tailwind CSS. Get real-time weather information and 5-day forecasts for any location worldwide.

## Features

- 🌤️ **Current Weather**: Display current temperature, humidity, wind speed, and visibility
- 📅 **5-Day Forecast**: View detailed weather forecasts in 3-hour intervals
- 🔍 **Location Search**: Search for cities and countries with autocomplete
- 📚 **Search History**: Save and manage your recent searches
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- ⚡ **Real-time Updates**: Auto-refresh weather data every 5 minutes

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Testing**: Vitest with Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenWeather API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

4. Add your OpenWeather API key to `.env.local`:
```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Getting an OpenWeather API Key

1. Visit [OpenWeather](https://openweathermap.org/)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key and add it to `.env.local`

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/            # Reusable UI components
│   ├── ui/               # Base shadcn/ui components
│   ├── layout/           # Layout components
│   ├── weather/          # Weather-specific components
│   └── search/           # Search-specific components
├── lib/                  # Utilities and configurations
│   ├── api/              # API layer
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── store/            # Zustand state management
│   └── validations/      # Zod validation schemas
├── types/                # TypeScript type definitions
├── config/               # Configuration files
└── __tests__/            # Test files
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests with Vitest
- `npm run test:ui` - Run tests with UI

## API Integration

The app integrates with OpenWeather API for:
- Current weather data
- 5-day weather forecast
- Geocoding (location search)

## State Management

The app uses Zustand for state management with two main stores:
- `weatherStore`: Manages weather data and current location
- `searchStore`: Manages search functionality and history

## Testing

The project includes comprehensive testing setup with:
- Vitest for unit testing
- Testing Library for component testing
- MSW for API mocking

## Deployment

The app can be deployed to Vercel, Netlify, or any other hosting platform that supports Next.js.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
