import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";
import { ChatMessage, ChatResponse } from "@/types";
import { WELCOME_MESSAGE } from "@/lib/constants";
import { useUser } from "./UserContext";
import { apiRequest } from "@/lib/queryClient";

interface ChatContextType {
  messages: ChatMessage[];
  sendMessage: (message: string) => Promise<void>;
  isTyping: boolean;
  clearMessages: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Initialize with welcome message
  useEffect(() => {
    if (user && messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: 0,
        userId: user.id,
        content: WELCOME_MESSAGE.content,
        sender: "ai",
        timestamp: new Date().toISOString(),
        metadata: {
          disclaimer: WELCOME_MESSAGE.disclaimer
        }
      };
      setMessages([welcomeMessage]);
    }
  }, [user, messages.length]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!user) return;

      try {
        // Add user message to state immediately for better UX
        const userMessage: ChatMessage = {
          id: Date.now(), // Temporary ID
          userId: user.id,
          content,
          sender: "user",
          timestamp: new Date().toISOString()
        };
        
        setMessages((prev) => [...prev, userMessage]);
        setIsTyping(true);

        // Send message to server
        const response = await apiRequest("POST", "/api/chat", {
          userId: user.id,
          content,
          sender: "user"
        });

        // Parse response
        const data: ChatResponse = await response.json();
        
        // Update messages with server-generated IDs
        setMessages((prev) => 
          prev.map(msg => 
            (msg.id === userMessage.id) ? data.userMessage : msg
          ).concat(data.aiMessage)
        );
      } catch (error) {
        console.error("Error sending message:", error);
        // Handle error and show appropriate message to user
      } finally {
        setIsTyping(false);
      }
    },
    [user]
  );

  const clearMessages = useCallback(() => {
    if (user) {
      const welcomeMessage: ChatMessage = {
        id: 0,
        userId: user.id,
        content: WELCOME_MESSAGE.content,
        sender: "ai",
        timestamp: new Date().toISOString(),
        metadata: {
          disclaimer: WELCOME_MESSAGE.disclaimer
        }
      };
      setMessages([welcomeMessage]);
    } else {
      setMessages([]);
    }
  }, [user]);

  return (
    <ChatContext.Provider value={{ messages, sendMessage, isTyping, clearMessages }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
}
