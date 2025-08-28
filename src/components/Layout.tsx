import { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { useScrollProgress } from '@/hooks/useScrollProgress';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const progress = useScrollProgress();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation Progress Bar */}
      <div 
        className="nav-progress" 
        style={{ width: `${progress}%` }}
        data-testid="nav-progress"
      />
      
      <Navigation />
      <main>{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
