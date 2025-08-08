import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Upload, Search, CalendarPlus, UserCog } from "lucide-react";

export default function QuickActions() {
  const actions = [
    { icon: Upload, label: "Upload", testId: "action-upload" },
    { icon: Search, label: "Buscar", testId: "action-search" },
    { icon: CalendarPlus, label: "Evento", testId: "action-event" },
    { icon: UserCog, label: "Perfil", testId: "action-profile" },
  ];

  return (
    <Card className="border border-gray-200">
      <CardHeader className="border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Ações Rápidas</h2>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                data-testid={action.testId}
              >
                <Icon className="h-6 w-6 text-primary mb-2" />
                <span className="text-sm font-medium text-gray-700">{action.label}</span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
