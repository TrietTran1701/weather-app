import { getWindDirection, getWindDirectionArrow } from '@/lib/utils/wind-direction';
import { cn } from '@/lib/utils';

interface WindDirectionProps {
  degrees: number;
  speed: number;
  showArrow?: boolean;
  showText?: boolean;
  className?: string;
}

export function WindDirection({ 
  degrees, 
  speed, 
  showArrow = true, 
  showText = true,
  className 
}: WindDirectionProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {showArrow && (
        <div 
          className="text-lg font-bold"
          style={{ transform: `rotate(${degrees}deg)` }}
          title={`Wind direction: ${degrees}°`}
        >
          {getWindDirectionArrow(degrees)}
        </div>
      )}
      
      <div className="flex flex-col">
        {showText && (
          <span className="text-xs text-muted-foreground">
            {getWindDirection(degrees)}
          </span>
        )}
        <span className="text-sm font-medium">
          {speed} m/s
        </span>
      </div>
    </div>
  );
} 