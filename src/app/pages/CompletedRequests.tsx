import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Badge } from "../components/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/Table";
import { Select } from "../components/Select";
import { Eye, Download, CheckCircle2, Calendar, Search } from "lucide-react";
import { allRequests } from "../data/requests";

const completedRequests = allRequests.filter(r => r.status === "Completed");

const typeVariant = (t: string) =>
  t === "BOM Change" ? "info" : t === "Material Change" ? "default" : "success";

const priorityVariant = (p: string) =>
  p === "High" ? "error" : p === "Medium" ? "warning" : "default";

export function CompletedRequests() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [plantFilter, setPlantFilter] = useState("");

  const filtered = completedRequests.filter(r => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.id.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.material.toLowerCase().includes(q);
    const matchType = !typeFilter || r.type === typeFilter;
    const matchPlant = !plantFilter || r.plant === plantFilter;
    return matchSearch && matchType && matchPlant;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Completed Requests</h1>
        <p className="text-sm text-muted-foreground mt-1.5">All successfully processed BOM, Material, and Vendor change requests</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
        <Card className="border-t-4 border-t-green-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <CheckCircle2 size={22} className="text-green-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{completedRequests.length}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Total Completed</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-blue-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <CheckCircle2 size={22} className="text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{completedRequests.filter(r => r.type === "BOM Change").length}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">BOM Changes</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-purple-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <Calendar size={22} className="text-purple-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{completedRequests.filter(r => r.completedDate && r.completedDate >= "2026-03-01").length}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">This Month</p>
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
                placeholder="Search by ID, description, or material..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full border border-border rounded-lg pl-9.5 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary transition-all font-medium"
              />
            </div>
            <div className="relative flex items-center">
              <Select inline={true} value={typeFilter} onChange={e => setTypeFilter(e.target.value)} options={[
                { value: "", label: "All Types" },
                { value: "BOM Change", label: "BOM Change" },
                { value: "Material Change", label: "Material Change" },
                { value: "Vendor Change", label: "Vendor Change" },
              ]} />
            </div>
            <div className="relative flex items-center">
              <Select inline={true} value={plantFilter} onChange={e => setPlantFilter(e.target.value)} options={[
                { value: "", label: "All Plants" },
                { value: "P001", label: "Plant P001" },
                { value: "P002", label: "Plant P002" },
                { value: "P003", label: "Plant P003" },
              ]} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm hover:shadow-md transition-all">
        <CardHeader className="pb-4 border-b border-border/50 bg-muted/20">
          <CardTitle className="text-base font-semibold">Completed Requests ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10 border-b border-border/40">
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Material</TableHead>
                <TableHead>Plant</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead className="whitespace-nowrap">Completed Date</TableHead>
                <TableHead>Completed By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
              <TableBody className="divide-y divide-border/40">
                {filtered.map(r => (
                  <TableRow key={r.id} className="hover:bg-muted/60 transition-colors duration-150">
                    <TableCell className="px-5 py-3.5 font-mono text-xs font-semibold text-[#007AC2]">{r.id}</TableCell>
                    <TableCell className="px-5 py-3.5 max-w-[200px] truncate text-sm">{r.description}</TableCell>
                    <TableCell className="px-5 py-3.5">
                      <Badge variant={typeVariant(r.type) as any} className="font-medium">{r.type}</Badge>
                    </TableCell>
                    <TableCell className="px-5 py-3.5 font-mono text-xs">{r.material}</TableCell>
                    <TableCell className="px-5 py-3.5 text-sm">{r.plant}</TableCell>
                    <TableCell className="px-5 py-3.5">
                      <Badge variant={priorityVariant(r.priority) as any} className="font-medium">{r.priority}</Badge>
                    </TableCell>
                    <TableCell className="px-5 py-3.5 text-sm">{r.requestedBy}</TableCell>
                    <TableCell className="px-5 py-3.5 whitespace-nowrap text-sm">{r.completedDate ?? "—"}</TableCell>
                    <TableCell className="px-5 py-3.5 text-sm">{r.completedBy ?? "—"}</TableCell>
                    <TableCell className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="p-2 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="View">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Download Document">
                          <Download size={16} />
                        </button>
                      </div>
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
