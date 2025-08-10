import { Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';

interface FooterProps {
  className?: string;
  showLinks?: boolean;
}

export function Footer({ className, showLinks = true }: FooterProps) {
  return (
    <footer className={className}>
      <div className="container mx-auto px-4 py-6 border-t">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left side */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              © 2024 {siteConfig.name}. Built with Next.js and OpenWeather API.
            </span>
          </div>

          {/* Right side */}
          {showLinks && (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm">
                <a 
                  href={siteConfig.links.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              </Button>
              
              <Button asChild variant="ghost" size="sm">
                <a 
                  href="https://openweathermap.org/api" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span className="hidden sm:inline">API</span>
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
} 