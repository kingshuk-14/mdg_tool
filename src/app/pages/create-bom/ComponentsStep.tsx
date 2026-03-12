import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/Card";
import { Button } from "../../components/Button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/Table";
import { BOMFormData } from "../CreateBOM";
import { Plus, Edit, Trash2, Upload } from "lucide-react";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";

interface ComponentsStepProps {
  formData: BOMFormData;
  updateFormData: (data: Partial<BOMFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function ComponentsStep({
  formData,
  updateFormData,
  onNext,
  onPrevious,
}: ComponentsStepProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newComponent, setNewComponent] = useState({
    component: "",
    description: "",
    quantity: "",
    unit: "",
  });

  const handleAddComponent = () => {
    if (editingId) {
      // Update existing component
      updateFormData({
        components: formData.components.map((comp) =>
          comp.id === editingId ? { ...newComponent, id: editingId } : comp
        ),
      });
      setEditingId(null);
    } else {
      // Add new component
      updateFormData({
        components: [
          ...formData.components,
          { ...newComponent, id: Date.now().toString() },
        ],
      });
    }
    setNewComponent({ component: "", description: "", quantity: "", unit: "" });
    setShowAddForm(false);
  };

  const handleEditComponent = (component: any) => {
    setNewComponent(component);
    setEditingId(component.id);
    setShowAddForm(true);
  };

  const handleDeleteComponent = (id: string) => {
    updateFormData({
      components: formData.components.filter((comp) => comp.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="border-b border-border">
          <div className="flex items-center justify-between">
            <CardTitle>Components / Items</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center"
              >
                <Plus size={16} className="mr-1.5" />
                Add Component
              </Button>
              <Button variant="outline" size="sm" className="flex items-center">
                <Upload size={16} className="mr-1.5" />
                Import Components
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {showAddForm && (
            <div className="mb-6 p-4 bg-background border border-border rounded-lg space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Component"
                  placeholder="Component number"
                  value={newComponent.component}
                  onChange={(e) =>
                    setNewComponent({ ...newComponent, component: e.target.value })
                  }
                />
                <Input
                  label="Description"
                  placeholder="Component description"
                  value={newComponent.description}
                  onChange={(e) =>
                    setNewComponent({ ...newComponent, description: e.target.value })
                  }
                />
                <Input
                  label="Quantity"
                  type="number"
                  placeholder="0"
                  value={newComponent.quantity}
                  onChange={(e) =>
                    setNewComponent({ ...newComponent, quantity: e.target.value })
                  }
                />
                <Select
                  label="Unit of Measure"
                  value={newComponent.unit}
                  onChange={(e) =>
                    setNewComponent({ ...newComponent, unit: e.target.value })
                  }
                  options={[
                    { value: "", label: "Select unit" },
                    { value: "EA", label: "EA - Each" },
                    { value: "KG", label: "KG - Kilogram" },
                    { value: "M", label: "M - Meter" },
                    { value: "L", label: "L - Liter" },
                  ]}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAddComponent}>
                  {editingId ? "Update Component" : "Add Component"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingId(null);
                    setNewComponent({
                      component: "",
                      description: "",
                      quantity: "",
                      unit: "",
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {formData.components.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Component</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Unit of measure</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formData.components.map((component) => (
                  <TableRow key={component.id}>
                    <TableCell>{component.component}</TableCell>
                    <TableCell>{component.description}</TableCell>
                    <TableCell>{component.quantity}</TableCell>
                    <TableCell>{component.unit}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditComponent(component)}
                          className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteComponent(component.id)}
                          className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No components added yet. Click "Add Component" to get started.
              </p>
            </div>
          )}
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
          <Button onClick={onNext} disabled={formData.components.length === 0}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
