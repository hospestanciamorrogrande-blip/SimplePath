import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Megaphone, AlertTriangle, PartyPopper } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function AnnouncementsSection() {
  const { data: announcements, isLoading } = useQuery({
    queryKey: ["/api/announcements"],
  });

  const getAnnouncementIcon = (priority: string) => {
    switch (priority) {
      case "urgent":
        return AlertTriangle;
      case "important":
        return AlertTriangle;
      default:
        return Megaphone;
    }
  };

  const getAnnouncementColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-error";
      case "important":
        return "bg-warning";
      default:
        return "bg-primary";
    }
  };

  const getBadgeColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-error text-white";
      case "important":
        return "bg-warning text-white";
      default:
        return "bg-success text-white";
    }
  };

  if (isLoading) {
    return (
      <Card className="border border-gray-200">
        <CardHeader>
          <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 border border-gray-200 rounded-lg animate-pulse">
                <div className="h-16 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200">
      <CardHeader className="border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Comunicados Recentes</h2>
          <a href="#comunicados" className="text-primary text-sm font-medium hover:text-blue-700">
            Ver todos
          </a>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {!announcements || (announcements as any[]).length === 0 ? (
          <div className="text-center py-8">
            <Megaphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Nenhum comunicado encontrado</p>
          </div>
        ) : (
          <div className="space-y-4">
            {(announcements as any[]).slice(0, 3).map((announcement: any) => {
              const Icon = getAnnouncementIcon(announcement.priority);
              return (
                <div
                  key={announcement.id}
                  className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  data-testid={`announcement-${announcement.id}`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getAnnouncementColor(announcement.priority)}`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 mb-1">{announcement.title}</h3>
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">{announcement.content}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>Por: {announcement.author?.name || "Sistema"}</span>
                      <span>
                        {announcement.createdAt && 
                          format(new Date(announcement.createdAt), "dd MMM, HH:mm", { locale: ptBR })
                        }
                      </span>
                      {announcement.priority !== "normal" && (
                        <span className={`inline-flex items-center px-2 py-1 rounded-full ${getBadgeColor(announcement.priority)}`}>
                          {announcement.priority === "urgent" ? "Urgente" : 
                           announcement.priority === "important" ? "Importante" : "Normal"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
