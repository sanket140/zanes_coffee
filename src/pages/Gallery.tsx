import { useState } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { GalleryGrid } from '@/components/GalleryGrid';
import { Button } from '@/components/ui/button';

export default function Gallery() {
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  return (
    <div className="pt-20 bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 dark:from-orange-950 dark:via-yellow-950 dark:to-amber-950 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 parallax-bg" 
               style={{
                 backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')`
               }}
               data-testid="gallery-hero">
        <div className="container mx-auto px-6 text-center text-white">
          <AnimatedSection animation="fade-in">
            <h1 className="font-serif text-7xl font-bold mb-6 animate-bounce" data-testid="gallery-hero-title">
              📸 GALLERY 📸
            </h1>
            <div className="flex items-center justify-center space-x-4 text-2xl animate-fade-in">
              <span className="animate-pulse">🎨</span>
              <p className="font-bold">Visual Stories of Flavor & Fun</p>
              <span className="animate-pulse">🎨</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Content */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 animate-pulse" data-testid="gallery-section-title">
              ✨ Visual Delights ✨
            </h2>
            <p className="text-2xl text-gray-700 dark:text-gray-300 font-bold max-w-3xl mx-auto animate-fade-in" data-testid="gallery-section-subtitle">
              🌟 Experience the ambiance, taste the artistry, and witness the joy of our pet-friendly cafe! 🌟
            </p>
          </div>

          <GalleryGrid showAll={showAllPhotos} />

          <div className="text-center mt-12">
            <Button 
              onClick={() => setShowAllPhotos(!showAllPhotos)}
              className={`text-xl font-bold py-4 px-8 rounded-2xl shadow-2xl transform hover:scale-110 transition-all duration-300 ${
                showAllPhotos 
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white animate-bounce'
                  : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white animate-pulse-soft'
              }`}
              data-testid="button-view-all-photos"
            >
              {showAllPhotos ? '📷 Show Less Photos' : '🎨 View All Photos (16+)'}
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
