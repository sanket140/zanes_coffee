import { AnimatedSection } from '@/components/AnimatedSection';
import { PawPrint, Coffee, Heart, Clock, MapPin, Phone } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 parallax-bg" 
               style={{
                 backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')`
               }}
               data-testid="about-hero">
        <div className="container mx-auto px-6 text-center text-white">
          <AnimatedSection animation="fade-in">
            <h1 className="font-fun text-7xl font-bold mb-6 animate-bounce" data-testid="about-hero-title">
              🏠 ABOUT US 🏠
            </h1>
            <div className="flex items-center justify-center space-x-4 text-2xl animate-fade-in">
              <span className="animate-pulse">💝</span>
              <p className="font-bold font-playful">Our Story, Our Family!</p>
              <span className="animate-pulse">💝</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Main About Content */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-fun text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 animate-wiggle" data-testid="about-main-title">
                ☕ Where Coffee Meets Companionship 🐾
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p data-testid="about-paragraph-1">
                  In a cozy nook of Mumbai, you'll find Zane's, a space that is truly for family. Born out of our own need—Zane, our furry companion—this specialty cafe is more than just a coffee spot.
                </p>
                <p data-testid="about-paragraph-2">
                  We are here to pamper your pets while you sip your perfect cup. This cafe gives pride in being a safe, pet-friendly space and truly caring family cafe.
                </p>
                <p data-testid="about-paragraph-3">
                  Our Chef Parul Ghosal, the extraordinaire! Zane himself works to ensure that every guest feels like a home with us. We believe in creating moments that matter, one cup and one wagging tail at a time.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="image-hover-effect rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Dogs enjoying the pet-friendly cafe" 
                  className="w-full h-64 object-cover"
                  data-testid="about-image-1"
                />
              </div>
              
              <div className="image-hover-effect rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Modern cafe interior" 
                  className="w-full h-64 object-cover"
                  data-testid="about-image-2"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <h2 className="font-fun text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 animate-bounce" data-testid="features-title">
            ✨ What Makes Us Special ✨
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-card rounded-2xl shadow-lg hover-scale" data-testid="feature-pet-friendly">
              <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-soft">
                <PawPrint className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Pet Friendly Environment</h3>
              <p className="text-muted-foreground">
                A safe and welcoming space for your furry family members. We provide water bowls, treats, and plenty of love for your pets.
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-2xl shadow-lg hover-scale" data-testid="feature-premium-coffee">
              <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-soft">
                <Coffee className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Premium Coffee Experience</h3>
              <p className="text-muted-foreground">
                Expertly crafted specialty coffee using the finest beans. Our baristas create art in every cup with precision and passion.
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-2xl shadow-lg hover-scale" data-testid="feature-family-care">
              <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-soft">
                <Heart className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Family Care & Service</h3>
              <p className="text-muted-foreground">
                Every guest is treated like family. We go above and beyond to ensure both you and your pets have an unforgettable experience.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Company Info Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-serif text-4xl font-bold mb-12 text-gradient" data-testid="company-info-title">
              Company Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg" data-testid="company-name">Zane's Hospitality & Pet Spa Pvt Ltd</h4>
                    <p className="text-muted-foreground" data-testid="company-gst">GST - 27AACCZ2784R1ZD</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Location</h4>
                    <p className="text-muted-foreground" data-testid="company-address">
                      11th floor, Urmi Estate, Ganpatrao Kadam Marg,<br />
                      Lower Parel West, Mumbai, MH 400013
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Operating Hours</h4>
                    <p className="text-muted-foreground" data-testid="company-hours">
                      7:00 AM to 12:00 AM Midnight<br />
                      Monday to Sunday
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Contact</h4>
                    <p className="text-muted-foreground" data-testid="company-phone">+91 9819820202</p>
                    <p className="text-muted-foreground" data-testid="company-email">connect@zanes.coffee</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
