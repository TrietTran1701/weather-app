'use client';

import Link from 'next/link';
import { Search, MapPin, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWeatherStore } from '@/lib/store/weather-store';

interface HeaderProps {
  showSearchButton?: boolean;
  showBackButton?: boolean;
  title?: string;
  onMenuClick?: () => void;
}

export function Header({ 
  showSearchButton = true, 
  showBackButton = false, 
  title,
  onMenuClick 
}: HeaderProps) {
  const { currentLocation } = useWeatherStore();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {showBackButton && (
            <Button asChild variant="ghost" size="sm">
              <Link href="/">
                <MapPin className="h-4 w-4 mr-2" />
                Back
              </Link>
            </Button>
          )}
          
          {title ? (
            <h1 className="text-xl font-semibold">{title}</h1>
          ) : (
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <h1 className="text-xl font-semibold">
                {currentLocation.name}, {currentLocation.country}
              </h1>
            </div>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {showSearchButton && (
            <Button asChild variant="outline" size="sm">
              <Link href="/search">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Link>
            </Button>
          )}
          
          {onMenuClick && (
            <Button variant="ghost" size="sm" onClick={onMenuClick}>
              <Menu className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
} 