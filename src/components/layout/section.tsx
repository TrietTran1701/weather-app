import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  as?: keyof React.JSX.IntrinsicElements;
}

export function Section({ 
  children, 
  className, 
  spacing = 'md',
  as: Component = 'section'
}: SectionProps) {
  const spacingClasses = {
    none: '',
    sm: 'py-4',
    md: 'py-8',
    lg: 'py-12',
    xl: 'py-16',
  };

  return (
    <Component
      className={cn(
        spacingClasses[spacing],
        className
      )}
    >
      {children}
    </Component>
  );
} 