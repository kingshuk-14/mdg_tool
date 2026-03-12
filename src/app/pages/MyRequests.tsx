import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/Table";
import { Search, Edit, Trash2, Eye, Calendar } from "lucide-react";
import { allRequests } from "../data/requests";

const mockRequests = allRequests;

const getStatusVariant = (status: string) => {
  switch (status) {
    case "Completed":
      return "success";
    case "Approved":
      return "info";
    case "Pending Approval":
    case "In Review":
      return "warning";
    case "Rejected":
      return "error";
    default:
      return "default";
  }
};

export function MyRequests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filteredRequests = mockRequests.filter((request) => {
    const matchesSearch =
      request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.material.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "" || request.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-foreground mb-2">My change requests</h1>
        <p className="text-muted-foreground">
          View and manage all your BOM change requests
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader className="border-b border-border">
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                placeholder="Search by ID, description, or material..."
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

      {/* Requests Table */}
      <Card>
        <CardHeader className="border-b border-border">
          <div className="flex items-center justify-between">
            <CardTitle>
              All requests ({filteredRequests.length})
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filteredRequests.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request ID</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Plant</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="whitespace-nowrap">Created date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <span className="text-primary">{request.id}</span>
                    </TableCell>
                    <TableCell>{request.description}</TableCell>
                    <TableCell>{request.material}</TableCell>
                    <TableCell>{request.plant}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(request.status)}>
                        {request.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar size={14} />
                        {request.createdDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <button
                          className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                          title="View"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        {request.status !== "Rejected" && request.status !== "Approved" && (
                          <button
                            className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No requests found matching your filters
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
