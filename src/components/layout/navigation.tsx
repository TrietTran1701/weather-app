'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, Search } from 'lucide-react';

interface NavigationItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navigationItems: NavigationItem[] = [
  {
    href: '/',
    label: 'Home',
    icon: Home,
  },
  {
    href: '/search',
    label: 'Search',
    icon: Search,
  },
];

interface NavigationProps {
  className?: string;
  showIcons?: boolean;
  variant?: 'horizontal' | 'vertical';
}

export function Navigation({ 
  className, 
  showIcons = true, 
  variant = 'horizontal' 
}: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav className={cn(
      'flex',
      variant === 'horizontal' ? 'flex-row gap-4' : 'flex-col gap-2',
      className
    )}>
      {navigationItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            )}
          >
            {showIcons && <Icon className="h-4 w-4" />}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
} 