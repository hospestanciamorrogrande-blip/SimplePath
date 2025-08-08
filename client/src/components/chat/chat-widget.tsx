import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageCircle, Send, X, Users, Minimize2, Maximize2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Buscar mensagens do chat
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["/api/chat/messages"],
    refetchInterval: 3000, // Atualizar a cada 3 segundos
    enabled: isOpen,
  });

  // Buscar usuários online (simulado)
  const { data: onlineUsers = [] } = useQuery({
    queryKey: ["/api/users/online"],
    refetchInterval: 10000, // Atualizar a cada 10 segundos
    enabled: isOpen,
  });

  // Mutação para enviar mensagem
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", "/api/chat/messages", { content });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
      setMessage("");
      scrollToBottom();
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao enviar mensagem",
        description: error.message || "Tente novamente",
        variant: "destructive",
      });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !sendMessageMutation.isPending) {
      sendMessageMutation.mutate(message.trim());
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "diretor": return "bg-purple-100 text-purple-700";
      case "admin": return "bg-blue-100 text-blue-700";
      case "psicologo": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const unreadCount = 3; // Simulado - seria calculado baseado nas mensagens não lidas

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="relative h-14 w-14 rounded-full bg-primary hover:bg-blue-700 shadow-lg transition-all duration-200 hover:scale-105"
          data-testid="button-open-chat"
        >
          <MessageCircle className="h-6 w-6 text-white" />
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
              {unreadCount}
            </span>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-96 shadow-xl border transition-all duration-300 ${isMinimized ? 'h-16' : 'h-[500px]'}`}>
        <CardHeader className="p-4 bg-primary text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <div>
                <h3 className="font-semibold">Chat da Equipe</h3>
                <p className="text-xs text-blue-100">
                  {onlineUsers.length || 5} pessoas online
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-blue-600 h-8 w-8 p-0"
                data-testid="button-minimize-chat"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-blue-600 h-8 w-8 p-0"
                data-testid="button-close-chat"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[436px]">
            {/* Lista de usuários online */}
            <div className="p-3 border-b bg-gray-50">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Online agora</span>
              </div>
              <div className="flex space-x-2 overflow-x-auto">
                {['Admin', 'João Silva', 'Maria Santos', 'Carlos Lima', 'Ana Costa'].map((name, index) => (
                  <div key={index} className="flex flex-col items-center min-w-[50px]">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://images.unsplash.com/photo-150700321${index + 1}?w=32&h=32&fit=crop&crop=face`} />
                      <AvatarFallback className="text-xs">{getInitials(name)}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-600 truncate w-12 text-center mt-1">
                      {name.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Área de mensagens */}
            <ScrollArea className="flex-1 p-4">
              {isLoading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="text-sm text-gray-500">Carregando mensagens...</div>
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-center">
                  <MessageCircle className="h-8 w-8 text-gray-300 mb-2" />
                  <p className="text-sm text-gray-500">Seja o primeiro a enviar uma mensagem!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg: any) => {
                    const isOwnMessage = msg.senderId === user?.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex space-x-2 max-w-[80%] ${isOwnMessage ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          {!isOwnMessage && (
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="text-xs">
                                {getInitials(msg.sender?.name || 'U')}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <div className={`rounded-lg p-3 ${isOwnMessage ? 'bg-primary text-white' : 'bg-gray-100'}`}>
                            {!isOwnMessage && (
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-xs font-medium">{msg.sender?.name}</span>
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${getRoleColor(msg.sender?.role || '')}`}>
                                  {msg.sender?.role === 'diretor' ? 'Dir' : 
                                   msg.sender?.role === 'admin' ? 'Adm' : 'Psi'}
                                </span>
                              </div>
                            )}
                            <p className="text-sm">{msg.content}</p>
                            <span className={`text-xs ${isOwnMessage ? 'text-blue-100' : 'text-gray-500'} mt-1 block`}>
                              {format(new Date(msg.createdAt), "HH:mm", { locale: ptBR })}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </ScrollArea>

            {/* Campo de envio de mensagem */}
            <div className="p-4 border-t">
              <form onSubmit={handleSendMessage} className="flex space-x-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Digite sua mensagem..."
                  disabled={sendMessageMutation.isPending}
                  data-testid="input-chat-message"
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={!message.trim() || sendMessageMutation.isPending}
                  data-testid="button-send-message"
                  className="px-3"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}