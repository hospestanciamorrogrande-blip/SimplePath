import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Plus, Download, Clock, File } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface DocumentsSectionProps {
  onUploadClick: () => void;
}

export default function DocumentsSection({ onUploadClick }: DocumentsSectionProps) {
  const { data: documents = [], isLoading } = useQuery({
    queryKey: ["/api/documents"],
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (mimetype: string) => {
    if (mimetype.includes('pdf')) return "📄";
    if (mimetype.includes('word')) return "📝";
    if (mimetype.includes('excel') || mimetype.includes('spreadsheet')) return "📊";
    if (mimetype.includes('image')) return "🖼️";
    return "📄";
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-green-600" />
          <CardTitle className="text-lg">Documentos</CardTitle>
        </div>
        <Button 
          onClick={onUploadClick}
          size="sm" 
          className="bg-green-600 hover:bg-green-700"
          data-testid="button-upload-document"
        >
          <Plus className="h-4 w-4 mr-2" />
          Upload
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="text-sm text-gray-500">Carregando documentos...</div>
          </div>
        ) : documents.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-center">
            <File className="h-8 w-8 text-gray-300 mb-2" />
            <p className="text-sm text-gray-500">Nenhum documento disponível</p>
            <p className="text-xs text-gray-400">Clique em "Upload" para adicionar arquivos</p>
          </div>
        ) : (
          documents.slice(0, 5).map((document: any) => (
            <div
              key={document.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              data-testid={`document-${document.id}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getFileIcon(document.mimetype)}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 truncate">
                      {document.title}
                    </h4>
                    <p className="text-sm text-gray-500 truncate">
                      {document.filename}
                    </p>
                  </div>
                </div>
                <Button 
                  size="sm" 
                  variant="ghost"
                  className="text-green-600 hover:text-green-700"
                  data-testid={`button-download-${document.id}`}
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {format(new Date(document.createdAt), "dd/MM/yyyy", { locale: ptBR })}
                </span>
                <span>{formatFileSize(document.filesize)}</span>
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Enviado por: {document.uploadedBy?.name || "Sistema"}
              </div>
            </div>
          ))
        )}
        
        {documents.length > 5 && (
          <div className="text-center pt-2">
            <Button variant="ghost" size="sm" className="text-green-600">
              Ver todos os documentos ({documents.length})
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}