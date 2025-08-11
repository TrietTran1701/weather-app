import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_OPENWEATHER_API_KEY: z.string().min(1, 'OpenWeather API key is required'),
  NEXT_PUBLIC_OPENWEATHER_BASE_URL: z.string().url().optional().default('https://api.openweathermap.org/data/2.5'),
  NEXT_PUBLIC_GEOCODING_BASE_URL: z.string().url().optional().default('https://api.openweathermap.org/geo/1.0'),
});

// Handle missing environment variables during build
const getEnv = () => {
  try {
    const parsed = envSchema.parse(process.env);
    
    // Validate that we're not using the placeholder key in production
    if (parsed.NEXT_PUBLIC_OPENWEATHER_API_KEY === 'placeholder_key_for_build' && process.env.NODE_ENV === 'production') {
      throw new Error('Production deployment detected with placeholder API key. Please set NEXT_PUBLIC_OPENWEATHER_API_KEY environment variable.');
    }
    
    return parsed;
  } catch (error) {
    // In development, if we have an API key but validation failed, try to use it anyway
    if (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY) {
      return {
        NEXT_PUBLIC_OPENWEATHER_API_KEY: process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY,
        NEXT_PUBLIC_OPENWEATHER_BASE_URL: process.env.NEXT_PUBLIC_OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5',
        NEXT_PUBLIC_GEOCODING_BASE_URL: process.env.NEXT_PUBLIC_GEOCODING_BASE_URL || 'https://api.openweathermap.org/geo/1.0',
      };
    }
    
    // Return default values for build time
    return {
      NEXT_PUBLIC_OPENWEATHER_API_KEY: 'placeholder_key_for_build',
      NEXT_PUBLIC_OPENWEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
      NEXT_PUBLIC_GEOCODING_BASE_URL: 'https://api.openweathermap.org/geo/1.0',
    };
  }
};

export const env = getEnv();

export type Env = z.infer<typeof envSchema>; 