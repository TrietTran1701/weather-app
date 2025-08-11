import type { Metadata } from 'next';
import { SearchPage } from '@/views/search';
import { generateMetadata as createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Search Weather by Location",
  description: "Search for weather information by city name or location. Get instant access to current weather conditions and forecasts for any place worldwide.",
  url: "/search",
  keywords: [
    "weather search",
    "find weather",
    "weather by city",
    "weather by location",
    "search location weather",
    "city weather",
    "global weather",
    "weather lookup",
    "location weather",
  ],
});

export default function Page() {
  return <SearchPage />;
} 