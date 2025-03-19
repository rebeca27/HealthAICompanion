import { formatDistanceToNow } from "date-fns";
import { ChatMessage as ChatMessageType } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";
import RecommendationCard from "./RecommendationCard";
import InfoCard from "./InfoCard";
import { AlertTriangle } from "lucide-react";

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const { user } = useUser();
  const isAI = message.sender === "ai";
  
  // Format timestamp to human-readable format (e.g., "2 minutes ago")
  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: 'numeric', 
    minute: '2-digit'
  });
  
  if (!user) return null;

  return (
    <div className={`flex mb-6 ${isAI ? "" : "justify-end"}`}>
      {isAI && (
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white">
          <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      )}

      <div className={`${isAI ? "ml-3" : "mr-3"} max-w-3xl`}>
        <div className={`${isAI ? "bg-neutral-lightest" : "bg-primary-light text-white"} rounded-lg p-4 shadow-sm`}>
          <div className={`text-sm`}>
            <p className={`${message.metadata?.recommendations?.length || message.metadata?.infoCards?.length ? "mb-3" : ""}`}>
              {message.content}
            </p>
            
            {/* Render recommendation cards if they exist */}
            {message.metadata?.recommendations?.map((recommendation, index) => (
              <RecommendationCard 
                key={index}
                title={recommendation.title}
                items={recommendation.items}
              />
            ))}
            
            {/* Render info cards if they exist */}
            {message.metadata?.infoCards?.map((infoCard, index) => (
              <InfoCard 
                key={index}
                title={infoCard.title}
                content={infoCard.content}
                items={infoCard.items}
                linkText={infoCard.linkText}
                linkUrl={infoCard.linkUrl}
              />
            ))}
            
            {/* Render disclaimer if it exists */}
            {message.metadata?.disclaimer && (
              <div className="bg-warning bg-opacity-10 border border-warning border-opacity-20 rounded-md p-3 text-xs mt-3">
                <p className="font-medium text-neutral-darkest flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  Important Medical Disclaimer:
                </p>
                <p className="text-neutral-darkest">{message.metadata.disclaimer}</p>
              </div>
            )}
          </div>
        </div>
        <div className={`mt-1 text-xs text-neutral-dark ${isAI ? "" : "text-right"}`}>
          {formattedTime}
        </div>
      </div>

      {!isAI && (
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-neutral-lightest overflow-hidden">
          <Avatar>
            <AvatarImage src={user.profileImage} alt={user.displayName} />
            <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>
      )}
    </div>
  );
}
