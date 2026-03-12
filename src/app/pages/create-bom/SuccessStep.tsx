import { Link } from "react-router";
import { CheckCircle } from "lucide-react";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";

export function SuccessStep() {
  const requestId = `BOM-2026-${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`;
  const workflowStages = [
    { label: "Submitted", status: "completed" },
    { label: "In Review", status: "current" },
    { label: "Approved", status: "pending" },
    { label: "Completed", status: "pending" },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardContent className="pt-6 pb-8">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center">
              <CheckCircle size={48} className="text-green-500" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-foreground text-2xl mb-2">Request Submitted Successfully</h2>
            <p className="text-muted-foreground">
              Your BOM change request has been submitted and is now being processed
            </p>
          </div>

          {/* Request Details */}
          <div className="bg-background border border-border rounded-lg p-6 mb-8">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Request ID</p>
                <p className="text-foreground text-lg font-medium text-primary">
                  {requestId}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Status</p>
                <p className="text-foreground text-lg">In Review</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-muted-foreground mb-1">
                  Estimated Completion Time
                </p>
                <p className="text-foreground">3-5 business days</p>
              </div>
            </div>
          </div>

          {/* Workflow Progress */}
          <div className="mb-8">
            <h3 className="text-foreground mb-4">Workflow Progress</h3>
            <div className="space-y-3">
              {workflowStages.map((stage, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      stage.status === "completed"
                        ? "bg-green-500/10"
                        : stage.status === "current"
                        ? "bg-[#FF7A00]/10"
                        : "bg-[#2A2A2A]"
                    }`}
                  >
                    {stage.status === "completed" ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <div
                        className={`w-2 h-2 rounded-full ${
                          stage.status === "current"
                            ? "bg-primary"
                            : "bg-muted-foreground"
                        }`}
                      ></div>
                    )}
                  </div>
                  <span
                    className={`${
                      stage.status === "pending" ? "text-muted-foreground" : "text-foreground"
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Link to="/my-requests" className="flex-1">
              <Button variant="outline" className="w-full">
                View My Requests
              </Button>
            </Link>
            <Link to="/" className="flex-1">
              <Button className="w-full">Back to Dashboard</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
