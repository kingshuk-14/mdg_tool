import { Card, CardContent, CardHeader, CardTitle } from "../../components/Card";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { Button } from "../../components/Button";
import { BOMFormData } from "../CreateBOM";
import { Search } from "lucide-react";
import { useState } from "react";

const materialSuggestions = [
  { value: "PART-12345", label: "PART-12345 – Engine Block Assembly" },
  { value: "PART-67890", label: "PART-67890 – Gearbox Housing" },
  { value: "PART-11111", label: "PART-11111 – Hydraulic Pump Unit" },
  { value: "PART-22222", label: "PART-22222 – Control Valve Set" },
  { value: "PART-33333", label: "PART-33333 – Bearing Assembly" },
  { value: "PART-44444", label: "PART-44444 – Drive Shaft" },
];

interface GeneralDataStepProps {
  formData: BOMFormData;
  updateFormData: (data: Partial<BOMFormData>) => void;
  onNext: () => void;
}

export function GeneralDataStep({ formData, updateFormData, onNext }: GeneralDataStepProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [materialInput, setMaterialInput] = useState(formData.material);

  const filteredSuggestions = materialSuggestions.filter(
    (s) =>
      s.value.toLowerCase().includes(materialInput.toLowerCase()) ||
      s.label.toLowerCase().includes(materialInput.toLowerCase())
  );

  const handleSave = () => {
    alert("Saved successfully!");
  };

  return (
    <div className="space-y-6">
      {/* General Information */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>General information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            <Input
              label="Description"
              placeholder="Enter description"
              value={formData.description}
              onChange={(e) => updateFormData({ description: e.target.value })}
            />
            <Select
              label="Type"
              value={formData.type}
              onChange={(e) => updateFormData({ type: e.target.value })}
              options={[
                { value: "BOM Change Request", label: "BOM Change Request" },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* Material Information */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Material information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            <Select
              label={<>Plant <span className="text-red-500">*</span></>}
              value={formData.plant}
              onChange={(e) => updateFormData({ plant: e.target.value })}
              options={[
                { value: "", label: "Select plant" },
                { value: "P001", label: "Plant 001 - New York" },
                { value: "P002", label: "Plant 002 - Los Angeles" },
                { value: "P003", label: "Plant 003 - Chicago" },
              ]}
            />
            <Select
              label={<>Usage <span className="text-red-500">*</span></>}
              value={formData.usage}
              onChange={(e) => updateFormData({ usage: e.target.value })}
              options={[
                { value: "", label: "Select usage" },
                { value: "1", label: "Production" },
                { value: "2", label: "Engineering" },
                { value: "3", label: "Maintenance" },
              ]}
            />
            <div className="space-y-2">
              <label className="block text-sm text-foreground">Material <span className="text-red-500">*</span></label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search material number or description..."
                  value={materialInput}
                  onChange={(e) => {
                    setMaterialInput(e.target.value);
                    updateFormData({ material: e.target.value });
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  className="w-full bg-input-background border border-input rounded-lg pl-10 pr-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                {showSuggestions && materialInput && filteredSuggestions.length > 0 && (
                  <ul className="absolute z-10 w-full bg-card border border-border rounded-lg mt-1 shadow-lg max-h-48 overflow-y-auto">
                    {filteredSuggestions.map((s) => (
                      <li
                        key={s.value}
                        className="px-4 py-2.5 hover:bg-muted cursor-pointer text-sm text-foreground"
                        onMouseDown={() => {
                          setMaterialInput(s.value);
                          updateFormData({ material: s.value });
                          setShowSuggestions(false);
                        }}
                      >
                        <span className="font-medium">{s.value}</span>
                        <span className="text-muted-foreground ml-2">{s.label.split("–")[1]?.trim()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Control Data */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Control data</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            <Input
              label="Due Date"
              type="date"
              value={formData.dueDate}
              onChange={(e) => updateFormData({ dueDate: e.target.value })}
            />
            <Select
              label="Priority"
              value={formData.priority}
              onChange={(e) => updateFormData({ priority: e.target.value })}
              options={[
                { value: "", label: "Select priority" },
                { value: "high", label: "High" },
                { value: "medium", label: "Medium" },
                { value: "low", label: "Low" },
              ]}
            />
            <Select
              label="Reason"
              value={formData.reason}
              onChange={(e) => updateFormData({ reason: e.target.value })}
              options={[
                { value: "", label: "Select reason" },
                { value: "design_change", label: "Design Change" },
                { value: "cost_reduction", label: "Cost Reduction" },
                { value: "quality_improvement", label: "Quality Improvement" },
                { value: "supplier_change", label: "Supplier Change" },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div />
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
