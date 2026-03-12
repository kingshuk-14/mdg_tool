import { useState } from "react";
import { Link } from "react-router";
import {
  Search, Filter, Download, ChevronLeft, ChevronRight,
  CheckCircle2, XCircle, Clock, Minus, MoreVertical, ChevronDown, Plus,
} from "lucide-react";
import { Card, CardContent } from "../components/Card";
import { Badge } from "../components/Badge";

const bomData = [
  { id: "BOM-89921", description: "Chassis Assembly Type A",   plant: "1000 (Pune)", type: "Production",   rev: "v03", status: "Approved",  erpSync: "Synced",    lastModified: "Oct 24, 2023 10:30" },
  { id: "BOM-89922", description: "Engine Block V8 - Hybrid",  plant: "1000 (Pune)", type: "Production",   rev: "v01", status: "In Review", erpSync: "Pending",   lastModified: "Oct 25, 2023 14:15" },
  { id: "BOM-89923", description: "Dashboard Console Unit",     plant: "2000 (JSR)",  type: "Engineering",  rev: "v02", status: "Draft",     erpSync: "Unsynced",  lastModified: "Oct 26, 2023 09:05" },
  { id: "BOM-89924", description: "EV Battery Pack 75kWh",      plant: "3000 (SND)",  type: "Production",   rev: "v04", status: "Approved",  erpSync: "Error",     lastModified: "Oct 26, 2023 11:20" },
  { id: "BOM-89925", description: "Alloy Wheel 18in Machined",  plant: "1000 (Pune)", type: "Sub-Assy",     rev: "v01", status: "Approved",  erpSync: "Synced",    lastModified: "Oct 26, 2023 15:45" },
  { id: "BOM-89926", description: "Steel Coil 5mm Processing",  plant: "2000 (JSR)",  type: "Raw Mat",      rev: "v02", status: "Obsolete",  erpSync: "Synced",    lastModified: "Oct 27, 2023 08:10" },
  { id: "BOM-89927", description: "Headlight Cluster LED",      plant: "1000 (Pune)", type: "Production",   rev: "v03", status: "In Review", erpSync: "Pending",   lastModified: "Oct 27, 2023 09:30" },
  { id: "BOM-89928", description: "Suspension Kit Front",       plant: "3000 (SND)",  type: "Production",   rev: "v01", status: "Approved",  erpSync: "Synced",    lastModified: "Oct 27, 2023 10:45" },
];

const statusConfig: Record<string, { variant: "success" | "warning" | "default" | "error"; label: string }> = {
  Approved:  { variant: "success",  label: "Approved" },
  "In Review": { variant: "warning", label: "In Review" },
  Draft:     { variant: "default",  label: "Draft" },
  Obsolete:  { variant: "default",  label: "Obsolete" },
};

function SyncBadge({ status }: { status: string }) {
  if (status === "Synced")   return <span className="flex items-center gap-1 text-xs text-green-600 font-medium"><CheckCircle2 size={13} /> Synced</span>;
  if (status === "Pending")  return <span className="flex items-center gap-1 text-xs text-amber-500 font-medium"><Clock size={13} className="animate-spin" style={{ animationDuration: "2s" }} /> Pending</span>;
  if (status === "Error")    return <span className="flex items-center gap-1 text-xs text-red-600 font-medium"><XCircle size={13} /> Error</span>;
  return <span className="flex items-center gap-1 text-xs text-muted-foreground"><Minus size={13} /> Unsynced</span>;
}

export function BOMs() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [plantFilter, setPlantFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("Active");
  const [showBulkMenu, setShowBulkMenu] = useState(false);

  const filtered = bomData.filter((b) => {
    const q = search.toLowerCase();
    const matchSearch = !q || b.id.toLowerCase().includes(q) || b.description.toLowerCase().includes(q);
    const matchPlant = plantFilter === "All" || b.plant.startsWith(plantFilter);
    const matchStatus = statusFilter === "All" || (statusFilter === "Active" ? ["Approved", "In Review", "Draft"].includes(b.status) : b.status === statusFilter);
    return matchSearch && matchPlant && matchStatus;
  });

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map((b) => b.id)));
  };

  const toggleOne = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">BOM Master Data</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage Bill of Materials, structures, and routing assignments.</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search BOM ID, Material…"
            className="w-full bg-card border border-border rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Plant filter */}
        <div className="relative">
          <select
            value={plantFilter}
            onChange={(e) => setPlantFilter(e.target.value)}
            className="appearance-none bg-card border border-border rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:border-primary cursor-pointer"
          >
            <option value="All">Plant: All</option>
            <option value="1000">1000 (Pune)</option>
            <option value="2000">2000 (JSR)</option>
            <option value="3000">3000 (SND)</option>
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>

        {/* Status filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-card border border-border rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:border-primary cursor-pointer"
          >
            <option value="Active">Status: Active</option>
            <option value="All">Status: All</option>
            <option value="Approved">Approved</option>
            <option value="In Review">In Review</option>
            <option value="Draft">Draft</option>
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>

        <button className="flex items-center gap-1.5 border border-border rounded-lg px-3 py-2 text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors bg-card">
          <Filter size={14} /> More Filters
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button className="flex items-center gap-1.5 border border-border rounded-lg px-3 py-2 text-sm text-muted-foreground hover:border-primary transition-colors bg-card">
            <Download size={14} /> Export
          </button>

          <div className="relative">
            <button
              onClick={() => setShowBulkMenu(!showBulkMenu)}
              className="flex items-center gap-1.5 bg-primary text-white rounded-lg px-3 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Bulk Actions <ChevronDown size={14} />
            </button>
            {showBulkMenu && (
              <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg z-10 min-w-[160px]">
                {["Bulk Update", "Bulk Approve", "Export Selected", "Mass Status Change"].map((a) => (
                  <button key={a} onClick={() => setShowBulkMenu(false)} className="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg">
                    {a}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {selected.size > 0 && (
        <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-blue-700 dark:text-blue-300">{selected.size} item{selected.size !== 1 ? "s" : ""} selected</span>
          <div className="flex gap-2">
            {["Bulk Approve", "Export", "Mass Update"].map((a) => (
              <button key={a} className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline">{a}</button>
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left w-10">
                    <input
                      type="checkbox"
                      checked={selected.size === filtered.length && filtered.length > 0}
                      onChange={toggleAll}
                      className="rounded border-border accent-primary"
                    />
                  </th>
                  {["BOM ID", "Material Description", "Plant", "Type", "Rev", "Status", "ERP Sync", "Last Modified", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold text-foreground text-xs uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((bom) => {
                  const sc = statusConfig[bom.status] ?? { variant: "default" as const, label: bom.status };
                  return (
                    <tr key={bom.id} className={`hover:bg-muted/50 transition-colors ${selected.has(bom.id) ? "bg-blue-50/50 dark:bg-blue-900/10" : ""}`}>
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selected.has(bom.id)}
                          onChange={() => toggleOne(bom.id)}
                          className="rounded border-border accent-primary"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <Link to="/pending-approvals" className="text-primary font-semibold hover:underline">{bom.id}</Link>
                      </td>
                      <td className="px-4 py-3 text-foreground">{bom.description}</td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{bom.plant}</td>
                      <td className="px-4 py-3 text-muted-foreground">{bom.type}</td>
                      <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{bom.rev}</td>
                      <td className="px-4 py-3"><Badge variant={sc.variant}>{sc.label}</Badge></td>
                      <td className="px-4 py-3"><SyncBadge status={bom.erpSync} /></td>
                      <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">{bom.lastModified}</td>
                      <td className="px-4 py-3">
                        <button className="p-1.5 rounded hover:bg-muted text-muted-foreground transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <span className="text-xs text-muted-foreground">Showing 1 to {filtered.length} of 14,285 entries</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground mr-2">Rows per page: 8</span>
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"><ChevronLeft size={14} /></button>
              {[1, 2, 3].map((p) => (
                <button key={p} className={`w-8 h-8 rounded border text-xs font-medium transition-colors ${ p === 1 ? "bg-primary border-primary text-white" : "border-border text-muted-foreground hover:bg-muted" }`}>{p}</button>
              ))}
              <span className="w-8 h-8 flex items-center justify-center text-muted-foreground text-xs">…</span>
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"><ChevronRight size={14} /></button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
