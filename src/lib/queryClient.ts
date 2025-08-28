import { QueryClient } from '@tanstack/react-query';
import { mockMenuItems, mockContacts, type MenuItem, type Contact } from '../data/mockData';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const [url] = queryKey as [string];
        
        // Mock API responses based on URL
        if (url === '/api/menu') {
          return mockMenuItems;
        }
        
        if (url.startsWith('/api/menu/')) {
          const category = url.split('/')[3];
          return mockMenuItems.filter(item => item.category === category);
        }
        
        if (url === '/api/contacts') {
          return mockContacts;
        }
        
        throw new Error(`Mock API endpoint not found: ${url}`);
      },
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});

export const apiRequest = async (url: string, options: RequestInit = {}) => {
  // Mock API requests
  if (url === '/api/menu' && options.method === 'POST') {
    // Mock adding a menu item
    const newItem = JSON.parse(options.body as string) as MenuItem;
    mockMenuItems.push({ ...newItem, id: Date.now().toString() });
    return new Response(JSON.stringify(newItem));
  }
  
  if (url === '/api/contacts' && options.method === 'POST') {
    // Mock adding a contact
    const newContact = JSON.parse(options.body as string) as Contact;
    const contact = { ...newContact, id: Date.now().toString(), createdAt: new Date() };
    mockContacts.push(contact);
    return new Response(JSON.stringify(contact));
  }
  
  throw new Error(`Mock API endpoint not found: ${url}`);
};
