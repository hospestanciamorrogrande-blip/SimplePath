import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Megaphone, FileText, Calendar, Users } from "lucide-react";

export default function StatsCards() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/stats"],
  });

  const cards = [
    {
      title: "Comunicados Novos",
      value: (stats as any)?.newAnnouncements || 0,
      icon: Megaphone,
      color: "bg-blue-100 text-primary",
      change: "+2 hoje",
      changeColor: "text-success",
    },
    {
      title: "Documentos",
      value: (stats as any)?.documents || 0,
      icon: FileText,
      color: "bg-green-100 text-success",
      change: "5 adicionados",
      changeColor: "text-success",
    },
    {
      title: "Eventos Hoje",
      value: (stats as any)?.todayEvents || 0,
      icon: Calendar,
      color: "bg-orange-100 text-warning",
      change: "Reunião às 14:00",
      changeColor: "text-warning",
    },
    {
      title: "Usuários Online",
      value: (stats as any)?.onlineUsers || 0,
      icon: Users,
      color: "bg-purple-100 text-purple-600",
      change: "Todos conectados",
      changeColor: "text-success",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-16 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid={`stat-${card.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {card.value}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${card.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={`font-medium ${card.changeColor}`}>{card.change}</span>
                {index === 0 && <span className="text-gray-500 ml-2">desde ontem</span>}
                {index === 1 && <span className="text-gray-500 ml-2">esta semana</span>}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
