import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

const allGalleryItems: GalleryItem[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🍽️ Beautiful food plating',
    category: 'food'
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🏠 Cozy cafe interior design',
    category: 'interior'
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '☕ Expert coffee brewing process',
    category: 'coffee'
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🐕 Happy pets enjoying cafe time',
    category: 'pets'
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🧁 Fresh pastries and desserts',
    category: 'food'
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '☕ Premium coffee beans',
    category: 'coffee'
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1601758003122-53c40e686a19?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🐾 Customers bonding with pets',
    category: 'pets'
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🎨 Beautiful latte art',
    category: 'coffee'
  },
  {
    id: '9',
    src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🌅 Morning coffee atmosphere',
    category: 'coffee'
  },
  {
    id: '10',
    src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🥗 Healthy breakfast options',
    category: 'food'
  },
  {
    id: '11',
    src: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🍔 Gourmet burger presentation',
    category: 'food'
  },
  {
    id: '12',
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '✨ Warm cafe ambiance',
    category: 'interior'
  },
  {
    id: '13',
    src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🐕 Adorable cafe dog',
    category: 'pets'
  },
  {
    id: '14',
    src: 'https://images.unsplash.com/photo-1583832707882-4dee7de6b7c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🎂 Delicious cake display',
    category: 'food'
  },
  {
    id: '15',
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '☕ Perfect cappuccino foam',
    category: 'coffee'
  },
  {
    id: '16',
    src: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300',
    alt: '🐱 Cute cafe cat',
    category: 'pets'
  }
];

interface GalleryGridProps {
  showAll?: boolean;
}

export function GalleryGrid({ showAll = false }: GalleryGridProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  
  const galleryItems = showAll ? allGalleryItems : allGalleryItems.slice(0, 8);
  
  const categories = ['all', 'food', 'coffee', 'pets', 'interior'];
  
  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const handleImageClick = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <AnimatedSection>
        {showAll && (
          <div className="mb-8 text-center">
            <h3 className="text-3xl font-bold mb-6 text-gradient animate-bounce">
              🎨 Filter by Category 🎨
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-110 hover:rotate-3 ${
                    filter === category
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xl animate-pulse'
                      : 'bg-white text-orange-600 border-2 border-orange-300 hover:bg-orange-100 shadow-lg'
                  }`}
                >
                  {category === 'all' ? '🌟 All' : 
                   category === 'food' ? '🍽️ Food' :
                   category === 'coffee' ? '☕ Coffee' :
                   category === 'pets' ? '🐾 Pets' : '🏠 Interior'}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div className={`grid grid-cols-2 md:grid-cols-3 ${showAll ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-4`} data-testid="gallery-grid">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="image-hover-effect rounded-xl overflow-hidden shadow-lg cursor-pointer gallery-item transform hover:scale-105 hover:rotate-2 transition-all duration-300 border-4 border-orange-200 hover:border-orange-400"
              onClick={() => handleImageClick(item.src)}
              data-testid={`gallery-item-${item.id}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img 
                src={item.src}
                alt={item.alt}
                className="w-full h-40 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-white font-bold text-sm animate-fade-in">
                  {item.alt}
                </span>
              </div>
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
