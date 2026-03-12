import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/Table";
import { Select } from "../components/Select";
import { Eye, CheckCircle, XCircle, Clock, AlertTriangle, Search } from "lucide-react";
import { useNavigate } from "react-router";
import { allRequests } from "../data/requests";

const pendingApprovals = allRequests.filter(r => r.status === "Pending Approval" || r.status === "In Review");

const priorityVariant = (p: string) =>
  p === "High" ? "error" : p === "Medium" ? "warning" : "default";

const statusVariant = (s: string) =>
  s === "Pending Approval" ? "warning" : "info";

export function PendingApprovals() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const filtered = pendingApprovals.filter(r => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.id.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.material.toLowerCase().includes(q) || r.requestedBy.toLowerCase().includes(q);
    const matchPriority = !priorityFilter || r.priority === priorityFilter;
    const matchType = !typeFilter || r.type === typeFilter;
    return matchSearch && matchPriority && matchType;
  });

  const highCount = pendingApprovals.filter(r => r.priority === "High").length;
  const inReviewCount = pendingApprovals.filter(r => r.status === "In Review").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Pending Approvals</h1>
        <p className="text-sm text-muted-foreground mt-1.5">Review and take action on BOM, Material, and Vendor change requests</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
        <Card className="border-t-4 border-t-orange-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <Clock size={22} className="text-orange-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{pendingApprovals.length}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Total Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-red-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <AlertTriangle size={22} className="text-red-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{highCount}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">High Priority</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-blue-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <Eye size={22} className="text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{inReviewCount}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">In Review</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-sm hover:shadow-md transition-all bg-muted/40 border-border/50">
        <CardContent className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2 relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by ID, description, material, requester..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full border border-border rounded-lg pl-9.5 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary transition-all font-medium"
              />
            </div>
            <div className="relative flex items-center">
              <Select inline={true} value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} options={[
                { value: "", label: "All Priorities" },
                { value: "High", label: "High" },
                { value: "Medium", label: "Medium" },
                { value: "Low", label: "Low" },
              ]} />
            </div>
            <div className="relative flex items-center">
              <Select inline={true} value={typeFilter} onChange={e => setTypeFilter(e.target.value)} options={[
                { value: "", label: "All Types" },
                { value: "BOM Change", label: "BOM Change" },
                { value: "Material Change", label: "Material Change" },
                { value: "Vendor Change", label: "Vendor Change" },
              ]} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="shadow-sm hover:shadow-md transition-all">
        <CardHeader className="pb-4 border-b border-border/50 bg-muted/20">
          <CardTitle className="text-base font-semibold">Requests awaiting action ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              <Table>
                <TableHeader className="bg-muted/10 border-b border-border/40">
                  <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Material</TableHead>
                    <TableHead>Plant</TableHead>
                    <TableHead>Requested By</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="whitespace-nowrap">Due Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
              <TableBody className="divide-y divide-border/40">
                {filtered.map(r => (
                  <TableRow key={r.id} className="hover:bg-muted/60 transition-colors duration-150">
                    <TableCell className="px-5 py-3.5">
                      <button
                        className="text-primary hover:underline font-mono text-xs font-semibold transition-colors"
                        onClick={() => navigate(`/pending-approvals/${r.id}`)}
                      >
                        {r.id}
                      </button>
                    </TableCell>
                    <TableCell className="px-5 py-3.5 max-w-[220px] truncate">{r.description}</TableCell>
                    <TableCell className="px-5 py-3.5">
                      <span className="text-xs bg-muted text-muted-foreground rounded px-2.5 py-1 whitespace-nowrap font-medium">{r.type}</span>
                    </TableCell>
                    <TableCell className="px-5 py-3.5 font-mono text-xs">{r.material}</TableCell>
                    <TableCell className="px-5 py-3.5 text-sm">{r.plant}</TableCell>
                    <TableCell className="px-5 py-3.5 text-sm">{r.requestedBy}</TableCell>
                    <TableCell className="px-5 py-3.5">
                      <Badge variant={priorityVariant(r.priority) as any} className="font-medium">{r.priority}</Badge>
                    </TableCell>
                    <TableCell className="px-5 py-3.5">
                      <Badge variant={statusVariant(r.status) as any} className="font-medium">{r.status}</Badge>
                    </TableCell>
                    <TableCell className="px-5 py-3.5 whitespace-nowrap text-sm">{r.dueDate}</TableCell>
                    <TableCell className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          className="p-2 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                          title="View"
                          onClick={() => navigate(`/pending-approvals/${r.id}`)}
                        >
                          <Eye size={16} />
                        </button>
                        <button className="p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/30 text-green-600 transition-colors" title="Approve">
                          <CheckCircle size={16} />
                        </button>
                        <button className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors" title="Reject">
                          <XCircle size={16} />
                        </button>
                      </div>
                    </TableCell>
                </TableRow>
              ))}
            </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
