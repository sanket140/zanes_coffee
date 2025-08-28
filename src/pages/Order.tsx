import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MenuItem } from '../data/mockData';
import { AnimatedSection } from '@/components/AnimatedSection';
import { MenuCard } from '@/components/MenuCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, Plus, Minus, Trash2, UtensilsCrossed } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CartItem extends MenuItem {
  quantity: number;
}

export default function Order() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const { toast } = useToast();

  const categories = [
    { id: 'all', label: '🍽️ All Items', emoji: '🍽️' },
    { id: 'breakfast', label: '🍳 Breakfast', emoji: '🍳' },
    { id: 'beverages', label: '☕ Beverages', emoji: '☕' },
    { id: 'mains', label: '🍽️ Mains', emoji: '🍽️' },
    { id: 'desserts', label: '🧁 Desserts', emoji: '🧁' },
  ];

  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu'],
  });

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }

    toast({
      title: '🎉 Added to Cart!',
      description: `${item.name} has been added to your cart.`,
    });
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.id !== itemId));
    } else {
      setCart(cart.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({
        title: '🛒 Cart is Empty',
        description: 'Add some delicious items to your cart first!',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: '🎊 Order Placed!',
      description: 'Thank you! Your order will be ready in 15-20 minutes.',
    });
    setCart([]);
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 dark:from-orange-950 dark:via-yellow-950 dark:to-amber-950">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-amber-400/20 animate-pulse"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <AnimatedSection animation="fade-in">
            <h1 className="font-serif text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 animate-bounce">
              🍽️ ORDER NOW 🍽️
            </h1>
            <div className="flex items-center justify-center space-x-2 mb-8">
              <UtensilsCrossed className="w-8 h-8 text-orange-500 animate-spin" />
              <p className="text-2xl text-gray-700 dark:text-gray-300 font-bold animate-fade-in">
                Delicious Food • Fast Delivery • Pet-Friendly
              </p>
              <UtensilsCrossed className="w-8 h-8 text-orange-500 animate-spin" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="container mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border-4 border-orange-200 dark:border-orange-800">
                <h2 className="font-serif text-4xl font-bold mb-8 text-center text-gradient animate-pulse">
                  🎯 Choose Your Favorites
                </h2>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-110 hover:rotate-3 ${
                        activeCategory === category.id
                          ? 'bg-orange-500 text-white shadow-2xl scale-110'
                          : 'bg-white text-orange-600 border-2 border-orange-300 hover:bg-orange-100'
                      }`}
                    >
                      {category.label}
                    </Button>
                  ))}
                </div>

                {/* Menu Items */}
                {isLoading ? (
                  <div className="text-center py-20">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 font-bold animate-pulse">🍳 Cooking up something amazing...</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredItems.map((item) => (
                      <div key={item.id} className="transform hover:scale-105 transition-all duration-300">
                        <MenuCard 
                          item={item} 
                          onAddToCart={addToCart}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <AnimatedSection>
                <Card className="bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900 dark:to-amber-900 border-4 border-orange-300 dark:border-orange-700 rounded-3xl shadow-2xl overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-center mb-6">
                      <ShoppingCart className="w-8 h-8 text-orange-600 mr-3 animate-bounce" />
                      <h3 className="text-2xl font-bold text-orange-800 dark:text-orange-200">
                        Your Cart ({getTotalItems()})
                      </h3>
                    </div>

                    {cart.length === 0 ? (
                      <div className="text-center py-8">
                        <div className="text-6xl mb-4 animate-bounce">🛒</div>
                        <p className="text-gray-600 dark:text-gray-400 font-semibold">
                          Your cart is empty!<br />
                          Add some delicious items 😋
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                          {cart.map((item) => (
                            <div key={item.id} className="bg-white dark:bg-gray-700 rounded-xl p-4 shadow-lg border-2 border-orange-200 dark:border-orange-600">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">{item.name}</h4>
                                <button
                                  onClick={() => updateQuantity(item.id, 0)}
                                  className="text-red-500 hover:text-red-700 hover:scale-110 transition-all"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                              <div className="flex justify-between items-center">
                                <div className="flex items-center space-x-2 bg-orange-100 dark:bg-orange-800 rounded-full p-1">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="w-8 h-8 rounded-full bg-orange-500 text-white hover:bg-orange-600 flex items-center justify-center hover:scale-110 transition-all"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="w-8 text-center font-bold text-orange-800 dark:text-orange-200">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="w-8 h-8 rounded-full bg-orange-500 text-white hover:bg-orange-600 flex items-center justify-center hover:scale-110 transition-all"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                                <Badge className="bg-green-500 text-white font-bold text-lg px-3 py-1">
                                  ₹{((item.price * item.quantity) / 100).toFixed(0)}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="border-t-4 border-orange-300 pt-6">
                          <div className="flex justify-between items-center mb-6">
                            <span className="text-2xl font-bold text-orange-800 dark:text-orange-200">Total:</span>
                            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-2xl px-4 py-2 animate-pulse">
                              ₹{(getTotalPrice() / 100).toFixed(0)}
                            </Badge>
                          </div>

                          <Button
                            onClick={handleCheckout}
                            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xl py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse-soft"
                          >
                            🎉 Place Order 🎉
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}