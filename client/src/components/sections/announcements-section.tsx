import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Plus, Clock, AlertTriangle, Info } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface AnnouncementsSectionProps {
  onCreateClick: () => void;
}

export default function AnnouncementsSection({ onCreateClick }: AnnouncementsSectionProps) {
  const { data: announcements = [], isLoading } = useQuery({
    queryKey: ["/api/announcements"],
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "urgent": return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case "important": return <Info className="h-4 w-4 text-orange-500" />;
      default: return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-100 text-red-800";
      case "important": return "bg-orange-100 text-orange-800";
      default: return "bg-blue-100 text-blue-800";
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "urgent": return "Urgente";
      case "important": return "Importante";
      default: return "Normal";
    }
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <Megaphone className="h-5 w-5 text-blue-600" />
          <CardTitle className="text-lg">Comunicados</CardTitle>
        </div>
        <Button 
          onClick={onCreateClick}
          size="sm" 
          className="bg-blue-600 hover:bg-blue-700"
          data-testid="button-create-announcement"
        >
          <Plus className="h-4 w-4 mr-2" />
          Novo
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="text-sm text-gray-500">Carregando comunicados...</div>
          </div>
        ) : announcements.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-center">
            <Megaphone className="h-8 w-8 text-gray-300 mb-2" />
            <p className="text-sm text-gray-500">Nenhum comunicado disponível</p>
            <p className="text-xs text-gray-400">Clique em "Novo" para criar o primeiro</p>
          </div>
        ) : (
          announcements.slice(0, 5).map((announcement: any) => (
            <div
              key={announcement.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              data-testid={`announcement-${announcement.id}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getPriorityIcon(announcement.priority)}
                  <h4 className="font-semibold text-gray-900 flex-1">
                    {announcement.title}
                  </h4>
                </div>
                <Badge 
                  variant="secondary" 
                  className={getPriorityColor(announcement.priority)}
                >
                  {getPriorityLabel(announcement.priority)}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {announcement.content}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {format(new Date(announcement.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                </span>
                <span>Por: {announcement.author?.name || "Sistema"}</span>
              </div>
            </div>
          ))
        )}
        
        {announcements.length > 5 && (
          <div className="text-center pt-2">
            <Button variant="ghost" size="sm" className="text-blue-600">
              Ver todos os comunicados ({announcements.length})
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}