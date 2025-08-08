import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Shield, Calendar } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface ProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProfileModal({ open, onOpenChange }: ProfileModalProps) {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const getRoleDisplay = (role?: string) => {
    switch (role) {
      case "diretor": return { label: "Diretor", color: "text-purple-600" };
      case "admin": return { label: "Administrador", color: "text-blue-600" };
      case "psicologo": return { label: "Psicólogo", color: "text-green-600" };
      default: return { label: role || "Usuário", color: "text-gray-600" };
    }
  };

  const roleInfo = getRoleDisplay(user?.role);
  const memberSince = user?.createdAt ? format(new Date(user.createdAt), "MMMM 'de' yyyy", { locale: ptBR }) : "Não disponível";

  const handleSave = () => {
    // Aqui implementaríamos a atualização do perfil
    console.log("Saving profile:", profileData);
    setIsEditing(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" data-testid="modal-profile">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <User className="h-5 w-5 text-primary" />
            <span>Perfil do Usuário</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Avatar e informações básicas */}
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" />
              <AvatarFallback className="text-lg font-semibold bg-primary text-white">
                {user?.name ? getInitials(user.name) : "US"}
              </AvatarFallback>
            </Avatar>
            
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900">{user?.name}</h3>
              <div className="flex items-center justify-center space-x-2 mt-1">
                <Shield className="h-4 w-4 text-gray-500" />
                <span className={`text-sm font-medium ${roleInfo.color}`}>{roleInfo.label}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Informações do perfil */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>Nome Completo</span>
                </Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    data-testid="input-profile-name"
                  />
                ) : (
                  <p className="text-gray-900 p-2 bg-gray-50 rounded-lg">{user?.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    data-testid="input-profile-email"
                  />
                ) : (
                  <p className="text-gray-900 p-2 bg-gray-50 rounded-lg">{user?.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>Função</span>
                </Label>
                <p className={`p-2 bg-gray-50 rounded-lg font-medium ${roleInfo.color}`}>
                  {roleInfo.label}
                </p>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Membro desde</span>
                </Label>
                <p className="text-gray-900 p-2 bg-gray-50 rounded-lg capitalize">
                  {memberSince}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Estatísticas do usuário */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">12</p>
              <p className="text-sm text-blue-600">Comunicados lidos</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">8</p>
              <p className="text-sm text-green-600">Documentos baixados</p>
            </div>
          </div>

          {/* Botões de ação */}
          <div className="flex justify-end space-x-3">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                  data-testid="button-cancel-profile-edit"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSave}
                  data-testid="button-save-profile"
                >
                  Salvar Alterações
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  data-testid="button-close-profile"
                >
                  Fechar
                </Button>
                <Button
                  onClick={() => setIsEditing(true)}
                  data-testid="button-edit-profile"
                >
                  Editar Perfil
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}