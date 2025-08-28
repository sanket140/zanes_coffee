import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/menu', label: 'Menu' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location === '/') return true;
    if (path !== '/' && location.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect" data-testid="navigation">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" data-testid="logo-link">
            <div className="font-script text-3xl font-bold text-gradient cursor-pointer">
              Zane's
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                className={`text-foreground hover:text-accent transition-all duration-300 font-medium hover:scale-105 hover:rotate-1 ${
                  isActive(link.href) ? 'text-accent font-bold' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Order Now Button */}
          <Link href="/order">
            <Button 
              className="hidden md:block bg-accent text-accent-foreground hover:bg-accent/90 hover-scale animate-pulse-soft"
              data-testid="button-order-now"
            >
              🍽️ Order Now
            </Button>
          </Link>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mobile-menu mt-4 pb-4" data-testid="mobile-menu">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                data-testid={`mobile-nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                className={`block py-2 text-foreground hover:text-accent transition-colors duration-300 ${
                  isActive(link.href) ? 'text-accent' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/order">
              <Button 
                className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
                data-testid="button-mobile-order-now"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                🍽️ Order Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
