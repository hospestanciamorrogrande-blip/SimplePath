import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Search, FileText, Megaphone, Calendar, User } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [searchTerm, setSearchTerm] = useState("");

  // Buscar todos os dados para fazer a busca local
  const { data: announcements } = useQuery({
    queryKey: ["/api/announcements"],
    enabled: open,
  });

  const { data: documents } = useQuery({
    queryKey: ["/api/documents"],
    enabled: open,
  });

  const { data: events } = useQuery({
    queryKey: ["/api/events"],
    enabled: open,
  });

  // Filtrar resultados baseado no termo de busca
  const filteredAnnouncements = (announcements as any[] || []).filter((item: any) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDocuments = (documents as any[] || []).filter((item: any) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.filename.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredEvents = (events as any[] || []).filter((item: any) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const hasResults = filteredAnnouncements.length > 0 || filteredDocuments.length > 0 || filteredEvents.length > 0;
  const showResults = searchTerm.length >= 2;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "text-red-600 bg-red-50";
      case "important": return "text-orange-600 bg-orange-50";
      default: return "text-blue-600 bg-blue-50";
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh]" data-testid="modal-search">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5 text-primary" />
            <span>Buscar no Sistema</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Campo de busca */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Digite para buscar comunicados, documentos, eventos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
              autoFocus
            />
          </div>

          {/* Resultados da busca */}
          <div className="max-h-96 overflow-y-auto">
            {!showResults ? (
              <div className="text-center py-8 text-gray-500">
                <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Digite pelo menos 2 caracteres para buscar</p>
              </div>
            ) : !hasResults ? (
              <div className="text-center py-8 text-gray-500">
                <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Nenhum resultado encontrado para "{searchTerm}"</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Comunicados */}
                {filteredAnnouncements.length > 0 && (
                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <Megaphone className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold text-gray-900">Comunicados ({filteredAnnouncements.length})</h3>
                    </div>
                    <div className="space-y-2">
                      {filteredAnnouncements.slice(0, 3).map((announcement: any) => (
                        <div
                          key={announcement.id}
                          className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                          data-testid={`search-announcement-${announcement.id}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                              <p className="text-sm text-gray-600 line-clamp-2 mt-1">{announcement.content}</p>
                              <p className="text-xs text-gray-500 mt-2">
                                {announcement.createdAt && 
                                  format(new Date(announcement.createdAt), "dd MMM, HH:mm", { locale: ptBR })
                                }
                              </p>
                            </div>
                            {announcement.priority !== "normal" && (
                              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getPriorityColor(announcement.priority)}`}>
                                {announcement.priority === "urgent" ? "Urgente" : "Importante"}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Documentos */}
                {filteredDocuments.length > 0 && (
                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <FileText className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold text-gray-900">Documentos ({filteredDocuments.length})</h3>
                    </div>
                    <div className="space-y-2">
                      {filteredDocuments.slice(0, 3).map((document: any) => (
                        <div
                          key={document.id}
                          className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                          data-testid={`search-document-${document.id}`}
                        >
                          <div className="flex items-center space-x-3">
                            <FileText className="h-5 w-5 text-blue-600" />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{document.title}</h4>
                              <p className="text-sm text-gray-600">
                                {document.filename} • {formatFileSize(document.filesize)}
                              </p>
                              <p className="text-xs text-gray-500">
                                {document.createdAt && 
                                  format(new Date(document.createdAt), "dd MMM yyyy", { locale: ptBR })
                                }
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Eventos */}
                {filteredEvents.length > 0 && (
                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <Calendar className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold text-gray-900">Eventos ({filteredEvents.length})</h3>
                    </div>
                    <div className="space-y-2">
                      {filteredEvents.slice(0, 3).map((event: any) => (
                        <div
                          key={event.id}
                          className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                          data-testid={`search-event-${event.id}`}
                        >
                          <div className="flex items-start space-x-3">
                            <Calendar className="h-5 w-5 text-green-600" />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{event.title}</h4>
                              {event.description && (
                                <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                              )}
                              <div className="flex items-center space-x-4 text-xs text-gray-500 mt-2">
                                <span>
                                  {format(new Date(event.startTime), "dd MMM, HH:mm", { locale: ptBR })}
                                </span>
                                {event.location && <span>📍 {event.location}</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Rodapé com dicas */}
          {showResults && hasResults && (
            <>
              <Separator />
              <div className="text-center text-xs text-gray-500">
                <p>Mostrando os primeiros 3 resultados de cada categoria</p>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}