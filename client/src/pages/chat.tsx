import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { type Message } from "@shared/schema";
import { ChatMessage } from "@/components/ui/chat-message";
import { VoiceInputButton } from "@/components/ui/voice-input";
import { LanguageSelector } from "@/components/ui/language-selector";
import { DiscoveryPopup } from "@/components/ui/discovery-popup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Plus, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function Chat() {
  const [messageInput, setMessageInput] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [showDiscovery, setShowDiscovery] = useState(true);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: messages = [], isLoading, isFetching } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
    refetchInterval: 800, // Poll every 800ms for real-time updates
    refetchIntervalInBackground: true, // Keep polling even when tab is inactive
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: { content: string; sender: string; language: string; isVoiceInput: boolean }) => {
      const response = await apiRequest("POST", "/api/messages", messageData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      setMessageInput("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = async (content: string, isVoiceInput: boolean = false) => {
    if (!content.trim()) return;
    
    await sendMessageMutation.mutateAsync({
      content: content.trim(),
      sender: "user",
      language: selectedLanguage,
      isVoiceInput,
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && messageInput.trim()) {
      e.preventDefault();
      handleSendMessage(messageInput);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    // Always show discovery popup for demonstration
    // const hasSeenDiscovery = localStorage.getItem("hasSeenVoiceDiscovery");
    // if (hasSeenDiscovery) {
    //   setShowDiscovery(false);
    // }
    
    // Load saved language preference
    const savedLanguage = localStorage.getItem("selectedLanguage");
    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
    }
  }, []);

  const handleDiscoveryClose = (tryVoice: boolean = false) => {
    setShowDiscovery(false);
    localStorage.setItem("hasSeenVoiceDiscovery", "true");
    if (tryVoice) {
      // Set Hindi as the language and trigger voice input
      setSelectedLanguage("hi");
      localStorage.setItem("selectedLanguage", "hi");
      // Trigger voice input after a small delay
      setTimeout(() => {
        const voiceButton = document.querySelector('[data-testid="button-voice"]') as HTMLButtonElement;
        if (voiceButton) {
          voiceButton.click();
        }
      }, 100);
    }
  };

  return (
    <div className="w-full max-w-full sm:max-w-md mx-auto bg-background min-h-screen shadow-lg relative">
      {/* Discovery Popup */}
      {showDiscovery && (
        <DiscoveryPopup 
          onClose={handleDiscoveryClose}
          data-testid="discovery-popup"
        />
      )}

      {/* Header */}
      <header className="bg-background border-b border-border px-4 py-3 flex items-center justify-between sticky top-0 z-40 w-full">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Bot className="text-white w-4 h-4" data-testid="bot-icon" />
          </div>
          <h1 className="text-lg font-semibold text-foreground" data-testid="app-title">ChatGPT</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            className="px-3 py-1.5 bg-primary text-primary-foreground rounded-full text-sm font-medium"
            data-testid="button-plus-subscription"
          >
            <Plus className="w-4 h-4 mr-1" />
            Plus
          </Button>
          
          <LanguageSelector 
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
            data-testid="language-selector"
          />
        </div>
      </header>

      {/* Chat Container */}
      <div 
        ref={chatContainerRef}
        className="chat-container px-4 py-4 space-y-4 pb-24"
        style={{ height: "calc(100vh - 140px)", overflowY: "auto" }}
        data-testid="chat-container"
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : messages.length === 0 ? (
          <ChatMessage
            message={{
              id: "welcome",
              content: "Hello! I'm now optimized for regional languages. Try asking me something using voice input!",
              sender: "assistant",
              language: "en",
              isVoiceInput: false,
              createdAt: new Date(),
            }}
            data-testid="welcome-message"
          />
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage 
                key={message.id} 
                message={message}
                data-testid={`message-${message.id}`}
              />
            ))}
            {/* Show thinking indicator while waiting for AI response */}
            {isFetching && messages.length > 0 && messages[messages.length - 1]?.sender === 'user' && (
              <div className="flex items-center gap-2 py-3 px-4 bg-muted rounded-lg">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-200"></div>
                </div>
                <span className="text-sm text-muted-foreground">ChatGPT is thinking...</span>
              </div>
            )}
          </>
        )}
      </div>


      {/* Input Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-30 w-full">
        <div className="w-full max-w-full sm:max-w-md mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <Input
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Message ChatGPT..."
                className="w-full py-3 pl-4 pr-20 bg-input border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-testid="input-message"
              />
              {/* Voice Input Button */}
              <VoiceInputButton
                selectedLanguage={selectedLanguage}
                onTranscriptionComplete={handleSendMessage}
              />
            </div>
            <Button
              onClick={() => handleSendMessage(messageInput)}
              disabled={!messageInput.trim() || sendMessageMutation.isPending}
              className="p-3 bg-primary text-primary-foreground rounded-full disabled:bg-muted disabled:text-muted-foreground"
              data-testid="button-send"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
