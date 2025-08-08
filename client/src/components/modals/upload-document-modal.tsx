import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { insertDocumentSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, AlertCircle } from "lucide-react";
import { z } from "zod";

interface UploadDocumentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const uploadFormSchema = insertDocumentSchema.extend({
  file: z.any().optional(),
});

type DocumentFormData = z.infer<typeof uploadFormSchema>;

export default function UploadDocumentModal({ open, onOpenChange }: UploadDocumentModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const form = useForm<DocumentFormData>({
    resolver: zodResolver(uploadFormSchema),
    defaultValues: {
      title: "",
      filename: "",
      filesize: 0,
      mimetype: "",
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: DocumentFormData) => {
      // Para demonstração, vamos simular o upload criando um registro sem o arquivo real
      const documentData = {
        title: data.title,
        filename: selectedFile?.name || "documento.pdf",
        filesize: selectedFile?.size || 1024,
        mimetype: selectedFile?.type || "application/pdf",
      };
      
      const response = await apiRequest("POST", "/api/documents", documentData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Documento enviado!",
        description: "O documento foi carregado com sucesso.",
      });
      form.reset();
      setSelectedFile(null);
      onOpenChange(false);
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao enviar documento",
        description: error.message || "Tente novamente",
        variant: "destructive",
      });
    },
  });

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      form.setValue("filename", file.name);
      form.setValue("filesize", file.size);
      form.setValue("mimetype", file.type);
      
      // Auto-preencher título se estiver vazio
      if (!form.getValues("title")) {
        const nameWithoutExtension = file.name.replace(/\.[^/.]+$/, "");
        form.setValue("title", nameWithoutExtension);
      }
    }
  };

  const onSubmit = (data: DocumentFormData) => {
    if (!selectedFile) {
      toast({
        title: "Selecione um arquivo",
        description: "É necessário selecionar um arquivo para upload",
        variant: "destructive",
      });
      return;
    }
    uploadMutation.mutate(data);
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
      <DialogContent className="sm:max-w-[500px]" data-testid="modal-upload-document">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Upload className="h-5 w-5 text-primary" />
            <span>Upload de Documento</span>
          </DialogTitle>
          <DialogDescription>
            Carregue um documento para compartilhar com a equipe.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="file">Selecionar Arquivo</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors">
              <input
                id="file"
                type="file"
                onChange={onFileChange}
                className="hidden"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
                data-testid="input-file"
              />
              <label
                htmlFor="file"
                className="cursor-pointer flex flex-col items-center space-y-2"
              >
                <Upload className="h-8 w-8 text-gray-400" />
                <span className="text-sm text-gray-600">
                  Clique para selecionar um arquivo
                </span>
                <span className="text-xs text-gray-500">
                  PDF, DOC, XLS, PPT até 10MB
                </span>
              </label>
            </div>
            
            {selectedFile && (
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <FileText className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(selectedFile.size)}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Título do Documento</Label>
            <Input
              id="title"
              {...form.register("title")}
              placeholder="Digite um título para o documento"
              data-testid="input-document-title"
            />
            {form.formState.errors.title && (
              <p className="text-sm text-red-600">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">Nota:</p>
                <p>O documento será salvo e ficará disponível para todos os usuários do sistema.</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel-upload"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={uploadMutation.isPending || !selectedFile}
              data-testid="button-submit-upload"
            >
              {uploadMutation.isPending ? "Enviando..." : "Enviar Documento"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}