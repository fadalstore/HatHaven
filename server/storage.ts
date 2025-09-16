import { type Hat, type InsertHat, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Hat operations
  getAllHats(): Promise<Hat[]>;
  getHat(id: string): Promise<Hat | undefined>;
  getHatsByCategory(category: string): Promise<Hat[]>;
  getFeaturedHats(): Promise<Hat[]>;
  searchHats(query: string): Promise<Hat[]>;
  createHat(hat: InsertHat): Promise<Hat>;
  
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private hats: Map<string, Hat>;
  private users: Map<string, User>;

  constructor() {
    this.hats = new Map();
    this.users = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed with premium hat inventory
    const sampleHats: InsertHat[] = [
      {
        name: "Heritage Fedora",
        description: "Classic wool felt fedora with leather band. Handcrafted using traditional techniques passed down through generations.",
        price: "285.00",
        category: "fedora",
        materials: ["Premium Wool Felt", "Genuine Leather Band", "Cotton Lining"],
        colors: ["Brown", "Black", "Charcoal"],
        sizes: ["Small (7 - 7 1/8)", "Medium (7 1/4 - 7 3/8)", "Large (7 1/2 - 7 5/8)", "X-Large (7 3/4 - 7 7/8)"],
        imageUrl: "https://images.unsplash.com/photo-1566847438217-76e82d383f84?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [
          "https://images.unsplash.com/photo-1521369909029-2afed882baee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
        ],
        inStock: 15,
        featured: 1
      },
      {
        name: "Summer Panama",
        description: "Handwoven straw panama with grosgrain ribbon. Lightweight and breathable for warm weather elegance.",
        price: "345.00",
        category: "panama",
        materials: ["Ecuadorian Toquilla Straw", "Grosgrain Ribbon", "Natural Fiber Lining"],
        colors: ["Natural", "White", "Light Brown"],
        sizes: ["Small (7 - 7 1/8)", "Medium (7 1/4 - 7 3/8)", "Large (7 1/2 - 7 5/8)", "X-Large (7 3/4 - 7 7/8)"],
        imageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [],
        inStock: 12,
        featured: 0
      },
      {
        name: "Merino Wool Beanie",
        description: "Premium merino wool with cashmere blend. Ultra-soft and temperature regulating for ultimate comfort.",
        price: "125.00",
        category: "beanie",
        materials: ["Merino Wool", "Cashmere Blend", "Organic Cotton Interior"],
        colors: ["Charcoal", "Navy", "Cream", "Forest Green"],
        sizes: ["One Size"],
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [],
        inStock: 25,
        featured: 0
      },
      {
        name: "Leather Baseball Cap",
        description: "Full-grain leather with adjustable strap. Combines classic American style with premium European craftsmanship.",
        price: "195.00",
        category: "cap",
        materials: ["Full-Grain Leather", "Cotton Lining", "Brass Hardware"],
        colors: ["Brown", "Black", "Tan"],
        sizes: ["Small", "Medium", "Large", "X-Large"],
        imageUrl: "https://images.unsplash.com/photo-1576620338398-b0ea4eea7d9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [],
        inStock: 18,
        featured: 0
      },
      {
        name: "Wide Brim Fedora",
        description: "Elegant black felt with wide protective brim. Perfect for sophisticated occasions and sun protection.",
        price: "315.00",
        category: "fedora",
        materials: ["Premium Felt", "Silk Lining", "Leather Sweatband"],
        colors: ["Black", "Charcoal", "Burgundy"],
        sizes: ["Small (7 - 7 1/8)", "Medium (7 1/4 - 7 3/8)", "Large (7 1/2 - 7 5/8)", "X-Large (7 3/4 - 7 7/8)"],
        imageUrl: "https://images.unsplash.com/photo-1580987018727-43d98c2dcfb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [],
        inStock: 8,
        featured: 0
      },
      {
        name: "Classic Panama",
        description: "Traditional Ecuadorian toquilla straw weave. The epitome of summer elegance and refined craftsmanship.",
        price: "425.00",
        category: "panama",
        materials: ["Hand-woven Toquilla Straw", "Silk Band", "Premium Lining"],
        colors: ["Natural", "Ivory"],
        sizes: ["Small (7 - 7 1/8)", "Medium (7 1/4 - 7 3/8)", "Large (7 1/2 - 7 5/8)", "X-Large (7 3/4 - 7 7/8)"],
        imageUrl: "https://images.unsplash.com/photo-1541993071324-5bb7a1b4e4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [],
        inStock: 6,
        featured: 1
      },
      {
        name: "Cable Knit Beanie",
        description: "Hand-knitted alpaca wool with cable pattern. Luxurious warmth meets timeless design.",
        price: "155.00",
        category: "beanie",
        materials: ["Alpaca Wool", "Organic Cotton", "Bamboo Fiber"],
        colors: ["Cream", "Grey", "Rust", "Navy"],
        sizes: ["One Size"],
        imageUrl: "https://images.unsplash.com/photo-1611336307864-695ab21f5c6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [],
        inStock: 20,
        featured: 0
      },
      {
        name: "Canvas Sports Cap",
        description: "Durable canvas with premium cotton lining. Modern functionality meets classic design.",
        price: "145.00",
        category: "cap",
        materials: ["Heavy-duty Canvas", "Cotton Lining", "Leather Strap"],
        colors: ["Navy", "Khaki", "Olive", "Black"],
        sizes: ["Small", "Medium", "Large", "X-Large"],
        imageUrl: "https://images.unsplash.com/photo-1556306831-8af4b6f61e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        additionalImages: [],
        inStock: 22,
        featured: 0
      }
    ];

    sampleHats.forEach(hat => {
      const id = randomUUID();
      this.hats.set(id, { ...hat, id } as Hat);
    });
  }

  // Hat operations
  async getAllHats(): Promise<Hat[]> {
    return Array.from(this.hats.values());
  }

  async getHat(id: string): Promise<Hat | undefined> {
    return this.hats.get(id);
  }

  async getHatsByCategory(category: string): Promise<Hat[]> {
    return Array.from(this.hats.values()).filter(hat => hat.category === category);
  }

  async getFeaturedHats(): Promise<Hat[]> {
    return Array.from(this.hats.values()).filter(hat => hat.featured === 1);
  }

  async searchHats(query: string): Promise<Hat[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.hats.values()).filter(hat => 
      hat.name.toLowerCase().includes(searchTerm) ||
      hat.description.toLowerCase().includes(searchTerm) ||
      hat.category.toLowerCase().includes(searchTerm) ||
      hat.materials.some(material => material.toLowerCase().includes(searchTerm))
    );
  }

  async createHat(insertHat: InsertHat): Promise<Hat> {
    const id = randomUUID();
    const hat: Hat = { ...insertHat, id } as Hat;
    this.hats.set(id, hat);
    return hat;
  }

  // User operations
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
}

export const storage = new MemStorage();
