import { Link } from 'wouter';
import { Instagram, Youtube, Music } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/menu', label: 'Menu' },
    { href: '/gallery', label: 'Gallery' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground py-12" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-script text-3xl font-bold mb-4" data-testid="footer-logo">
              Zane's
            </div>
            <div className="text-opacity-80 text-primary-foreground mb-4" data-testid="company-info">
              <p>Zane's Hospitality & Pet Spa Pvt Ltd</p>
              <p>GST - 27AACCZ2784R1ZD</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className="block text-opacity-80 text-primary-foreground hover:text-opacity-100 transition-all duration-300 hover:scale-105 hover:translate-x-2"
                  data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Connect With Us</h4>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-opacity-80 text-primary-foreground hover:text-opacity-100 transition-colors duration-300"
                data-testid="social-instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="text-opacity-80 text-primary-foreground hover:text-opacity-100 transition-colors duration-300"
                data-testid="social-youtube"
              >
                <Youtube className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="text-opacity-80 text-primary-foreground hover:text-opacity-100 transition-colors duration-300"
                data-testid="social-spotify"
              >
                <Music className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground border-opacity-20 mt-8 pt-8 text-center">
          <p className="text-opacity-80 text-primary-foreground" data-testid="copyright">
            © 2024 Zane's Cafe. All rights reserved. Made with ❤️ for pets and coffee lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}
