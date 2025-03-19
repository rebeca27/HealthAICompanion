import { useRef, useEffect } from "react";
import { useChat } from "@/context/ChatContext";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

export default function ChatInterface() {
  const { messages, isTyping } = useChat();
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="flex-grow flex flex-col bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">AI Health Assistant</h2>
          <div className="flex items-center">
            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1.5"></span>
              Online
            </span>
          </div>
        </div>
      </div>
      
      <div 
        ref={chatContainerRef}
        className="flex-grow overflow-y-auto p-4 chat-container"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#c2cfe0 #f1f1f1'
        }}
      >
        {/* Render all messages */}
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        
        {/* Typing indicator */}
        {isTyping && (
          <div className="flex mb-6 typing-indicator">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="ml-3">
              <div className="bg-neutral-lightest rounded-lg p-4 shadow-sm inline-flex items-center">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-neutral-dark rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-neutral-dark rounded-full animate-bounce" style={{ animationDelay: '100ms' }}></div>
                  <div className="w-2 h-2 bg-neutral-dark rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <ChatInput />
    </div>
  );
}
