import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function TodayEvents() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["/api/events/today"],
  });

  if (isLoading) {
    return (
      <Card className="border border-gray-200">
        <CardHeader>
          <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-3 bg-gray-100 rounded-lg animate-pulse">
                <div className="h-12 bg-gray-200 rounded"></div>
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
        <h2 className="text-lg font-semibold text-gray-900">Agenda de Hoje</h2>
      </CardHeader>
      <CardContent className="p-6">
        {!events || (events as any[]).length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Nenhum evento hoje</p>
          </div>
        ) : (
          <div className="space-y-4">
            {(events as any[]).map((event: any, index: number) => {
              const colors = [
                "bg-blue-50 border-l-primary",
                "bg-orange-50 border-l-warning", 
                "bg-gray-50 border-l-gray-400"
              ];
              const dotColors = [
                "bg-primary",
                "bg-warning",
                "bg-gray-400"
              ];
              
              return (
                <div
                  key={event.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg border-l-4 ${colors[index % colors.length]}`}
                  data-testid={`event-${event.id}`}
                >
                  <div className={`w-3 h-3 rounded-full ${dotColors[index % dotColors.length]}`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{event.title}</p>
                    <p className="text-gray-600 text-xs">
                      {format(new Date(event.startTime), "HH:mm", { locale: ptBR })} - {" "}
                      {format(new Date(event.endTime), "HH:mm", { locale: ptBR })}
                      {event.location && ` | ${event.location}`}
                    </p>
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
