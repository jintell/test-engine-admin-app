import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, X, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: "uploading" | "complete" | "error";
  progress: number;
}

interface RequiredDocument {
  id: string;
  name: string;
  description: string;
  required: boolean;
  accepted: string[];
}

export interface DocumentUploadData {
  files: UploadedFile[];
}

interface DocumentUploadFormProps {
  onSubmit: (data: DocumentUploadData) => void;
  onBack: () => void;
}

const requiredDocuments: RequiredDocument[] = [
  {
    id: "registration-cert",
    name: "Registration Certificate",
    description: "Official organization registration document",
    required: true,
    accepted: ["PDF", "JPG", "PNG"],
  },
  {
    id: "tax-id",
    name: "Tax ID / EIN Document",
    description: "Tax identification number verification",
    required: true,
    accepted: ["PDF"],
  },
  {
    id: "authorization-letter",
    name: "Authorization Letter",
    description: "Letter authorizing representative to act on behalf of organization",
    required: true,
    accepted: ["PDF"],
  },
  {
    id: "additional",
    name: "Additional Documents",
    description: "Any other supporting documents",
    required: false,
    accepted: ["PDF", "JPG", "PNG", "DOC", "DOCX"],
  },
];

export default function DocumentUploadForm({ onSubmit, onBack }: DocumentUploadFormProps) {
  const [files, setFiles] = useState<Map<string, UploadedFile[]>>(new Map());
  const [dragOver, setDragOver] = useState<string | null>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const simulateUpload = (file: File, docId: string) => {
    const uploadedFile: UploadedFile = {
      id: `${docId}-${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      type: file.type,
      status: "uploading",
      progress: 0,
    };

    setFiles((prev) => {
      const newMap = new Map(prev);
      const existing = newMap.get(docId) || [];
      newMap.set(docId, [...existing, uploadedFile]);
      return newMap;
    });

    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setFiles((prev) => {
          const newMap = new Map(prev);
          const docFiles = newMap.get(docId) || [];
          const updatedFiles = docFiles.map((f) =>
            f.id === uploadedFile.id ? { ...f, status: "complete" as const, progress: 100 } : f
          );
          newMap.set(docId, updatedFiles);
          return newMap;
        });
      } else {
        setFiles((prev) => {
          const newMap = new Map(prev);
          const docFiles = newMap.get(docId) || [];
          const updatedFiles = docFiles.map((f) =>
            f.id === uploadedFile.id ? { ...f, progress } : f
          );
          newMap.set(docId, updatedFiles);
          return newMap;
        });
      }
    }, 200);
  };

  const handleDrop = useCallback((e: React.DragEvent, docId: string) => {
    e.preventDefault();
    setDragOver(null);
    const droppedFiles = Array.from(e.dataTransfer.files);
    droppedFiles.forEach((file) => simulateUpload(file, docId));
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, docId: string) => {
    const selectedFiles = Array.from(e.target.files || []);
    selectedFiles.forEach((file) => simulateUpload(file, docId));
    e.target.value = "";
  };

  const removeFile = (docId: string, fileId: string) => {
    setFiles((prev) => {
      const newMap = new Map(prev);
      const docFiles = newMap.get(docId) || [];
      newMap.set(
        docId,
        docFiles.filter((f) => f.id !== fileId)
      );
      return newMap;
    });
  };

  const allRequiredUploaded = requiredDocuments
    .filter((doc) => doc.required)
    .every((doc) => {
      const docFiles = files.get(doc.id) || [];
      return docFiles.some((f) => f.status === "complete");
    });

  const handleSubmit = () => {
    const allFiles: UploadedFile[] = [];
    files.forEach((fileList) => {
      allFiles.push(...fileList.filter((f) => f.status === "complete"));
    });
    onSubmit({ files: allFiles });
  };

  return (
    <div className="space-y-6" data-testid="document-upload-form">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Document Upload</h2>
        <p className="text-sm text-muted-foreground">
          Upload the required documents to complete your registration. All files are securely stored.
        </p>
      </div>

      <div className="space-y-4">
        {requiredDocuments.map((doc) => {
          const docFiles = files.get(doc.id) || [];
          const hasComplete = docFiles.some((f) => f.status === "complete");

          return (
            <Card key={doc.id} className={cn(hasComplete && "border-primary/50")}>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{doc.name}</h3>
                      {doc.required && (
                        <span className="text-xs text-destructive">Required</span>
                      )}
                      {hasComplete && (
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{doc.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Accepted formats: {doc.accepted.join(", ")}
                    </p>
                  </div>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(doc.id);
                  }}
                  onDragLeave={() => setDragOver(null)}
                  onDrop={(e) => handleDrop(e, doc.id)}
                  className={cn(
                    "border-2 border-dashed rounded-lg p-6 text-center transition-colors",
                    dragOver === doc.id
                      ? "border-primary bg-primary/5"
                      : "border-muted-foreground/25"
                  )}
                >
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Drag and drop files here, or
                  </p>
                  <label>
                    <input
                      type="file"
                      className="hidden"
                      accept={doc.accepted.map((ext) => `.${ext.toLowerCase()}`).join(",")}
                      onChange={(e) => handleFileSelect(e, doc.id)}
                      multiple={doc.id === "additional"}
                      data-testid={`input-file-${doc.id}`}
                    />
                    <Button type="button" variant="outline" size="sm" asChild>
                      <span className="cursor-pointer">Browse Files</span>
                    </Button>
                  </label>
                </div>

                {docFiles.length > 0 && (
                  <div className="space-y-2">
                    {docFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center gap-3 p-2 rounded-lg bg-muted/50"
                      >
                        <FileText className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{file.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(file.size)}
                          </p>
                          {file.status === "uploading" && (
                            <Progress value={file.progress} className="h-1 mt-1" />
                          )}
                        </div>
                        {file.status === "complete" && (
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        )}
                        {file.status === "error" && (
                          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                        )}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFile(doc.id, file.id)}
                          data-testid={`button-remove-file-${file.id}`}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!allRequiredUploaded && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>Please upload all required documents to continue.</span>
        </div>
      )}

      <div className="flex justify-between gap-4 pt-4">
        <Button type="button" variant="outline" onClick={onBack} data-testid="button-back">
          Back
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={!allRequiredUploaded}
          data-testid="button-next"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
