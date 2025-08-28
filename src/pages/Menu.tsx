import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MenuItem } from '../data/mockData';
import { AnimatedSection } from '@/components/AnimatedSection';
import { MenuCard } from '@/components/MenuCard';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const categories = [
  { id: 'all', label: 'All Items' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'mains', label: 'Mains' },
  { id: 'desserts', label: 'Desserts' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const { toast } = useToast();

  const { data: menuItems = [], isLoading, error } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu'],
  });

  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredItems(menuItems);
    } else {
      setFilteredItems(menuItems.filter(item => item.category === activeCategory));
    }
  }, [menuItems, activeCategory]);

  const handleAddToCart = (item: MenuItem) => {
    // TODO: Implement cart functionality
    toast({
      title: 'Added to Cart',
      description: `${item.name} has been added to your cart.`,
    });
  };

  if (error) {
    return (
      <div className="pt-20 py-20 text-center">
        <h2 className="text-2xl font-bold text-destructive mb-4">Error Loading Menu</h2>
        <p className="text-muted-foreground">Failed to load menu items. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 parallax-bg" 
               style={{
                 backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')`
               }}
               data-testid="menu-hero">
        <div className="container mx-auto px-6 text-center text-white">
          <AnimatedSection animation="fade-in">
            <h1 className="font-fun text-7xl font-bold mb-6 animate-bounce" data-testid="menu-hero-title">
              🍽️ THE MENU 🍽️
            </h1>
            <div className="flex items-center justify-center space-x-4 text-2xl animate-fade-in">
              <span className="animate-pulse">🥘</span>
              <p className="font-bold font-playful">Delicious Dishes Await!</p>
              <span className="animate-pulse">🥘</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Menu Content */}
      <AnimatedSection className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-fun text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 animate-wiggle" data-testid="menu-section-title">
              🌟 Explore Our Menu 🌟
            </h2>
            <p className="text-2xl text-gray-700 dark:text-gray-300 font-playful font-semibold max-w-3xl mx-auto animate-bounce-gentle" data-testid="menu-section-subtitle">
              👨‍🍳 Our Chef Parul Ghosal, the extraordinaire! Zane himself works to ensure that every guest feels like a home with us! 🏠
            </p>
          </div>

          {/* Menu Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12" data-testid="menu-categories">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-110 hover:rotate-3 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xl animate-pulse scale-110'
                    : 'bg-white text-orange-600 border-2 border-orange-300 hover:bg-orange-100 shadow-lg'
                }`}
                data-testid={`filter-button-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>

          {/* Menu Items Grid */}
          {isLoading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading menu items...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-600 font-playful font-bold animate-bounce" data-testid="no-items-message">
                😢 No items found in this category! Try another one! 🔍
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="menu-items-grid">
              {filteredItems.map((item) => (
                <MenuCard 
                  key={item.id} 
                  item={item} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover-scale"
              data-testid="button-view-full-menu"
            >
              View Full Menu PDF
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
