"use client";
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { FileText, Brain } from "lucide-react";
import { UploadHeader } from "./UploadHeader";
import { FileUploadField } from "./FileUploadField";
import { useRouter } from "next/navigation";
import { Skeleton } from "../../components/ui/skeleton";

export function UploadPage({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const [files, setFiles] = useState<{ [key: string]: File }>({});
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleFileUpload = (fileKey: string, file: File) => {
    setFiles((prev) => ({ ...prev, [fileKey]: file }));
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!files.proposal || !files.tna) {
      console.error("Validation failed: Missing required files");
      setError("Please upload both required documents");
      return;
    }

    if (onNavigate) {
      onNavigate();
    } else {
      router.push("/prediction");
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-8">
      {isLoading ? (
        <div className="w-full max-w-2xl px-4">
          <Skeleton className="h-10 w-1/2 mb-4" />
          <Skeleton className="h-6 w-3/4 mb-4" />
          <Skeleton className="h-20 w-full mb-4" />
          <Skeleton className="h-20 w-full mb-4" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : (
        <div className="w-full max-w-2xl px-4">
          <UploadHeader />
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
                <FileUploadField
                  id="proposal-upload"
                  label="Upload Project Proposal (PDF/DOCX)"
                  file={files.proposal}
                  onFileChange={(file) => handleFileUpload("proposal", file)}
                />
                <FileUploadField
                  id="tna-upload"
                  label="Upload TNA Report (PDF/DOCX)"
                  file={files.tna}
                  onFileChange={(file) => handleFileUpload("tna", file)}
                />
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
        </div>
      )}
    </div>
  );
}

export default UploadPage;
