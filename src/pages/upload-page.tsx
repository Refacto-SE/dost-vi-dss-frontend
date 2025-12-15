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
import { Alert, AlertDescription } from "../components/ui/alert";
import { Upload, FileText, CheckCircle, Brain, File } from "lucide-react";

interface UploadPageProps {
  onNavigate: (page: string) => void;
}

export function UploadPage({ onNavigate }: UploadPageProps) {
  const [files, setFiles] = useState<{ [key: string]: File }>({});
  const [error, setError] = useState("");
  const handleFileUpload = (fileKey: string, file: File) => {
    setFiles((prev) => ({ ...prev, [fileKey]: file }));
    setError("");
  };

  const goToPrediction = () => {
    onNavigate("prediction");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required files
    if (!files.proposal || !files.tna) {
      setError("Please upload both required documents");
      return;
    }

    goToPrediction();
  };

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
                    <label
                      className="w-12 h-12 bg-[#0033A0]/10 rounded-full flex items-center justify-center cursor-pointer"
                      htmlFor="proposal-upload"
                    >
                      <Upload className="w-6 h-6 text-[#0033A0]" />
                      <input
                        type="file"
                        accept=".pdf,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload("proposal", file);
                        }}
                        className="hidden"
                        id="proposal-upload"
                      />
                    </label>
                    <span
                      className="block px-4 py-2 text-[#0033A0] text-center select-none"
                      style={{ pointerEvents: "none" }}
                    >
                      {files.proposal ? files.proposal.name : "Choose File"}
                    </span>
                  </div>
                  {files.proposal && (
                    <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium flex-1">
                        {files.proposal.name}
                      </span>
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
                    <label
                      className="w-12 h-12 bg-[#0033A0]/10 rounded-full flex items-center justify-center cursor-pointer"
                      htmlFor="tna-upload"
                    >
                      <Upload className="w-6 h-6 text-[#0033A0]" />
                      <input
                        type="file"
                        accept=".pdf,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload("tna", file);
                        }}
                        className="hidden"
                        id="tna-upload"
                      />
                    </label>
                    <span
                      className="block px-4 py-2 text-[#0033A0] text-center select-none"
                      style={{ pointerEvents: "none" }}
                    >
                      {files.tna ? files.tna.name : "Choose File"}
                    </span>
                  </div>
                  {files.tna && (
                    <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium flex-1">
                        {files.tna.name}
                      </span>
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

        {/* File Preview Dialog removed as requested */}
      </div>
    </div>
  );
}
