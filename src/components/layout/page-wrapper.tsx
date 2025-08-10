import { cn } from '@/lib/utils';
import { Container } from './container';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showContainer?: boolean;
}

export function PageWrapper({ 
  children, 
  className, 
  containerSize = 'lg',
  showContainer = true 
}: PageWrapperProps) {
  const content = showContainer ? (
    <Container size={containerSize}>
      {children}
    </Container>
  ) : children;

  return (
    <main className={cn(
      'min-h-screen bg-background',
      'flex flex-col',
      className
    )}>
      {content}
    </main>
  );
} 