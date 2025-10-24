import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUp, Paperclip, Plus, Zap, ChevronDown } from "lucide-react";

const ChatInterface = () => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      console.log("Sending message:", message);
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative bg-muted/20 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Giga to create a landing page for my..."
          className="w-full min-h-[80px] resize-none border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus-visible:ring-0 text-base px-6 py-6 pr-16"
        />
        
        <div className="absolute bottom-4 left-4 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground p-0"
          >
            <Plus className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="h-8 flex items-center gap-2 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground px-3"
          >
            <Paperclip className="h-4 w-4" />
            <span className="text-sm">Attach</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="h-8 flex items-center gap-2 rounded-full bg-green-500/20 hover:bg-green-500/30 text-green-400 hover:text-green-300 px-3"
          >
            <Zap className="h-4 w-4" />
            <span className="text-sm">Supabase</span>
            <ChevronDown className="h-3 w-3" />
          </Button>
        </div>
        
        <Button
          onClick={handleSend}
          disabled={!message.trim()}
          size="sm"
          className="absolute bottom-4 right-4 h-8 w-8 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground disabled:opacity-50 p-0"
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default ChatInterface;