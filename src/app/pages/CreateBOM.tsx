import { useState } from "react";
import { Stepper } from "../components/Stepper";
import { GeneralDataStep } from "./create-bom/GeneralDataStep";
import { ReasonForChangesStep } from "./create-bom/ReasonForChangesStep";
import { ComponentsStep } from "./create-bom/ComponentsStep";
import { ReviewStep } from "./create-bom/ReviewStep";
import { SuccessStep } from "./create-bom/SuccessStep";

const steps = [
  { label: "General Data" },
  { label: "Reason for Changes" },
  { label: "Components / Items" },
  { label: "Pending Approval" },
  { label: "Submit" },
];

export interface BOMFormData {
  description: string;
  type: string;
  plant: string;
  usage: string;
  material: string;
  dueDate: string;
  priority: string;
  reason: string;
  reasonText: string;
  attachments: File[];
  components: Array<{
    id: string;
    component: string;
    description: string;
    quantity: string;
    unit: string;
  }>;
}

export function CreateBOM() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<BOMFormData>({
    description: "",
    type: "BOM Change Request",
    plant: "",
    usage: "",
    material: "",
    dueDate: "",
    priority: "",
    reason: "",
    reasonText: "",
    attachments: [],
    components: [],
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setCurrentStep(4);
  };

  const updateFormData = (data: Partial<BOMFormData>) => {
    setFormData({ ...formData, ...data });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-foreground mb-2">Create BOM Change Request</h1>
        <p className="text-muted-foreground">
          Follow the steps below to create a new BOM change request
        </p>
      </div>

      {/* Stepper */}
      {currentStep < 4 && <Stepper steps={steps} currentStep={currentStep} />}

      {/* Step Content */}
      <div className="max-w-4xl">
        {currentStep === 0 && (
          <GeneralDataStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
          />
        )}
        {currentStep === 1 && (
          <ReasonForChangesStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        {currentStep === 2 && (
          <ComponentsStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        {currentStep === 3 && (
          <ReviewStep
            formData={formData}
            onSubmit={handleSubmit}
            onPrevious={handlePrevious}
          />
        )}
        {currentStep === 4 && <SuccessStep />}
      </div>
    </div>
  );
}
