"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FileText, Brain } from "lucide-react";
import { FileUploadField } from "@/components/upload-project/file-upload-field/FileUploadField";
import { useRouter } from "next/navigation";

export function UploadPage({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const [files, setFiles] = useState<{ [key: string]: File }>({});
  const [error, setError] = useState("");

  const handleFileUpload = (fileKey: string, file: File) => {
    setFiles((prev) => ({ ...prev, [fileKey]: file }));
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!files.proposal || !files.tna) {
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
    <div className="max-w-5xl mx-auto py-8">
      <div className="w-full max-w-2xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary mb-2">
            Upload Project Proposal
          </h1>
          <p className="text-muted-foreground">
            Upload your SETUP program documents for AI evaluation
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <Card className="shadow-lg border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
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
                <Alert className="border-destructive bg-red-50">
                  <AlertDescription className="text-destructive">
                    {error}
                  </AlertDescription>
                </Alert>
              )}
              {/* Info Alert */}
              <Alert className="border-accent/40 bg-accent/10">
                <FileText className="w-4 h-4 text-accent" />
                <AlertDescription className="text-sm">
                  Supported formats: PDF, DOCX
                </AlertDescription>
              </Alert>
              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all cursor-pointer"
                size="lg"
              >
                <Brain className="w-5 h-5 mr-2" />
                Submit for AI Analysis
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}

export default UploadPage;
