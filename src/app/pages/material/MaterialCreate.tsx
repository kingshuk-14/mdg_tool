import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/Card";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { Textarea } from "../../components/Textarea";
import { Package } from "lucide-react";

export function MaterialCreate() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Create Material</h1>
        <p className="text-sm text-muted-foreground mt-1">Submit a new material master change request using the guided form below.</p>
      </div>

      <div className="max-w-2xl space-y-4">
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Package size={16} className="text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">Material Details</CardTitle>
                <CardDescription>Basic information for the material record</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Material Number</label>
                <Input placeholder="e.g. MAT-100001" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Material Type</label>
                <Select options={[
                  { value: "", label: "Select type" },
                  { value: "raw", label: "Raw Material" },
                  { value: "semi", label: "Semi-Finished" },
                  { value: "finished", label: "Finished Good" },
                  { value: "spare", label: "Spare Part" },
                ]} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Material Description</label>
              <Input placeholder="Short description of the material" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Unit of Measure</label>
                <Select options={[
                  { value: "", label: "Select UoM" },
                  { value: "KG", label: "KG" },
                  { value: "MT", label: "MT" },
                  { value: "EA", label: "EA" },
                  { value: "L", label: "L" },
                  { value: "M", label: "M" },
                ]} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Material Group</label>
                <Select options={[
                  { value: "", label: "Select group" },
                  { value: "steel", label: "Steel Products" },
                  { value: "packaging", label: "Packaging" },
                  { value: "chemicals", label: "Chemicals" },
                  { value: "spare", label: "Spare Parts" },
                ]} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Reason for Change</label>
              <Textarea placeholder="Describe the reason for creating this material record..." rows={3} />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3 justify-end">
          <Button variant="secondary">Save Draft</Button>
          <Button>Submit Request</Button>
        </div>
      </div>
    </div>
  );
}
