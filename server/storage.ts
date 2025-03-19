import { 
  User, InsertUser, 
  HealthCategory, InsertHealthCategory,
  HealthInsight, InsertHealthInsight,
  ChatMessage, InsertChatMessage
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, userData: Partial<User>): Promise<User | undefined>;
  
  // Health category operations
  getHealthCategories(): Promise<HealthCategory[]>;
  getHealthCategory(id: number): Promise<HealthCategory | undefined>;
  createHealthCategory(category: InsertHealthCategory): Promise<HealthCategory>;
  
  // Health insight operations
  getHealthInsightsByUserId(userId: number): Promise<HealthInsight[]>;
  createHealthInsight(insight: InsertHealthInsight): Promise<HealthInsight>;
  
  // Chat message operations
  getChatMessagesByUserId(userId: number, limit?: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private healthCategories: Map<number, HealthCategory>;
  private healthInsights: Map<number, HealthInsight>;
  private chatMessages: Map<number, ChatMessage>;
  
  private currentUserId: number;
  private currentCategoryId: number;
  private currentInsightId: number;
  private currentMessageId: number;

  constructor() {
    this.users = new Map();
    this.healthCategories = new Map();
    this.healthInsights = new Map();
    this.chatMessages = new Map();
    
    this.currentUserId = 1;
    this.currentCategoryId = 1;
    this.currentInsightId = 1;
    this.currentMessageId = 1;
    
    // Initialize with default health categories
    this.initializeHealthCategories();
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser, 
      id, 
      profileCompletion: 50,
      age: insertUser.age ?? null,
      profileImage: insertUser.profileImage ?? null
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User | undefined> {
    const existingUser = this.users.get(id);
    if (!existingUser) return undefined;

    const updatedUser: User = { ...existingUser, ...userData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Health category operations
  async getHealthCategories(): Promise<HealthCategory[]> {
    return Array.from(this.healthCategories.values());
  }

  async getHealthCategory(id: number): Promise<HealthCategory | undefined> {
    return this.healthCategories.get(id);
  }

  async createHealthCategory(category: InsertHealthCategory): Promise<HealthCategory> {
    const id = this.currentCategoryId++;
    const newCategory: HealthCategory = { ...category, id };
    this.healthCategories.set(id, newCategory);
    return newCategory;
  }

  // Health insight operations
  async getHealthInsightsByUserId(userId: number): Promise<HealthInsight[]> {
    return Array.from(this.healthInsights.values())
      .filter((insight) => insight.userId === userId)
      .sort((a, b) => (b.createdAt as Date).getTime() - (a.createdAt as Date).getTime());
  }

  async createHealthInsight(insight: InsertHealthInsight): Promise<HealthInsight> {
    const id = this.currentInsightId++;
    const newInsight: HealthInsight = { 
      ...insight, 
      id,
      createdAt: new Date() 
    };
    this.healthInsights.set(id, newInsight);
    return newInsight;
  }

  // Chat message operations
  async getChatMessagesByUserId(userId: number, limit?: number): Promise<ChatMessage[]> {
    const messages = Array.from(this.chatMessages.values())
      .filter((message) => message.userId === userId)
      .sort((a, b) => (a.timestamp as Date).getTime() - (b.timestamp as Date).getTime());
    
    return limit ? messages.slice(-limit) : messages;
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = this.currentMessageId++;
    const newMessage: ChatMessage = { 
      ...message, 
      id,
      timestamp: new Date(),
      metadata: message.metadata ?? {}
    };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }

  // Initialize default health categories
  private initializeHealthCategories(): void {
    const defaultCategories: InsertHealthCategory[] = [
      { name: "General Health", icon: "user" },
      { name: "Cardiovascular", icon: "heart" },
      { name: "Mental Wellness", icon: "message-square" },
      { name: "Nutrition", icon: "zap" },
      { name: "Medications", icon: "clipboard" }
    ];

    defaultCategories.forEach(category => {
      const id = this.currentCategoryId++;
      this.healthCategories.set(id, { ...category, id });
    });
  }
}

export const storage = new MemStorage();
