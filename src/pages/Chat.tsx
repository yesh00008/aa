import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUp, Plus, User, Sparkles, Paperclip, Mic, Image, FileText, Camera, MoreHorizontal, Bot } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import ModelSelector from "@/components/ModelSelector";
import MessageRenderer from "@/components/MessageRenderer";
import ThemeGenerator from "@/components/ThemeGenerator";
import BackendStatus from "@/components/BackendStatus";
import { AIService } from "@/lib/aiService";
import { getModelById } from "@/lib/models";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  model?: string;
  usage?: {
    tokens: number;
    cost?: number;
  };
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedModel, setSelectedModel] = useState("gpt-3.5-turbo");
  const [backendConnected, setBackendConnected] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  
  const aiService = AIService.getInstance();

  const handleSend = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage("");
    setIsLoading(true);

    try {
      // Generate AI response using selected model
      const response = await aiService.generateResponse(selectedModel, currentInput);
      
      if (response.success && response.response) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: response.response,
          sender: "ai",
          timestamp: new Date(),
          model: selectedModel,
          usage: response.usage
        };
        setMessages(prev => [...prev, aiMessage]);
        
        // Show usage info if available
        if (response.usage) {
          toast({
            title: "Response generated",
            description: `Tokens used: ${response.usage.tokens}${response.usage.cost ? ` • Cost: $${response.usage.cost}` : ''}`,
          });
        }
      } else {
        throw new Error(response.error || "Failed to generate response");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate response",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileAttach = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = () => {
    imageInputRef.current?.click();
  };

  const handleCameraCapture = () => {
    cameraInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = event.target.files?.[0];
    if (file) {
      toast({
        title: "File selected",
        description: `${type}: ${file.name}`,
      });
    }
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      toast({
        title: "Voice input started",
        description: "Speak now... (simulated)",
      });
      // Simulate voice input
      setTimeout(() => {
        setIsListening(false);
        setInputMessage("Hello, this is a voice message!");
      }, 2000);
    } else {
      toast({
        title: "Voice input stopped",
        description: "Recording ended",
      });
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-white relative overflow-hidden dark:from-slate-900 dark:to-slate-800">
      {/* Sidebar */}
      <div className="w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200/50 flex flex-col relative z-10 dark:bg-slate-900/80 dark:border-slate-700/50">
        {/* Header */}
        <div className="p-4 border-b border-slate-200/50 dark:border-slate-600/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Sparkles className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                <div className="absolute inset-0 h-8 w-8 text-purple-600 dark:text-purple-400 animate-pulse" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Giga
              </span>
            </div>
            
            {/* Controls */}
            <div className="flex items-center gap-3">
              <BackendStatus onStatusChange={setBackendConnected} />
              
              {/* Debug Test Button */}
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  console.log('🧪 Testing backend directly...');
                  try {
                    const response = await fetch('http://localhost:5000/api/chat', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ prompt: 'Test', model: 'deepseek-v3' })
                    });
                    const data = await response.json();
                    console.log('✅ Direct test result:', data);
                    toast({
                      title: "Backend Test",
                      description: `Status: ${response.status} - Response: ${data.response?.substring(0, 50)}...`,
                    });
                  } catch (error) {
                    console.error('❌ Direct test failed:', error);
                    toast({
                      title: "Backend Test Failed",
                      description: error.message,
                      variant: "destructive"
                    });
                  }
                }}
                className="text-xs px-2 py-1 h-6"
              >
                Test
              </Button>
              
              <ThemeGenerator />
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-600" />
              <ModelSelector 
                selectedModel={selectedModel} 
                onModelChange={setSelectedModel} 
              />
            </div>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <Button
            onClick={() => setMessages([])}
            className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 justify-start gap-3 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-600 dark:text-slate-300 dark:hover:text-white"
          >
            <Plus className="h-4 w-4" />
            New chat
          </Button>
        </div>

        {/* Chat History */}
        <div className="flex-1 p-4">
          <div className="text-slate-500 text-sm mb-2 dark:text-slate-400">Recent</div>
          {/* Placeholder for chat history */}
          <div className="space-y-2">
            {messages.length > 0 && (
              <div className="text-slate-600 text-sm p-2 rounded-lg bg-slate-100 border border-slate-200 truncate dark:bg-slate-800 dark:border-slate-600 dark:text-slate-300">
                {messages[0]?.content.slice(0, 30)}...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            // Welcome Screen
            <div className="h-full flex items-center justify-center">
              <div className="text-center max-w-2xl mx-auto px-4">
                <div className="mb-8">
                  <Sparkles className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                  <h1 className="text-4xl font-bold text-slate-900 mb-4 dark:text-white">
                    How can I help you today?
                  </h1>
                  <p className="text-slate-600 text-lg dark:text-slate-300 mb-6">
                    I can help you with coding, research, multilingual tasks, and much more!
                  </p>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Currently using: <span className="font-medium text-purple-600 dark:text-purple-400">
                      {getModelById(selectedModel)?.name || 'Unknown Model'}
                    </span>
                    {backendConnected && (
                      <span className="ml-2 text-green-600 dark:text-green-400">• Python Backend</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Messages List
            <div className="max-w-4xl mx-auto w-full px-4 py-8">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`mb-8 flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex gap-4 max-w-[80%] ${
                      message.sender === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === "user"
                          ? "bg-purple-600"
                          : "bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:border-slate-600"
                      }`}
                    >
                      {message.sender === "user" ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div className="flex-1">
                      <div
                        className={`rounded-2xl ${
                          message.sender === "user"
                            ? "bg-purple-600 text-white ml-auto max-w-[80%] p-4"
                            : "bg-slate-100 border border-slate-200 text-slate-900 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100 p-4"
                        }`}
                      >
                        {message.sender === "user" ? (
                          <div className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </div>
                        ) : (
                          <MessageRenderer 
                            content={message.content} 
                            model={getModelById(message.model || '')?.name}
                          />
                        )}
                        
                        {/* Message metadata */}
                        {message.sender === "ai" && message.model && (
                          <div className="mt-3 pt-3 border-t border-slate-200/50 dark:border-slate-600/50">
                            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                              <span>Generated by {getModelById(message.model)?.name}</span>
                              {message.usage && (
                                <span>{message.usage.tokens} tokens</span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="mb-8 flex justify-start">
                  <div className="flex gap-4 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0 dark:bg-slate-800 dark:border-slate-600">
                      <Bot className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:border-slate-600">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce dark:bg-slate-500"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100 dark:bg-slate-500"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200 dark:bg-slate-500"></div>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                        {getModelById(selectedModel)?.name} is thinking...
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-slate-200/50 bg-white/80 backdrop-blur-xl relative z-10 dark:border-slate-700/50 dark:bg-slate-900/80">
          <div className="max-w-4xl mx-auto p-4">
            <div className="relative bg-white backdrop-blur-xl rounded-3xl border border-slate-200 shadow-lg dark:bg-slate-800 dark:border-slate-600">
              <Textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message Giga..."
                className="w-full min-h-[120px] resize-none border-0 bg-transparent text-slate-900 placeholder:text-slate-500 focus-visible:ring-0 text-base px-6 py-6 pr-16 pb-16 dark:text-white dark:placeholder:text-slate-400"
              />
              
              {/* Bottom Controls */}
              <div className="absolute bottom-4 left-4 right-16 flex items-center justify-between">
                {/* Left side controls */}
                <div className="flex items-center gap-2">
                  {/* Attach Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleFileAttach}
                    className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 p-0 border border-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:hover:text-white dark:border-slate-600"
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, "File")}
                    accept=".pdf,.doc,.docx,.txt"
                  />
                  
                  {/* Image Upload */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleImageUpload}
                    className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 p-0 border border-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:hover:text-white dark:border-slate-600"
                  >
                    <Image className="h-4 w-4" />
                  </Button>
                  <input
                    ref={imageInputRef}
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, "Image")}
                    accept="image/*"
                  />
                  
                  {/* More Options */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 p-0 border border-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:hover:text-white dark:border-slate-600"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                  
                  {/* Camera */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCameraCapture}
                    className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 p-0 border border-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:hover:text-white dark:border-slate-600"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                  <input
                    ref={cameraInputRef}
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, "Camera")}
                    accept="image/*"
                    capture="environment"
                  />
                </div>
                
                {/* Right side controls */}
                <div className="flex items-center gap-2">
                  {/* Voice Input */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleVoiceInput}
                    className={`h-8 w-8 rounded-full p-0 border transition-all ${
                      isListening 
                        ? "bg-red-100 hover:bg-red-200 text-red-600 border-red-200 animate-pulse dark:bg-red-900/30 dark:hover:bg-red-800/40 dark:text-red-400 dark:border-red-700"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:hover:text-white dark:border-slate-600"
                    }`}
                  >
                    <Mic className="h-4 w-4" />
                  </Button>
                  
                  {/* Character count indicator (optional) */}
                  {inputMessage.length > 0 && (
                    <span className="text-xs text-slate-400 px-2 dark:text-slate-500">
                      {inputMessage.length}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Send Button */}
              <Button
                onClick={handleSend}
                disabled={!inputMessage.trim() || isLoading}
                size="sm"
                className="absolute bottom-4 right-4 h-8 w-8 rounded-full bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50 p-0 border-0 shadow-lg disabled:cursor-not-allowed"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Bottom disclaimer text like ChatGPT */}
            <div className="text-center mt-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Giga can make mistakes. Check important info.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Background Orbs */}
      <div className="fixed top-20 left-20 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-blue-500/5 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="fixed bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-blue-500/5 to-purple-500/10 rounded-full blur-3xl animate-pulse delay-700 pointer-events-none" />
    </div>
  );
};

export default Chat;