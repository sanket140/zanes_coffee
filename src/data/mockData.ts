// Mock data for the frontend-only version

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  isVegetarian?: boolean;
  isVegan?: boolean;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: Date;
}

export const mockMenuItems: MenuItem[] = [
  // Coffee
  {
    id: '1',
    name: 'Signature Espresso',
    description: 'Rich, bold espresso crafted with our premium house blend',
    price: 12000, // ₹120
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31',
    isVegetarian: true,
    isVegan: true
  },
  {
    id: '2',
    name: 'Caramel Macchiato',
    description: 'Smooth espresso with steamed milk and caramel drizzle',
    price: 15000, // ₹150
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
    isVegetarian: true
  },
  {
    id: '3',
    name: 'Vanilla Latte',
    description: 'Creamy steamed milk with a shot of vanilla and espresso',
    price: 14000, // ₹140
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2',
    isVegetarian: true
  },

  // Breakfast
  {
    id: '4',
    name: 'Avocado Toast Supreme',
    description: 'Multigrain toast with fresh avocado, cherry tomatoes, and feta cheese',
    price: 18000, // ₹180
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d',
    isVegetarian: true
  },
  {
    id: '5',
    name: 'Fluffy Pancakes',
    description: 'Stack of three fluffy pancakes with maple syrup and fresh berries',
    price: 22000, // ₹220
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759',
    isVegetarian: true
  },
  {
    id: '6',
    name: 'English Breakfast',
    description: 'Full English breakfast with eggs, bacon, sausages, beans, and toast',
    price: 28000, // ₹280
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1506802913710-40e2e66339c9'
  },

  // Mains
  {
    id: '7',
    name: 'Gourmet Burger',
    description: 'Juicy beef patty with cheese, lettuce, tomato, and our special sauce',
    price: 32000, // ₹320
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e'
  },
  {
    id: '8',
    name: 'Grilled Chicken Salad',
    description: 'Fresh mixed greens with grilled chicken, nuts, and balsamic dressing',
    price: 26000, // ₹260
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999'
  },
  {
    id: '9',
    name: 'Pasta Primavera',
    description: 'Fresh pasta with seasonal vegetables in creamy herb sauce',
    price: 24000, // ₹240
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5',
    isVegetarian: true
  },

  // Desserts
  {
    id: '10',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center, served with vanilla ice cream',
    price: 16000, // ₹160
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51',
    isVegetarian: true
  },
  {
    id: '11',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
    price: 18000, // ₹180
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9',
    isVegetarian: true
  },
  {
    id: '12',
    name: 'Fresh Berry Cheesecake',
    description: 'Creamy cheesecake topped with seasonal fresh berries',
    price: 15000, // ₹150
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad',
    isVegetarian: true
  }
];

export const mockContacts: Contact[] = [];