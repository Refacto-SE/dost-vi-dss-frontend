import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import { Alert, AlertDescription } from "../components/ui/alert";
import {
  Upload,
  FileText,
  CheckCircle,
  Brain,
  Loader2,
  Eye,
  X,
  File,
  Calendar,
  HardDrive,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

interface UploadPageProps {
  onNavigate: (page: string) => void;
}

export function UploadPage({ onNavigate }: UploadPageProps) {
  const [files, setFiles] = useState<{ [key: string]: File }>({});
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState("");
  const [error, setError] = useState("");
  const [previewFile, setPreviewFile] = useState<{
    file: File;
    type: string;
  } | null>(null);

  const handleFileUpload = (fileKey: string, file: File) => {
    setFiles((prev) => ({ ...prev, [fileKey]: file }));
    setError("");
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const openPreview = (file: File, type: string) => {
    setPreviewFile({ file, type });
  };

  const closePreview = () => {
    setPreviewFile(null);
  };

  const simulateProcessing = async () => {
    setIsProcessing(true);
    setUploadProgress(0);

    const steps = [
      { step: "Uploading files...", progress: 20 },
      {
        step: "Extracting text from documents...",
        progress: 40,
      },
      { step: "Analyzing project proposal...", progress: 60 },
      { step: "Running AI prediction model...", progress: 80 },
      { step: "Generating recommendations...", progress: 95 },
      { step: "Analysis complete!", progress: 100 },
    ];

    for (const { step, progress } of steps) {
      setProcessingStep(step);
      setUploadProgress(progress);
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    // Navigate to prediction results after processing
    setTimeout(() => {
      onNavigate("prediction");
    }, 1000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required files
    if (!files.proposal || !files.tna) {
      setError("Please upload both required documents");
      return;
    }

    await simulateProcessing();
  };

  if (isProcessing) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="w-full max-w-2xl">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-[#0033A0]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-[#0033A0]" />
              </div>
              <CardTitle>AI Analysis in Progress</CardTitle>
              <CardDescription>
                Our AI system is analyzing your project proposal
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    {processingStep}
                  </span>
                  <span className="text-sm font-medium text-[#0033A0]">
                    {uploadProgress}%
                  </span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </div>

              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-8 h-8 animate-spin text-[#0033A0]" />
              </div>

              <Alert className="border-[#0033A0]/20 bg-[#0033A0]/5">
                <Brain className="w-4 h-4 text-[#0033A0]" />
                <AlertDescription>
                  This process typically takes 2-3 minutes. Please do not close
                  this window.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-8">
      <div className="w-full max-w-2xl px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#0033A0] mb-2">
            Upload Project Proposal
          </h1>
          <p className="text-muted-foreground">
            Upload your SETUP program documents for AI evaluation
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="shadow-lg border-[#0033A0]/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <FileText className="w-5 h-5" />
                Required Documents
              </CardTitle>
              <CardDescription>
                Please upload both documents to proceed with AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Project Proposal Upload */}
              <div className="space-y-3">
                <Label className="text-base">
                  Upload Project Proposal (PDF/DOCX)
                </Label>
                <div className="border-2 border-dashed border-[#0033A0]/30 rounded-lg p-6 hover:border-[#0033A0] hover:bg-[#0033A0]/5 transition-all duration-200">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-[#0033A0]/10 rounded-full flex items-center justify-center">
                      <Upload className="w-6 h-6 text-[#0033A0]" />
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.docx"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload("proposal", file);
                      }}
                      className="w-full cursor-pointer"
                      id="proposal-upload"
                    />
                  </div>
                  {files.proposal && (
                    <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium flex-1">
                        {files.proposal.name}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          openPreview(files.proposal, "Project Proposal")
                        }
                        className="h-8 text-[#0033A0] hover:text-[#0033A0] hover:bg-[#0033A0]/10"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* TNA Upload */}
              <div className="space-y-3">
                <Label className="text-base">
                  Upload TNA Report (PDF/DOCX)
                </Label>
                <div className="border-2 border-dashed border-[#0033A0]/30 rounded-lg p-6 hover:border-[#0033A0] hover:bg-[#0033A0]/5 transition-all duration-200">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-[#0033A0]/10 rounded-full flex items-center justify-center">
                      <Upload className="w-6 h-6 text-[#0033A0]" />
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.docx"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload("tna", file);
                      }}
                      className="w-full cursor-pointer"
                      id="tna-upload"
                    />
                  </div>
                  {files.tna && (
                    <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium flex-1">
                        {files.tna.name}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => openPreview(files.tna, "TNA Report")}
                        className="h-8 text-[#0033A0] hover:text-[#0033A0] hover:bg-[#0033A0]/10"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <Alert className="border-[#CE1126] bg-red-50">
                  <AlertDescription className="text-[#CE1126]">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* Info Alert */}
              <Alert className="border-[#FCD116]/40 bg-[#FCD116]/10">
                <FileText className="w-4 h-4 text-[#FCD116]" />
                <AlertDescription className="text-sm">
                  Supported formats: PDF, DOCX
                </AlertDescription>
              </Alert>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-[#0033A0] hover:bg-[#0033A0]/90 text-white shadow-lg hover:shadow-xl transition-all"
                size="lg"
              >
                <Brain className="w-5 h-5 mr-2" />
                Submit for AI Analysis
              </Button>
            </CardContent>
          </Card>
        </form>

        {/* File Preview Dialog */}
        <Dialog
          open={!!previewFile}
          onOpenChange={(open) => !open && closePreview()}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-[#0033A0] flex items-center gap-2">
                <Eye className="w-5 h-5" />
                {previewFile?.type} Preview
              </DialogTitle>
              <DialogDescription>
                File information and details
              </DialogDescription>
            </DialogHeader>

            {previewFile && (
              <div className="space-y-6">
                {/* File Icon and Name */}
                <div className="flex items-start gap-4 p-4 bg-[#F5F6FA] rounded-lg">
                  <div className="w-16 h-16 bg-[#0033A0]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    {previewFile.file.type === "application/pdf" ? (
                      <FileText className="w-8 h-8 text-[#CE1126]" />
                    ) : (
                      <File className="w-8 h-8 text-[#0033A0]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[#0033A0] mb-1 truncate">
                      {previewFile.file.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {previewFile.type}
                    </p>
                  </div>
                </div>

                {/* File Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border border-[#0033A0]/10 rounded-lg">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <HardDrive className="w-4 h-4" />
                      <span className="text-sm">File Size</span>
                    </div>
                    <p className="font-medium text-[#0033A0]">
                      {formatFileSize(previewFile.file.size)}
                    </p>
                  </div>

                  <div className="p-4 border border-[#0033A0]/10 rounded-lg">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <File className="w-4 h-4" />
                      <span className="text-sm">File Type</span>
                    </div>
                    <p className="font-medium text-[#0033A0]">
                      {previewFile.file.type || "Unknown"}
                    </p>
                  </div>

                  <div className="p-4 border border-[#0033A0]/10 rounded-lg col-span-2">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Last Modified</span>
                    </div>
                    <p className="font-medium text-[#0033A0]">
                      {formatDate(new Date(previewFile.file.lastModified))}
                    </p>
                  </div>
                </div>

                {/* Preview Area */}
                <div className="p-6 border-2 border-dashed border-[#0033A0]/20 rounded-lg bg-[#F5F6FA]">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-[#0033A0]/10 rounded-full flex items-center justify-center mx-auto">
                      <FileText className="w-8 h-8 text-[#0033A0]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#0033A0] mb-1">
                        Document Ready for Analysis
                      </p>
                      <p className="text-sm text-muted-foreground">
                        This file will be processed by our AI system when you
                        submit the form
                      </p>
                    </div>
                  </div>
                </div>

                {/* Info Alert */}
                <Alert className="border-[#0033A0]/20 bg-[#0033A0]/5">
                  <FileText className="w-4 h-4 text-[#0033A0]" />
                  <AlertDescription className="text-sm">
                    The document content will be analyzed using AI to predict
                    success rates and generate recommendations.
                  </AlertDescription>
                </Alert>

                {/* Close Button */}
                <Button
                  onClick={closePreview}
                  className="w-full bg-[#0033A0] hover:bg-[#0033A0]/90"
                >
                  Close Preview
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
