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
            <h1 className="font-fun text-6xl md:text-8xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 animate-wiggle">🐾 ZANE'S 🐾</span>
              <div className="relative inline-block font-signature text-yellow-400 animate-jello">
                ☕ CAFE ☕
                <div className="coffee-steam"></div>
                <div className="coffee-steam"></div>
                <div className="coffee-steam"></div>
              </div>
            </h1>
            <p className="text-2xl md:text-3xl mb-8 font-comic font-bold text-yellow-200 animate-bounce-gentle" data-testid="hero-subtitle">
              🌟 Where Coffee Meets Companionship 🌟
            </p>
            <div className="space-x-4">
              <Link href="/menu">
                <Button 
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xl px-10 py-5 rounded-2xl shadow-2xl transform hover:scale-110 hover:rotate-2 transition-all duration-300 animate-heartbeat"
                  data-testid="button-explore-menu"
                >
                  🍽️ Explore Our Menu 🍽️
                </Button>
              </Link>
              <Link href="/about">
                <Button 
                  variant="outline"
                  className="border-4 border-yellow-300 text-yellow-200 hover:bg-yellow-300 hover:text-gray-800 font-bold text-xl px-10 py-5 rounded-2xl shadow-2xl transform hover:scale-110 hover:-rotate-2 transition-all duration-300 animate-rubber-band"
                  data-testid="button-meet-pets"
                >
                  🐕 Meet Our Pets 🐱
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
              <h2 className="font-fun text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 animate-bounce" data-testid="about-preview-title">
                🌟 Discover Who We Are 🌟
              </h2>
              <p className="text-xl mb-6 text-gray-700 dark:text-gray-300 leading-relaxed font-playful font-semibold animate-fade-in" data-testid="about-preview-text">
                🏠 In a cozy nook of Mumbai, you'll find Zane's, a space that is truly for family. Born out of our own need—Zane, our furry companion—this specialty cafe is more than just a coffee spot! ☕
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center transform hover:scale-110 transition-all duration-300">
                  <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 animate-bounce shadow-2xl">
                    <PawPrint className="w-10 h-10" />
                  </div>
                  <p className="font-bold text-lg font-playful text-green-600">🐾 Pet Friendly</p>
                </div>
                <div className="text-center transform hover:scale-110 transition-all duration-300">
                  <div className="bg-gradient-to-r from-orange-400 to-amber-500 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 animate-float shadow-2xl">
                    <Coffee className="w-10 h-10" />
                  </div>
                  <p className="font-bold text-lg font-playful text-orange-600">☕ Premium Coffee</p>
                </div>
                <div className="text-center transform hover:scale-110 transition-all duration-300">
                  <div className="bg-gradient-to-r from-pink-400 to-rose-500 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 animate-heartbeat shadow-2xl">
                    <Heart className="w-10 h-10" />
                  </div>
                  <p className="font-bold text-lg font-playful text-pink-600">❤️ Family Care</p>
                </div>
              </div>

              <Link href="/about">
                <Button 
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-110 hover:rotate-1 transition-all duration-300 animate-wiggle"
                  data-testid="button-learn-more"
                >
                  🔍 Learn More About Us 📖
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
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-green-100 to-emerald-100 border-4 border-green-300 p-6 rounded-2xl shadow-2xl animate-bounce transform hover:scale-110">
                <div className="text-4xl font-bold text-green-600 font-fun animate-jello" data-testid="stat-families">500+ 🐾</div>
                <div className="text-sm text-green-800 font-playful font-semibold">Happy Pet Families</div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-gradient-to-r from-orange-100 to-amber-100 border-4 border-orange-300 p-6 rounded-2xl shadow-2xl animate-float transform hover:scale-110" style={{animationDelay: '1s'}}>
                <div className="text-4xl font-bold text-orange-600 font-fun animate-wiggle" data-testid="stat-opening">7AM ☀️</div>
                <div className="text-sm text-orange-800 font-playful font-semibold">Opening Time</div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
