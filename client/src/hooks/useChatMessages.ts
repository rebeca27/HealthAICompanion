import { useEffect, useState } from "react";
import { ChatMessage } from "@/types";
import { useUser } from "@/context/UserContext";
import { apiRequest } from "@/lib/queryClient";

export function useChatMessages(limit?: number) {
  const { user } = useUser();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchMessages() {
      if (!user) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const queryParams = limit ? `?limit=${limit}` : '';
        const response = await apiRequest("GET", `/api/chat/${user.id}${queryParams}`);
        const data = await response.json();
        setMessages(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to fetch messages"));
        console.error("Error fetching messages:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMessages();
  }, [user, limit]);

  return { messages, loading, error };
}
