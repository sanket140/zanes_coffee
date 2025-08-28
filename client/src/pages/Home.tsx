import { ChevronDown, Coffee, Heart, PawPrint } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center parallax-bg" 
               style={{
                 backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
               }}
               data-testid="hero-section">
        <div className="container mx-auto px-6 text-center text-white">
          <AnimatedSection animation="fade-in">
            <h1 className="font-serif text-6xl md:text-8xl font-bold mb-6">
              <span className="text-gradient">ZANE'S</span>
              <div className="relative inline-block">
                CAFE
                <div className="coffee-steam"></div>
                <div className="coffee-steam"></div>
                <div className="coffee-steam"></div>
              </div>
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light" data-testid="hero-subtitle">
              Where Coffee Meets Companionship
            </p>
            <div className="space-x-4">
              <Link href="/menu">
                <Button 
                  className="bg-accent text-accent-foreground hover:bg-accent/90 hover-scale text-lg px-8 py-4"
                  data-testid="button-explore-menu"
                >
                  Explore Our Menu
                </Button>
              </Link>
              <Link href="/about">
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-foreground text-lg px-8 py-4"
                  data-testid="button-meet-pets"
                >
                  Meet Our Pets
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
        
        <div className="scroll-indicator">
          <ChevronDown className="text-white text-2xl animate-bounce-gentle" />
        </div>
      </section>

      {/* About Preview Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-5xl font-bold mb-6 text-gradient" data-testid="about-preview-title">
                Discover Who We Are
              </h2>
              <p className="text-lg mb-6 text-muted-foreground leading-relaxed" data-testid="about-preview-text">
                In a cozy nook of Mumbai, you'll find Zane's, a space that is truly for family. Born out of our own need—Zane, our furry companion—this specialty cafe is more than just a coffee spot.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 animate-pulse-soft">
                    <PawPrint className="w-8 h-8" />
                  </div>
                  <p className="font-semibold">Pet Friendly</p>
                </div>
                <div className="text-center">
                  <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 animate-pulse-soft">
                    <Coffee className="w-8 h-8" />
                  </div>
                  <p className="font-semibold">Premium Coffee</p>
                </div>
                <div className="text-center">
                  <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 animate-pulse-soft">
                    <Heart className="w-8 h-8" />
                  </div>
                  <p className="font-semibold">Family Care</p>
                </div>
              </div>

              <Link href="/about">
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 hover-scale"
                  data-testid="button-learn-more"
                >
                  Learn More About Us
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="image-hover-effect rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Pet-friendly cafe atmosphere with dogs" 
                  className="w-full h-96 object-cover"
                  data-testid="about-preview-image"
                />
              </div>
              
              {/* Floating Stats Cards */}
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg animate-float">
                <div className="text-3xl font-bold text-accent" data-testid="stat-families">500+</div>
                <div className="text-sm text-muted-foreground">Happy Pet Families</div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-card p-6 rounded-xl shadow-lg animate-float" style={{animationDelay: '1s'}}>
                <div className="text-3xl font-bold text-accent" data-testid="stat-opening">7AM</div>
                <div className="text-sm text-muted-foreground">Opening Time</div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
