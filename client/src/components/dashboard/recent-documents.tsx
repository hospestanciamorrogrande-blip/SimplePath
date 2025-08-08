import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FileText, File, FileSpreadsheet } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function RecentDocuments() {
  const { data: documents, isLoading } = useQuery({
    queryKey: ["/api/documents"],
  });

  const getFileIcon = (mimetype: string) => {
    if (mimetype.includes("pdf")) return File;
    if (mimetype.includes("sheet") || mimetype.includes("excel")) return FileSpreadsheet;
    return FileText;
  };

  const getFileColor = (mimetype: string) => {
    if (mimetype.includes("pdf")) return "text-error";
    if (mimetype.includes("sheet") || mimetype.includes("excel")) return "text-success";
    return "text-blue-600";
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  if (isLoading) {
    return (
      <Card className="border border-gray-200">
        <CardHeader>
          <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-2 hover:bg-gray-50 rounded-lg animate-pulse">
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
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Documentos Recentes</h2>
          <a href="#documentos" className="text-primary text-sm font-medium hover:text-blue-700">
            Ver todos
          </a>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {!documents || (documents as any[]).length === 0 ? (
          <div className="text-center py-8">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Nenhum documento encontrado</p>
          </div>
        ) : (
          <div className="space-y-3">
            {(documents as any[]).slice(0, 3).map((document: any) => {
              const Icon = getFileIcon(document.mimetype);
              return (
                <div
                  key={document.id}
                  className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                  data-testid={`document-${document.id}`}
                >
                  <Icon className={`h-5 w-5 ${getFileColor(document.mimetype)}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{document.title}</p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(document.filesize)} • {" "}
                      {document.createdAt && 
                        format(new Date(document.createdAt), "dd MMM", { locale: ptBR })
                      }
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
