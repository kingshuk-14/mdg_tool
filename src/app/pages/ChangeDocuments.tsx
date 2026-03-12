import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Badge } from "../components/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/Table";
import { Select } from "../components/Select";
import { Download, Eye, FileText, FileCheck, FileX, Search } from "lucide-react";
import { allDocuments } from "../data/requests";

const docTypeVariant = (t: string) => {
  if (t === "Approval") return "success";
  if (t === "Rejection") return "error";
  if (t === "Review") return "warning";
  return "info";
};

const DocTypeIcon = ({ type }: { type: string }) => {
  if (type === "Approval") return <FileCheck size={15} className="text-green-500" />;
  if (type === "Rejection") return <FileX size={15} className="text-red-500" />;
  return <FileText size={15} className="text-muted-foreground" />;
};

export function ChangeDocuments() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const filtered = allDocuments.filter(d => {
    const q = search.toLowerCase();
    const matchSearch = !q || d.id.toLowerCase().includes(q) || d.requestId.toLowerCase().includes(q) || d.name.toLowerCase().includes(q) || d.uploadedBy.toLowerCase().includes(q);
    const matchType = !typeFilter || d.type === typeFilter;
    return matchSearch && matchType;
  });

  const approvalCount = allDocuments.filter(d => d.type === "Approval").length;
  const rejectionCount = allDocuments.filter(d => d.type === "Rejection").length;
  const reviewCount = allDocuments.filter(d => d.type === "Review").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Change Documents</h1>
        <p className="text-sm text-muted-foreground mt-1.5">Access and manage all BOM, Material, and Vendor change documents</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        <Card className="border-t-4 border-t-[#007AC2] shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <FileText size={22} className="text-[#007AC2]" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{allDocuments.length}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Total Documents</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-green-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <FileCheck size={22} className="text-green-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{approvalCount}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Approvals</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-red-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <FileX size={22} className="text-red-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{rejectionCount}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Rejections</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-orange-500 shadow-sm hover:shadow-md transition-all">
          <CardContent className="pt-6 px-6 pb-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0 transition-colors">
              <FileText size={22} className="text-orange-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{reviewCount}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">In Review</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-sm hover:shadow-md transition-all bg-muted/40 border-border/50">
        <CardContent className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="md:col-span-2 relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by document ID, request ID, or uploader..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full border border-border rounded-lg pl-9.5 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary transition-all font-medium"
              />
            </div>
            <div className="relative flex items-center">
              <Select inline={true} value={typeFilter} onChange={e => setTypeFilter(e.target.value)} options={[
                { value: "", label: "All Types" },
                { value: "Change Request", label: "Change Request" },
                { value: "Approval", label: "Approval" },
                { value: "Rejection", label: "Rejection" },
                { value: "Review", label: "Review" },
              ]} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm hover:shadow-md transition-all">
        <CardHeader className="pb-4 border-b border-border/50 bg-muted/20">
          <CardTitle className="text-base font-semibold">All Documents ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/10 border-b border-border/40">
              <TableRow>
                <TableHead>Doc ID</TableHead>
                <TableHead>Request ID</TableHead>
                <TableHead>Document Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead className="whitespace-nowrap">Upload Date</TableHead>
                <TableHead>Uploaded By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
              <TableBody className="divide-y divide-border/40">
                {filtered.map(doc => (
                  <TableRow key={doc.id} className="hover:bg-muted/60 transition-colors duration-150">
                    <TableCell className="px-5 py-3.5 font-mono text-xs font-semibold text-[#007AC2]">{doc.id}</TableCell>
                    <TableCell className="px-5 py-3.5 font-mono text-xs">{doc.requestId}</TableCell>
                    <TableCell className="px-5 py-3.5">
                      <div className="flex items-center gap-2 max-w-[280px]">
                        <DocTypeIcon type={doc.type} />
                        <span className="truncate text-sm">{doc.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-5 py-3.5">
                      <Badge variant={docTypeVariant(doc.type) as any} className="font-medium">{doc.type}</Badge>
                    </TableCell>
                    <TableCell className="px-5 py-3.5 text-sm">{doc.size}</TableCell>
                    <TableCell className="px-5 py-3.5 whitespace-nowrap text-sm">{doc.uploadDate}</TableCell>
                    <TableCell className="px-5 py-3.5 text-sm">{doc.uploadedBy}</TableCell>
                    <TableCell className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button className="p-2 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="View">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Download">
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
