import { User, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatBubbleProps {
  sender: 'user' | 'ai';
  message: string;
  timestamp?: string;
  isTyping?: boolean;
}

export function ChatBubble({ sender, message, timestamp, isTyping }: ChatBubbleProps) {
  const isUser = sender === 'user';

  return (
    <div className={cn("flex w-full gap-3 mb-4", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary flex-shrink-0 mt-1">
          <Bot size={16} />
        </div>
      )}
      
      <div className={cn("flex flex-col max-w-[80%]", isUser ? "items-end" : "items-start")}>
        <div 
          className={cn(
            "px-4 py-3 rounded-2xl",
            isUser 
              ? "bg-primary text-primary-foreground rounded-tr-sm" 
              : "bg-secondary/50 text-foreground rounded-tl-sm border border-secondary/20"
          )}
        >
          {isTyping ? (
            <div className="flex items-center gap-1 h-5 px-1">
              <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
          )}
        </div>
        {timestamp && !isTyping && (
          <span className="text-[10px] text-muted-foreground mt-1 px-1">
            {timestamp}
          </span>
        )}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary font-semibold text-xs flex-shrink-0 mt-1">
          <User size={16} />
        </div>
      )}
    </div>
  );
}
