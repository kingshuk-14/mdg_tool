import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/Card";
import { Button } from "../components/Button";
import { FileUpload } from "../components/FileUpload";
import { Download, Loader2, CheckCircle } from "lucide-react";
import { ProgressBar } from "../components/ProgressBar";

export function UploadBOM() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setIsComplete(false);
  };

  const handleUpload = () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setIsComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleDownloadTemplate = () => {
    // In a real application, this would download an actual template file
    alert("Downloading BOM template...");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-foreground mb-2">Upload BOM</h1>
        <p className="text-muted-foreground">
          Upload a BOM template and let the system automatically process your request
        </p>
      </div>

      <div className="max-w-3xl">
        {/* Template Download */}
        <Card className="mb-6">
          <CardHeader className="border-b border-border">
            <CardTitle>Download template</CardTitle>
            <CardDescription>
              Download the BOM template file to ensure your data is in the correct format
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Button variant="outline" onClick={handleDownloadTemplate}>
              <Download size={18} className="mr-2" />
              Download BOM template
            </Button>
          </CardContent>
        </Card>

        {/* File Upload */}
        <Card>
          <CardHeader className="border-b border-border">
            <CardTitle>Upload BOM file</CardTitle>
            <CardDescription>
              Upload your completed BOM template in Excel format (.xlsx, .xls)
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <FileUpload
              onFileSelect={handleFileSelect}
              accept=".xlsx,.xls"
              maxSize={10}
            />

            {selectedFile && !isProcessing && !isComplete && (
              <div className="mt-6">
                <Button onClick={handleUpload} className="w-full">
                  Process BOM file
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Processing State */}
        {isProcessing && (
          <Card className="mt-6">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <Loader2 size={48} className="text-primary animate-spin" />
                </div>
                <div>
                  <h3 className="text-foreground mb-1">Processing BOM file</h3>
                  <p className="text-sm text-muted-foreground">
                    Estimated time: 2 minutes
                  </p>
                </div>
                <div className="max-w-md mx-auto">
                  <ProgressBar value={progress} showLabel />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Success State */}
        {isComplete && (
          <Card className="mt-6">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-foreground mb-2">BOM file processed successfully</h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    Your BOM has been validated and processed
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Request ID:{" "}
                    <span className="text-primary font-medium">
                      BOM-2026-{Math.floor(Math.random() * 1000).toString().padStart(3, "0")}
                    </span>
                  </p>
                </div>
                <div className="flex gap-3 max-w-md mx-auto">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setSelectedFile(null);
                      setIsComplete(false);
                      setProgress(0);
                    }}
                  >
                    Upload another
                  </Button>
                  <Button className="flex-1">View request</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        <Card className="mt-6">
          <CardHeader className="border-b border-border">
            <CardTitle>Instructions</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ol className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-medium">1.</span>
                <span>Download the BOM template using the button above</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-medium">2.</span>
                <span>
                  Fill in the template with your BOM data. Make sure to follow the
                  format specified in the template
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-medium">3.</span>
                <span>
                  Save your completed template and upload it using the upload area
                  above
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-medium">4.</span>
                <span>
                  The system will automatically validate and process your BOM data
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-medium">5.</span>
                <span>
                  You will receive a confirmation with a request ID once processing is
                  complete
                </span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
