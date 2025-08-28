import { AnimatedSection } from '@/components/AnimatedSection';
import { ContactForm } from '@/components/ContactForm';
import { Phone, Mail, Clock, MapPin, Instagram, Youtube, Music } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 parallax-bg" 
               style={{
                 backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')`
               }}
               data-testid="contact-hero">
        <div className="container mx-auto px-6 text-center text-white">
          <AnimatedSection animation="fade-in">
            <h1 className="font-serif text-6xl font-bold mb-6" data-testid="contact-hero-title">
              Get in Touch
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Content */}
      <AnimatedSection className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-5xl font-bold mb-6 text-gradient" data-testid="contact-section-title">
                Get in Touch
              </h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-center space-x-4" data-testid="contact-phone">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Phone Number</p>
                    <p className="text-muted-foreground">+91 9819820202</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4" data-testid="contact-email">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">connect@zanes.coffee</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4" data-testid="contact-hours">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Cafe Timings</p>
                    <p className="text-muted-foreground">
                      7:00 AM to 12:00 AM Midnight<br />
                      Monday to Sunday
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4" data-testid="contact-location">
                  <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Find Us</p>
                    <p className="text-muted-foreground">
                      11th floor, Urmi Estate, Ganpatrao Kadam Marg, Lower Parel West<br />
                      Mumbai, MH 400013
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex space-x-4" data-testid="social-media-links">
                <a 
                  href="#" 
                  className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary/90 transition-all duration-300 hover-scale"
                  data-testid="social-instagram"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary/90 transition-all duration-300 hover-scale"
                  data-testid="social-youtube"
                  aria-label="Subscribe to our YouTube channel"
                >
                  <Youtube className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary/90 transition-all duration-300 hover-scale"
                  data-testid="social-spotify"
                  aria-label="Listen to our Spotify playlist"
                >
                  <Music className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              {/* Cafe Interior Image */}
              <div className="image-hover-effect rounded-2xl overflow-hidden shadow-2xl mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Cafe interior seating area" 
                  className="w-full h-64 object-cover"
                  data-testid="contact-cafe-image"
                />
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
