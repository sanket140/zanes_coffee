import { AnimatedSection } from '@/components/AnimatedSection';
import { GalleryGrid } from '@/components/GalleryGrid';
import { Button } from '@/components/ui/button';

export default function Gallery() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 parallax-bg" 
               style={{
                 backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')`
               }}
               data-testid="gallery-hero">
        <div className="container mx-auto px-6 text-center text-white">
          <AnimatedSection animation="fade-in">
            <h1 className="font-serif text-6xl font-bold mb-6" data-testid="gallery-hero-title">
              GALLERY
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Content */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl font-bold mb-6 text-gradient" data-testid="gallery-section-title">
              Visual Delights
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="gallery-section-subtitle">
              Experience the ambiance, taste the artistry, and witness the joy of our pet-friendly cafe
            </p>
          </div>

          <GalleryGrid />

          <div className="text-center mt-12">
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover-scale"
              data-testid="button-view-all-photos"
            >
              View All Photos
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
