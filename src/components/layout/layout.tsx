import { ReactNode } from 'react';
import { Header } from './header';
import { Footer } from './footer';
import { PageWrapper } from './page-wrapper';

interface LayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
  headerProps?: {
    showSearchButton?: boolean;
    showBackButton?: boolean;
    title?: string;
    onMenuClick?: () => void;
  };
  footerProps?: {
    showLinks?: boolean;
  };
  className?: string;
}

export function Layout({ 
  children, 
  showHeader = true, 
  showFooter = true,
  headerProps = {},
  footerProps = {},
  className 
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {showHeader && <Header {...headerProps} />}
      
      <PageWrapper className={className}>
        {children}
      </PageWrapper>
      
      {showFooter && <Footer {...footerProps} />}
    </div>
  );
} 