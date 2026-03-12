import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/Card";
import { Button } from "../../components/Button";
import { Badge } from "../../components/Badge";
import { Select } from "../../components/Select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/Table";
import { Search, Eye, Calendar } from "lucide-react";

const mockVendorRequests = [
  { id: "VND-REQ-001", description: "New Vendor Onboarding", vendor: "Tata BlueScope Steel", status: "Pending Approval", date: "2024-01-16", priority: "High" },
  { id: "VND-REQ-002", description: "Update Bank Details", vendor: "VND-300221", status: "Approved", date: "2024-01-13", priority: "Medium" },
  { id: "VND-REQ-003", description: "Change Payment Terms", vendor: "Global Logistics Ltd", status: "Completed", date: "2024-01-11", priority: "Low" },
  { id: "VND-REQ-004", description: "Address Correction", vendor: "VND-400112", status: "In Review", date: "2024-01-09", priority: "Medium" },
  { id: "VND-REQ-005", description: "Vendor Block Request", vendor: "ABC Supplies Co.", status: "Rejected", date: "2024-01-06", priority: "High" },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case "Completed": return "success";
    case "Approved": return "info";
    case "Pending Approval":
    case "In Review": return "warning";
    case "Rejected": return "error";
    default: return "default";
  }
};

export function VendorMyRequests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = mockVendorRequests.filter((r) => {
    const matchesSearch =
      r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-foreground mb-2">My Vendor Requests</h1>
        <p className="text-muted-foreground">View and manage all your vendor master change requests</p>
      </div>

      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by ID, description, or vendor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-input-background border border-input rounded-lg pl-10 pr-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: "", label: "All Statuses" },
                { value: "Rejected", label: "Rejected" },
                { value: "Pending Approval", label: "Pending Approval" },
                { value: "In Review", label: "In Review" },
                { value: "Approved", label: "Approved" },
                { value: "Completed", label: "Completed" },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Vendor Requests ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-mono text-xs font-semibold text-[#007AC2]">{request.id}</TableCell>
                  <TableCell>{request.description}</TableCell>
                  <TableCell className="font-mono text-xs">{request.vendor}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(request.status) as any}>{request.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                      <Calendar size={12} />
                      {request.date}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={request.priority === "High" ? "error" : request.priority === "Medium" ? "warning" : "default"}>
                      {request.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Eye size={14} className="mr-1" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
