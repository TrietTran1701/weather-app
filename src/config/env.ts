import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_OPENWEATHER_API_KEY: z.string().min(1, 'OpenWeather API key is required'),
  NEXT_PUBLIC_OPENWEATHER_BASE_URL: z.string().url().default('https://api.openweathermap.org/data/2.5'),
  NEXT_PUBLIC_GEOCODING_BASE_URL: z.string().url().default('https://api.openweathermap.org/geo/1.0'),
});

// Handle missing environment variables during build
const getEnv = () => {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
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