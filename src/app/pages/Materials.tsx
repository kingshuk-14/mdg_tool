import { useState } from "react";
import { Search, Download, ChevronDown, ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";
import { Card, CardContent } from "../components/Card";
import { Badge } from "../components/Badge";

const materialsData = [
  { id: "MAT-100293", description: "Chassis Frame Steel 5mm",     type: "Raw Material",   plant: "1000 (Pune)", uom: "KG",  status: "Active",      lastUpdated: "Oct 24, 2023" },
  { id: "MAT-100488", description: "Aluminum Alloy Billet 6061",  type: "Raw Material",   plant: "1000 (Pune)", uom: "KG",  status: "Active",      lastUpdated: "Oct 25, 2023" },
  { id: "MAT-100552", description: "Assembly Line 4 Component",   type: "Semi-Finished",  plant: "2000 (JSR)",  uom: "EA",  status: "In Review",   lastUpdated: "Oct 26, 2023" },
  { id: "MAT-100611", description: "Lithium Cell Pack 18650",      type: "Purchased",      plant: "3000 (SND)",  uom: "EA",  status: "Active",      lastUpdated: "Oct 26, 2023" },
  { id: "MAT-100720", description: "High-Strength Bolt M12x50",    type: "Consumable",     plant: "1000 (Pune)", uom: "PC",  status: "Active",      lastUpdated: "Oct 27, 2023" },
  { id: "MAT-100888", description: "Polyurethane Foam Sheet",      type: "Raw Material",   plant: "2000 (JSR)",  uom: "M2",  status: "Obsolete",    lastUpdated: "Oct 27, 2023" },
  { id: "MAT-101002", description: "LED Headlight PCB Assembly",   type: "Purchased",      plant: "1000 (Pune)", uom: "EA",  status: "Active",      lastUpdated: "Oct 28, 2023" },
  { id: "MAT-101120", description: "Suspension Spring Rate 30N",   type: "Purchased",      plant: "3000 (SND)",  uom: "EA",  status: "In Review",   lastUpdated: "Oct 28, 2023" },
];

const statusConfig: Record<string, "success" | "warning" | "default" | "error"> = {
  Active: "success",
  "In Review": "warning",
  Obsolete: "default",
  Blocked: "error",
};

const qualityScores: Record<string, number> = {
  "MAT-100293": 99, "MAT-100488": 97, "MAT-100552": 91, "MAT-100611": 98,
  "MAT-100720": 100, "MAT-100888": 72, "MAT-101002": 95, "MAT-101120": 88,
};

export function Materials() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = materialsData.filter((m) => {
    const q = search.toLowerCase();
    const matchSearch = !q || m.id.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
    const matchType = typeFilter === "All" || m.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Material Master Data</h1>
        <p className="text-sm text-muted-foreground mt-1.5">Manage material master records across all plants and domains.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {[
          { label: "Total Materials", value: "48,392", color: "text-blue-700" },
          { label: "Active", value: "41,205", color: "text-green-700" },
          { label: "In Review", value: "2,847", color: "text-amber-600" },
          { label: "Avg Quality Score", value: "96.5%", color: "text-indigo-700" },
        ].map((s) => (
          <Card key={s.label} className="shadow-sm hover:shadow-md transition-all">
            <CardContent className="pt-6 px-6 pb-6">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{s.label}</p>
              <p className={`text-3xl font-bold mt-3 ${s.color}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <Card className="shadow-sm hover:shadow-md transition-all bg-muted/40 border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Material ID or Description…"
                className="w-full bg-card border border-border rounded-lg pl-9.5 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-medium"
              />
            </div>
            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="appearance-none bg-card border border-border rounded-lg pl-4 pr-9 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all cursor-pointer font-medium"
              >
                <option value="All">Type: All</option>
                <option>Raw Material</option>
                <option>Purchased</option>
                <option>Semi-Finished</option>
                <option>Consumable</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
            <button className="flex items-center gap-2 border border-border rounded-lg px-4 py-2.5 text-sm text-muted-foreground hover:border-primary/60 hover:bg-muted dark:hover:bg-muted/50 bg-card transition-all shadow-sm hover:shadow-md font-medium">
              <Download size={16} /> Export
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="shadow-sm hover:shadow-md transition-all">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50 bg-muted/20">
                  {["Material ID", "Description", "Type", "Plant", "UoM", "Status", "Quality Score", "Last Updated", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-4 text-left font-semibold text-foreground text-xs uppercase tracking-widest whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filtered.map((m) => {
                  const score = qualityScores[m.id] ?? 95;
                  const scoreColor = score >= 95 ? "text-green-600" : score >= 85 ? "text-amber-600" : "text-red-600";
                  return (
                    <tr key={m.id} className="hover:bg-muted/60 transition-colors duration-150">
                      <td className="px-5 py-4 font-semibold text-primary">{m.id}</td>
                      <td className="px-5 py-4 text-foreground">{m.description}</td>
                      <td className="px-5 py-4 text-muted-foreground">{m.type}</td>
                      <td className="px-5 py-4 text-muted-foreground whitespace-nowrap">{m.plant}</td>
                      <td className="px-5 py-4 text-muted-foreground">{m.uom}</td>
                      <td className="px-5 py-4"><Badge variant={statusConfig[m.status] ?? "default"} className="font-medium">{m.status}</Badge></td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div className={`h-full rounded-full transition-all ${score >= 95 ? "bg-green-500" : score >= 85 ? "bg-amber-400" : "bg-red-500"}`} style={{ width: `${score}%` }} />
                          </div>
                          <span className={`text-xs font-semibold ${scoreColor} whitespace-nowrap`}>{score}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground/80 text-xs whitespace-nowrap">{m.lastUpdated}</td>
                      <td className="px-5 py-4">
                        <button className="p-2 rounded hover:bg-muted text-muted-foreground transition-colors hover:text-foreground">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-5 py-4 border-t border-border/50 bg-muted/10">
            <span className="text-xs text-muted-foreground font-medium">Showing 1 to {filtered.length} of 48,392 entries</span>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"><ChevronLeft size={15} /></button>
              {[1, 2, 3].map((p) => (
                <button key={p} className={`w-8 h-8 rounded border text-xs font-semibold transition-all ${p === 1 ? "bg-primary border-primary text-white shadow-sm" : "border-border text-muted-foreground hover:bg-muted/60"}`}>{p}</button>
              ))}
              <button className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"><ChevronRight size={15} /></button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
