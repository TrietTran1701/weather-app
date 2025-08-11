// Client-side environment configuration
// This ensures environment variables are properly available in the browser

export const getClientEnv = () => {
  // For client-side, access environment variables directly from process.env
  // This is necessary because the env.ts file might use server-side only features
  
  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  
  if (!apiKey) {
    console.error('NEXT_PUBLIC_OPENWEATHER_API_KEY not found in environment variables');
    throw new Error('OpenWeather API key is required. Please check your environment configuration.');
  }
  
  if (apiKey === 'placeholder_key_for_build') {
    console.error('Using placeholder API key. Please set NEXT_PUBLIC_OPENWEATHER_API_KEY environment variable.');
    throw new Error('Invalid API key configuration.');
  }
  
  return {
    NEXT_PUBLIC_OPENWEATHER_API_KEY: apiKey,
    NEXT_PUBLIC_OPENWEATHER_BASE_URL: process.env.NEXT_PUBLIC_OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5',
    NEXT_PUBLIC_GEOCODING_BASE_URL: process.env.NEXT_PUBLIC_GEOCODING_BASE_URL || 'https://api.openweathermap.org/geo/1.0',
  };
};