import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/Card";
import { Textarea } from "../../components/Textarea";
import { Button } from "../../components/Button";
import { BOMFormData } from "../CreateBOM";
import { Paperclip, X } from "lucide-react";

interface ReasonForChangesStepProps {
  formData: BOMFormData;
  updateFormData: (data: Partial<BOMFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function ReasonForChangesStep({
  formData,
  updateFormData,
  onNext,
  onPrevious,
}: ReasonForChangesStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      updateFormData({
        attachments: [...formData.attachments, ...Array.from(files)],
      });
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleRemoveAttachment = (index: number) => {
    updateFormData({
      attachments: formData.attachments.filter((_, i) => i !== index),
    });
  };

  const handleSave = () => {
    alert("Saved successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Reason for Change */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Reason for Change</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <Textarea
            label="Explanation"
            placeholder="Please provide a detailed explanation for this BOM change request..."
            rows={8}
            value={formData.reasonText}
            onChange={(e) => updateFormData({ reasonText: e.target.value })}
          />
          {/* Attachment Button */}
          <div className="flex items-center gap-3 flex-wrap">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
              className="hidden"
              onChange={handleFileSelect}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Paperclip size={16} className="mr-2" />
              Attach File
            </Button>
            {formData.attachments.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.attachments.map((file, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted text-sm text-foreground"
                  >
                    <Paperclip size={12} className="text-muted-foreground" />
                    {file.name}
                    <button
                      onClick={() => handleRemoveAttachment(index)}
                      className="ml-1 text-muted-foreground hover:text-red-500 transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onPrevious}>
          Back
        </Button>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleSave}>
            Save
          </Button>
          <Button onClick={onNext}>Next</Button>
        </div>
      </div>
    </div>
  );
}
