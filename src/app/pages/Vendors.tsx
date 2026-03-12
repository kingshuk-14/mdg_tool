import { useState } from "react";
import { Search, Download, ChevronDown, ChevronLeft, ChevronRight, MoreVertical, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "../components/Card";
import { Badge } from "../components/Badge";

const vendorData = [
  { id: "VEN-50021", name: "Tata Steel Tubes Ltd",         category: "Raw Material",  country: "India",     status: "Active",    compliance: 95, taxId: false, lastAudit: "Sep 2023" },
  { id: "VEN-50034", name: "Minda Industries Ltd",          category: "Electrical",    country: "India",     status: "Active",    compliance: 98, taxId: true,  lastAudit: "Oct 2023" },
  { id: "VEN-50076", name: "Bharat Forge Components",        category: "Forging",       country: "India",     status: "Active",    compliance: 92, taxId: true,  lastAudit: "Aug 2023" },
  { id: "VEN-50102", name: "Bosch Automotive India",         category: "Electronics",   country: "Germany",   status: "Active",    compliance: 99, taxId: true,  lastAudit: "Oct 2023" },
  { id: "VEN-50145", name: "JSW Steel Ltd",                  category: "Raw Material",  country: "India",     status: "Active",    compliance: 96, taxId: true,  lastAudit: "Sep 2023" },
  { id: "VEN-50178", name: "Mahindra Castings",              category: "Casting",       country: "India",     status: "Review",    compliance: 81, taxId: false, lastAudit: "Jul 2023" },
  { id: "VEN-50210", name: "Schaeffler India Ltd",           category: "Bearings",      country: "Germany",   status: "Active",    compliance: 97, taxId: true,  lastAudit: "Oct 2023" },
  { id: "VEN-50249", name: "Apex Plastics & Composites",    category: "Plastics",      country: "India",     status: "Inactive",  compliance: 74, taxId: false, lastAudit: "May 2023" },
];

const statusMap: Record<string, "success" | "warning" | "default" | "error"> = {
  Active: "success", Review: "warning", Inactive: "default",
};

export function Vendors() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filtered = vendorData.filter((v) => {
    const q = search.toLowerCase();
    const matchSearch = !q || v.id.toLowerCase().includes(q) || v.name.toLowerCase().includes(q);
    return matchSearch && (categoryFilter === "All" || v.category === categoryFilter);
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-foreground">Vendor Master Data</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage vendor records, compliance status, and audit trails.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Vendors", value: "3,241", color: "text-blue-700" },
          { label: "Active", value: "2,890", color: "text-green-700" },
          { label: "Non-Compliant", value: "184", color: "text-red-700" },
          { label: "Avg Quality Score", value: "82.1%", color: "text-amber-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Compliance alert */}
      <div className="flex items-center gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg px-4 py-3">
        <AlertTriangle size={16} className="text-amber-600 flex-shrink-0" />
        <p className="text-sm text-amber-800 dark:text-amber-300">
          <span className="font-semibold">184 vendors</span> have compliance score below 85% threshold. 
          <span className="ml-1 font-medium text-amber-700 dark:text-amber-400 hover:underline cursor-pointer">Run Compliance Report →</span>
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Vendor ID or Name…"
            className="w-full bg-card border border-border rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div className="relative">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="appearance-none bg-card border border-border rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none cursor-pointer"
          >
            <option value="All">Category: All</option>
            <option>Raw Material</option>
            <option>Electrical</option>
            <option>Electronics</option>
            <option>Forging</option>
            <option>Casting</option>
            <option>Bearings</option>
            <option>Plastics</option>
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>
        <button className="ml-auto flex items-center gap-1.5 border border-border rounded-lg px-3 py-2 text-sm text-muted-foreground hover:border-primary bg-card transition-colors">
          <Download size={14} /> Export
        </button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Vendor ID", "Vendor Name", "Category", "Country", "Status", "Compliance", "Tax ID", "Last Audit", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold text-foreground text-xs uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((v) => (
                  <tr key={v.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-primary">{v.id}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{v.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{v.category}</td>
                    <td className="px-4 py-3 text-muted-foreground">{v.country}</td>
                    <td className="px-4 py-3"><Badge variant={statusMap[v.status] ?? "default"}>{v.status}</Badge></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${v.compliance >= 90 ? "bg-green-500" : v.compliance >= 80 ? "bg-amber-400" : "bg-red-500"}`}
                            style={{ width: `${v.compliance}%` }}
                          />
                        </div>
                        <span className={`text-xs font-semibold ${v.compliance >= 90 ? "text-green-600" : v.compliance >= 80 ? "text-amber-600" : "text-red-600"}`}>
                          {v.compliance}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {v.taxId
                        ? <span className="text-xs text-green-600 font-medium">✓ Verified</span>
                        : <span className="text-xs text-red-600 font-medium flex items-center gap-1"><AlertTriangle size={11} /> Missing</span>
                      }
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{v.lastAudit}</td>
                    <td className="px-4 py-3">
                      <button className="p-1.5 rounded hover:bg-muted text-muted-foreground transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <span className="text-xs text-muted-foreground">Showing 1 to {filtered.length} of 3,241 entries</span>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:bg-muted"><ChevronLeft size={14} /></button>
              {[1, 2, 3].map((p) => (
                <button key={p} className={`w-8 h-8 rounded border text-xs font-medium ${p === 1 ? "bg-primary border-primary text-white" : "border-border text-muted-foreground hover:bg-muted"}`}>{p}</button>
              ))}
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:bg-muted"><ChevronRight size={14} /></button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
