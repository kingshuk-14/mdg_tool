import { useState } from "react";
import { Plus, Search, ChevronDown, MoreVertical, X, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Badge } from "../components/Badge";

const initialRules = [
  { id: "BR-101", name: "Mandatory Components Check",    domain: "BOM",      type: "Completeness", severity: "Critical", status: "Active",   lastModified: "Oct 20, 2023" },
  { id: "BR-102", name: "Component Weight Validation",   domain: "BOM",      type: "Data Quality", severity: "Critical", status: "Active",   lastModified: "Oct 18, 2023" },
  { id: "BR-105", name: "UoM Consistency Validation",    domain: "Material", type: "Consistency",  severity: "High",     status: "Active",   lastModified: "Oct 15, 2023" },
  { id: "BR-120", name: "Circular BOM Detection",        domain: "BOM",      type: "Structural",   severity: "Critical", status: "Active",   lastModified: "Oct 10, 2023" },
  { id: "BR-180", name: "Effectivity Date Overlap",      domain: "BOM",      type: "Consistency",  severity: "High",     status: "Active",   lastModified: "Oct 08, 2023" },
  { id: "BR-210", name: "Vendor Compliance Check",       domain: "Vendor",   type: "Compliance",   severity: "Medium",   status: "Inactive", lastModified: "Sep 30, 2023" },
  { id: "BR-225", name: "Tax ID Mandatory Field",        domain: "Vendor",   type: "Completeness", severity: "High",     status: "Active",   lastModified: "Sep 28, 2023" },
  { id: "SYS-01", name: "Circular Reference Prevention", domain: "BOM",      type: "Structural",   severity: "Critical", status: "Active",   lastModified: "Sep 20, 2023" },
  { id: "BR-301", name: "Routing Sequence Validation",   domain: "Routing",  type: "Structural",   severity: "Medium",   status: "Draft",    lastModified: "Sep 15, 2023" },
];

const statusMap: Record<string, "success" | "warning" | "default" | "error"> = {
  Active:   "success",
  Inactive: "default",
  Draft:    "warning",
};
const severityMap: Record<string, "error" | "warning" | "info" | "default"> = {
  Critical: "error",
  High:     "warning",
  Medium:   "info",
  Low:      "default",
};

interface Rule { id: string; name: string; domain: string; type: string; severity: string; status: string; lastModified: string; }

export function GovernanceRules() {
  const [rules, setRules] = useState<Rule[]>(initialRules);
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", domain: "BOM", type: "Completeness", severity: "High", status: "Active" });

  const filtered = rules.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.id.toLowerCase().includes(q) || r.name.toLowerCase().includes(q);
    return matchSearch && (domainFilter === "All" || r.domain === domainFilter);
  });

  const handleCreate = () => {
    if (!form.name.trim()) return;
    const newId = `BR-${String(rules.length + 400).padStart(3, "0")}`;
    setRules([{ ...form, id: newId, lastModified: "Mar 12, 2026" }, ...rules]);
    setShowModal(false);
    setForm({ name: "", domain: "BOM", type: "Completeness", severity: "High", status: "Active" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Governance Rules</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Define and manage data governance rules across all master data domains.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-primary text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} /> Create Rule
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Rules", value: rules.length, color: "text-blue-700" },
          { label: "Active", value: rules.filter(r => r.status === "Active").length, color: "text-green-700" },
          { label: "Critical", value: rules.filter(r => r.severity === "Critical").length, color: "text-red-700" },
          { label: "Violations (Today)", value: "96", color: "text-amber-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-6 px-4 pb-6">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={`text-2xl font-bold mt-2 ${s.color}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Rule ID or Name…"
            className="w-full bg-card border border-border rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div className="relative">
          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="appearance-none bg-card border border-border rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none cursor-pointer"
          >
            <option value="All">Domain: All</option>
            <option>BOM</option>
            <option>Material</option>
            <option>Vendor</option>
            <option>Routing</option>
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Rule ID", "Rule Name", "Domain", "Type", "Severity", "Status", "Last Modified", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold text-foreground text-xs uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((rule) => (
                  <tr key={rule.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-primary">{rule.id}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{rule.name}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full font-medium">
                        <ShieldCheck size={10} /> {rule.domain}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{rule.type}</td>
                    <td className="px-4 py-3"><Badge variant={severityMap[rule.severity] ?? "default"}>{rule.severity}</Badge></td>
                    <td className="px-4 py-3"><Badge variant={statusMap[rule.status] ?? "default"}>{rule.status}</Badge></td>
                    <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">{rule.lastModified}</td>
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
          <div className="px-4 py-3 border-t border-border">
            <span className="text-xs text-muted-foreground">Showing {filtered.length} of {rules.length} rules</span>
          </div>
        </CardContent>
      </Card>

      {/* Create Rule Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-md mx-4">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="text-base font-bold text-foreground">Create Governance Rule</h2>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-muted text-muted-foreground transition-colors">
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1.5">Rule Name *</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Mandatory Components Check"
                  className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1.5">Domain</label>
                  <select value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none cursor-pointer">
                    <option>BOM</option><option>Material</option><option>Vendor</option><option>Routing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1.5">Rule Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none cursor-pointer">
                    <option>Completeness</option><option>Consistency</option><option>Data Quality</option><option>Structural</option><option>Compliance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1.5">Severity</label>
                  <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none cursor-pointer">
                    <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1.5">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none cursor-pointer">
                    <option>Active</option><option>Inactive</option><option>Draft</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors">Cancel</button>
              <button onClick={handleCreate} className="px-4 py-2 text-sm font-semibold bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                Create Rule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
