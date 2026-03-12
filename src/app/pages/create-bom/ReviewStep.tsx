import { Card, CardContent, CardHeader, CardTitle } from "../../components/Card";
import { Button } from "../../components/Button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/Table";
import { BOMFormData } from "../CreateBOM";

interface ReviewStepProps {
  formData: BOMFormData;
  onSubmit: () => void;
  onPrevious: () => void;
}

export function ReviewStep({ formData, onSubmit, onPrevious }: ReviewStepProps) {
  return (
    <div className="space-y-6">
      {/* General Information */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>General Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Description</p>
              <p className="text-foreground">{formData.description || "—"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Type</p>
              <p className="text-foreground">{formData.type}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Due Date</p>
              <p className="text-foreground">{formData.dueDate || "—"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Priority</p>
              <p className="text-foreground">{formData.priority || "—"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Reason</p>
              <p className="text-foreground">{formData.reason || "—"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Material Information */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Material Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Plant</p>
              <p className="text-foreground">{formData.plant || "—"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Usage</p>
              <p className="text-foreground">{formData.usage || "—"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Material</p>
              <p className="text-foreground">{formData.material || "—"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reason for Change */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Reason for Change</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <p className="text-foreground whitespace-pre-wrap">
            {formData.reasonText || "—"}
          </p>
          {formData.attachments.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground mb-2">Attachments:</p>
              <ul className="space-y-1">
                {formData.attachments.map((file, index) => (
                  <li key={index} className="text-sm text-foreground">
                    • {file.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Components List */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Components ({formData.components.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Component</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Unit of measure</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {formData.components.map((component) => (
                <TableRow key={component.id}>
                  <TableCell>{component.component}</TableCell>
                  <TableCell>{component.description}</TableCell>
                  <TableCell>{component.quantity}</TableCell>
                  <TableCell>{component.unit}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onPrevious}>
          Back
        </Button>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => alert("Saved successfully!")}>
            Save
          </Button>
          <Button onClick={onSubmit}>Submit Request</Button>
        </div>
      </div>
    </div>
  );
}
