import { useAuth } from "@/hooks/use-auth";
import { Building, Home, Megaphone, Folder, Calendar, Users, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, logoutMutation } = useAuth();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const menuItems = [
    { icon: Home, label: "Dashboard", href: "#dashboard", active: true, badge: null },
    { icon: Megaphone, label: "Comunicados", href: "#comunicados", active: false, badge: "3" },
    { icon: Folder, label: "Documentos", href: "#documentos", active: false, badge: null },
    { icon: Calendar, label: "Agenda", href: "#calendario", active: false, badge: null },
  ];

  if (user?.role === "admin") {
    menuItems.push({
      icon: Users,
      label: "Usuários",
      href: "#usuarios",
      active: false,
      badge: "Admin"
    });
  }

  return (
    <aside 
      className={`fixed left-0 top-0 h-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 w-64 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0`}
      data-testid="sidebar"
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Building className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Intranet</h1>
            <p className="text-sm text-gray-500 capitalize" data-testid="text-user-role">
              {user?.role === "diretor" ? "Diretor" : 
               user?.role === "admin" ? "Administrador" : 
               user?.role === "psicologo" ? "Psicólogo" : user?.role}
            </p>
          </div>
        </div>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`flex items-center space-x-3 p-3 rounded-lg font-medium transition-colors ${
                    item.active
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  data-testid={`link-${item.label.toLowerCase()}`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span 
                      className={`ml-auto text-xs px-2 py-1 rounded-full ${
                        item.badge === "Admin" 
                          ? "bg-gray-200 text-gray-600"
                          : "bg-success text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 mb-3">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150"
            alt="Perfil do usuário"
            className="w-10 h-10 rounded-full object-cover"
            data-testid="img-user-avatar"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate" data-testid="text-user-name">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 truncate" data-testid="text-user-email">
              {user?.email}
            </p>
          </div>
        </div>
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start space-x-2 text-gray-600 hover:bg-gray-100"
          disabled={logoutMutation.isPending}
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4" />
          <span>{logoutMutation.isPending ? "Saindo..." : "Sair"}</span>
        </Button>
      </div>
    </aside>
  );
}
