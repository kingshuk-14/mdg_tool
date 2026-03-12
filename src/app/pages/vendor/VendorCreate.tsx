import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/Card";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { Textarea } from "../../components/Textarea";
import { Building2 } from "lucide-react";

export function VendorCreate() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Create Vendor</h1>
        <p className="text-sm text-muted-foreground mt-1">Submit a new vendor master change request using the guided form below.</p>
      </div>

      <div className="max-w-2xl space-y-4">
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                <Building2 size={16} className="text-teal-600" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">Vendor Details</CardTitle>
                <CardDescription>Basic information for the vendor record</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Vendor Number</label>
                <Input placeholder="e.g. VND-200001" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Vendor Type</label>
                <Select options={[
                  { value: "", label: "Select type" },
                  { value: "domestic", label: "Domestic" },
                  { value: "international", label: "International" },
                  { value: "sub", label: "Sub-Contractor" },
                  { value: "service", label: "Service Provider" },
                ]} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Vendor Name</label>
              <Input placeholder="Legal name of the vendor company" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Country</label>
                <Select options={[
                  { value: "", label: "Select country" },
                  { value: "IN", label: "India" },
                  { value: "DE", label: "Germany" },
                  { value: "US", label: "USA" },
                  { value: "JP", label: "Japan" },
                  { value: "GB", label: "UK" },
                ]} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Currency</label>
                <Select options={[
                  { value: "", label: "Select currency" },
                  { value: "INR", label: "INR" },
                  { value: "USD", label: "USD" },
                  { value: "EUR", label: "EUR" },
                  { value: "GBP", label: "GBP" },
                ]} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Reason for Change</label>
              <Textarea placeholder="Describe the reason for creating this vendor record..." rows={3} />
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
