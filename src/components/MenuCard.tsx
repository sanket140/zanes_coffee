import { MenuItem } from '../data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart?: (item: MenuItem) => void;
}

export function MenuCard({ item, onAddToCart }: MenuCardProps) {
  const formatPrice = (priceInPaise: number) => {
    return `₹${(priceInPaise / 100).toFixed(0)}`;
  };

  return (
    <Card 
      className="menu-card bg-card rounded-2xl overflow-hidden shadow-lg"
      data-testid={`menu-card-${item.id}`}
    >
      <div className="image-hover-effect">
        <img 
          src={item.image || 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300'} 
          alt={item.name}
          className="w-full h-48 object-cover"
          data-testid={`menu-image-${item.id}`}
        />
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 
            className="text-xl font-semibold"
            data-testid={`menu-name-${item.id}`}
          >
            {item.name}
          </h3>
          <span 
            className="text-lg font-bold text-accent"
            data-testid={`menu-price-${item.id}`}
          >
            {formatPrice(item.price)}
          </span>
        </div>
        <p 
          className="text-muted-foreground mb-4"
          data-testid={`menu-description-${item.id}`}
        >
          {item.description}
        </p>
        <Button 
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={() => onAddToCart?.(item)}
          disabled={!item.available}
          data-testid={`button-add-to-cart-${item.id}`}
        >
          {item.available ? 'Add to Cart' : 'Unavailable'}
        </Button>
      </CardContent>
    </Card>
  );
}
