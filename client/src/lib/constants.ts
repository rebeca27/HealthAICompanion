import { User, HealthCategory, HealthInsight } from "../types";

// Default user for demo purposes
export const DEFAULT_USER: User = {
  id: 1,
  username: "alexjohnson",
  displayName: "Alex Johnson",
  age: 34,
  profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  profileCompletion: 80
};

// Default health categories
export const DEFAULT_HEALTH_CATEGORIES: HealthCategory[] = [
  { id: 1, name: "General Health", icon: "user" },
  { id: 2, name: "Cardiovascular", icon: "heart" },
  { id: 3, name: "Mental Wellness", icon: "message-square" },
  { id: 4, name: "Nutrition", icon: "zap" },
  { id: 5, name: "Medications", icon: "clipboard" }
];

// Default health insights
export const DEFAULT_HEALTH_INSIGHTS: HealthInsight[] = [
  {
    id: 1,
    userId: 1,
    message: "Blood pressure trending normal",
    type: "info",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 2,
    userId: 1,
    message: "Sleep pattern shows interruptions",
    type: "warning",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// AI welcome message
export const WELCOME_MESSAGE = {
  content: "Hello! I'm your HealthAssist AI advisor. I can help you with personalized health recommendations, answer medical questions, or discuss your health concerns. What would you like help with today?",
  disclaimer: "The information provided is for general guidance only and is not a substitute for professional medical advice. Always consult with a qualified healthcare provider for medical concerns."
};

// Medical disclaimer
export const MEDICAL_DISCLAIMER = "HealthAssist AI provides general information, not medical diagnosis. Always consult a healthcare professional for medical advice.";
