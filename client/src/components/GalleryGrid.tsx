import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Beautiful food plating',
    category: 'food'
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Cafe interior design',
    category: 'interior'
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Coffee brewing process',
    category: 'coffee'
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Pet-friendly cafe atmosphere',
    category: 'pets'
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Fresh pastries and desserts',
    category: 'food'
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Coffee beans and equipment',
    category: 'coffee'
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1601758003122-53c40e686a19?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Customers with pets',
    category: 'pets'
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: 'Latte art presentation',
    category: 'coffee'
  },
];

export function GalleryGrid() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageClick = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" data-testid="gallery-grid">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className="image-hover-effect rounded-xl overflow-hidden shadow-lg cursor-pointer gallery-item"
              onClick={() => handleImageClick(item.src)}
              data-testid={`gallery-item-${item.id}`}
            >
              <img 
                src={item.src}
                alt={item.alt}
                className="w-full h-40 object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
          data-testid="gallery-lightbox"
        >
          <div className="relative max-w-4xl max-h-full">
            <img 
              src={selectedImage}
              alt="Gallery item"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors"
              data-testid="button-close-lightbox"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
