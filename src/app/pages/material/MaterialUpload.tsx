import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/Card";
import { Button } from "../../components/Button";
import { FileUpload } from "../../components/FileUpload";
import { Download, Loader2, CheckCircle } from "lucide-react";
import { ProgressBar } from "../../components/ProgressBar";

export function MaterialUpload() {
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-foreground mb-2">Upload Material</h1>
        <p className="text-muted-foreground">
          Upload a Material template and let the system automatically process your request
        </p>
      </div>

      <div className="max-w-3xl">
        <Card className="mb-6">
          <CardHeader className="border-b border-border">
            <CardTitle>Download template</CardTitle>
            <CardDescription>
              Download the Material template file to ensure your data is in the correct format
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Button variant="outline" onClick={() => alert("Downloading Material template...")}>
              <Download size={18} className="mr-2" />
              Download Material template
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border">
            <CardTitle>Upload Material file</CardTitle>
            <CardDescription>
              Upload your completed Material template in Excel format (.xlsx, .xls)
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <FileUpload
              onFileSelect={handleFileSelect}
              accept=".xlsx,.xls"
              maxSize={10}
            />

            {selectedFile && !isComplete && (
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border">
                <span className="text-sm text-foreground font-medium">{selectedFile.name}</span>
                <span className="text-xs text-muted-foreground">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </span>
              </div>
            )}

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 size={14} className="animate-spin" />
                  Processing material data...
                </div>
                <ProgressBar value={progress} />
              </div>
            )}

            {isComplete && (
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <CheckCircle size={16} />
                Material file processed successfully
              </div>
            )}

            <div className="flex gap-3">
              <Button
                onClick={handleUpload}
                disabled={!selectedFile || isProcessing || isComplete}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Upload Material"
                )}
              </Button>
              {isComplete && (
                <Button variant="outline" onClick={() => { setSelectedFile(null); setIsComplete(false); setProgress(0); }}>
                  Upload Another
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
