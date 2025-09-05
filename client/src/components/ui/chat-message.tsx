import { type Message } from "@shared/schema";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === "user";
  
  return (
    <div className={`message-bubble flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-primary' : 'bg-secondary'
      }`}>
        {isUser ? (
          <User className="text-white w-4 h-4" data-testid="user-icon" />
        ) : (
          <Bot className="text-white w-4 h-4" data-testid="bot-icon" />
        )}
      </div>
      <div className={`rounded-2xl px-4 py-3 max-w-xs ${
        isUser 
          ? 'bg-primary text-primary-foreground' 
          : 'bg-card border border-border text-card-foreground'
      }`}>
        <p className="text-sm" data-testid="message-content">{message.content}</p>
        {message.isVoiceInput && (
          <div className="mt-1 flex items-center gap-1">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-xs opacity-75">Voice</span>
          </div>
        )}
      </div>
    </div>
  );
}
