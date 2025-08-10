import { API_CONFIG } from '@/config/api';
import { cn } from '@/lib/utils';

interface WeatherIconProps {
  icon: string;
  size?: number;
  alt?: string;
  className?: string;
}

export function WeatherIcon({ 
  icon, 
  size = 32, 
  alt = 'Weather icon',
  className 
}: WeatherIconProps) {
  const iconUrl = `${API_CONFIG.ICONS.BASE_URL}/${icon}${API_CONFIG.ICONS.SUFFIX}`;
  
  return (
    <img
      src={iconUrl}
      alt={alt}
      width={size}
      height={size}
      className={cn('object-contain', className)}
      loading="lazy"
    />
  );
} 