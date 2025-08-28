import { type User, type InsertUser, type MenuItem, type InsertMenuItem, type Contact, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private menuItems: Map<string, MenuItem>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.contacts = new Map();
    
    // Initialize with sample menu items
    this.initializeMenuItems();
  }

  private initializeMenuItems() {
    const sampleMenuItems: MenuItem[] = [
      {
        id: randomUUID(),
        name: "Chilli Labneh Eggs",
        description: "2 Poached Eggs, On A Bed Of Garlic Yogurt, Topped With Chilli Oil",
        price: 38000, // ₹380 in paise
        category: "breakfast",
        imageUrl: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        available: true,
      },
      {
        id: randomUUID(),
        name: "French Omelet",
        description: "A Classic, Creamy French Omelette Made With Free Range Eggs",
        price: 41000, // ₹410 in paise
        category: "breakfast",
        imageUrl: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        available: true,
      },
      {
        id: randomUUID(),
        name: "Eggs Benedict On Toast",
        description: "2 Poached Eggs On Toast With Hollandaise Sauce",
        price: 43000, // ₹430 in paise
        category: "breakfast",
        imageUrl: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        available: true,
      },
      {
        id: randomUUID(),
        name: "House Specialty Brews",
        description: "Our signature coffee blends, expertly crafted by our baristas",
        price: 25000, // ₹250 in paise
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        available: true,
      },
      {
        id: randomUUID(),
        name: "Artisan Coffee",
        description: "Premium single-origin coffee with perfect latte art",
        price: 18000, // ₹180 in paise
        category: "beverages",
        imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        available: true,
      },
      {
        id: randomUUID(),
        name: "Gourmet Sandwiches",
        description: "Artisanal sandwiches with premium ingredients and sides",
        price: 45000, // ₹450 in paise
        category: "mains",
        imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        available: true,
      },
    ];

    sampleMenuItems.forEach(item => {
      this.menuItems.set(item.id, item);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      (item) => item.category === category
    );
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = { 
      ...insertItem, 
      id,
      imageUrl: insertItem.imageUrl ?? null,
      available: insertItem.available ?? true
    };
    this.menuItems.set(id, item);
    return item;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id,
      message: insertContact.message ?? null,
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
