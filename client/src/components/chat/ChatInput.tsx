import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Paperclip, Smile, ArrowRight } from "lucide-react";
import { useChat } from "@/context/ChatContext";
import { MEDICAL_DISCLAIMER } from "@/lib/constants";

export default function ChatInput() {
  const { sendMessage } = useChat();
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim()) return;
    
    sendMessage(message);
    setMessage("");
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  return (
    <div className="border-t p-4">
      <form onSubmit={handleSubmit} className="flex items-end">
        <div className="flex-grow relative">
          <textarea 
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-neutral-light rounded-lg px-4 py-3 focus:outline-none focus:border-primary resize-none"
            placeholder="Type your health question..."
            rows={2}
          />
          <div className="absolute bottom-3 right-3 flex space-x-1">
            <button 
              type="button" 
              className="text-neutral-dark hover:text-primary"
              title="Attach file"
            >
              <Paperclip className="h-5 w-5" />
            </button>
            <button 
              type="button" 
              className="text-neutral-dark hover:text-primary"
              title="Insert emoji"
            >
              <Smile className="h-5 w-5" />
            </button>
          </div>
        </div>
        <Button 
          type="submit"
          className="ml-3 px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark"
        >
          <ArrowRight className="h-5 w-5" />
        </Button>
      </form>
      <div className="mt-2 text-xs text-neutral-dark text-center">
        {MEDICAL_DISCLAIMER}
      </div>
    </div>
  );
}
