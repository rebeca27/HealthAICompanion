export interface User {
  id: number;
  username: string;
  displayName: string;
  age?: number;
  profileImage?: string;
  profileCompletion: number;
}

export interface HealthCategory {
  id: number;
  name: string;
  icon: string;
}

export interface HealthInsight {
  id: number;
  userId: number;
  message: string;
  type: string;
  createdAt: string;
}

export interface RecommendationItem {
  title: string;
  items: string[];
}

export interface InfoCardItem {
  title: string;
  content: string;
  items?: string[];
  linkText?: string;
  linkUrl?: string;
}

export interface MessageMetadata {
  recommendations?: RecommendationItem[];
  infoCards?: InfoCardItem[];
  disclaimer?: string;
}

export interface ChatMessage {
  id: number;
  userId: number;
  content: string;
  sender: 'user' | 'ai';
  timestamp: string;
  metadata?: MessageMetadata;
}

export interface ChatResponse {
  userMessage: ChatMessage;
  aiMessage: ChatMessage;
}
