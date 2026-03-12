import { useState } from "react";
import { RefreshCw, Download, AlertTriangle, XCircle, Maximize2, Database, Server, Cpu, Building2, Link2, Layers, Package, Truck, GitMerge } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Badge } from "../components/Badge";

const erpSystems = [
  {
    name: "SAP S/4HANA",
    status: "Online",
    statusVariant: "success" as const,
    dotColor: "bg-green-500",
    queue: 12,
    queueLabel: "items",
    queueColor: "text-foreground",
    lastSync: "2m ago",
    Icon: Database,
  },
  {
    name: "Oracle EBS",
    status: "Degraded",
    statusVariant: "warning" as const,
    dotColor: "bg-amber-500",
    queue: 145,
    queueLabel: "(delayed)",
    queueColor: "text-red-600 font-bold",
    lastSync: "45m latency",
    latency: true,
    Icon: Server,
  },
  {
    name: "Legacy MES",
    status: "Online",
    statusVariant: "success" as const,
    dotColor: "bg-green-500",
    queue: 0,
    queueLabel: "items",
    queueColor: "text-foreground",
    lastSync: "15m ago",
    Icon: Cpu,
  },
];

const qualityScorecard = [
  { domain: "Bill of Materials", score: 99.2, Icon: Layers, color: "bg-green-500" },
  { domain: "Material Master",   score: 96.5, Icon: Package, color: "bg-blue-500" },
  { domain: "Vendor Master",     score: 82.1, belowTarget: true, Icon: Truck, color: "bg-red-500" },
  { domain: "Routings",          score: 94.8, Icon: GitMerge, color: "bg-blue-400" },
];

const syncErrors = [
  {
    timestamp: "Today, 10:45 AM",
    system: "Oracle EBS",
    entityId: "MAT-100488",
    description: "Connection timeout while pushing material update. Payload queued.",
    severity: "Warning" as const,
    action: "Retry Sync",
  },
  {
    timestamp: "Today, 09:12 AM",
    system: "MDM Rule Engine",
    entityId: "VEN-50021",
    description: "Data Quality Validation Failed: Missing Tax ID configuration.",
    severity: "Critical" as const,
    action: "View Record",
  },
  {
    timestamp: "Yesterday, 16:30 PM",
    system: "SAP S/4HANA",
    entityId: "BOM-89924",
    description: "Unit of Measure 'EA' not mapped correctly for target plant 3000.",
    severity: "Critical" as const,
    action: "Fix Mapping",
  },
];

const overallSyncRate = 98.4;

export function ERPMonitoring() {
  const [lastRefreshed] = useState("Just now");

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Integration & Data Quality Monitor</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Real-time health of ERP pipelines and master data compliance across domains.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <RefreshCw size={13} className="animate-spin" style={{ animationDuration: "3s" }} />
            Last updated: {lastRefreshed}
          </div>
          <div className="relative">
            <select className="appearance-none bg-card border border-border rounded-lg pl-3 pr-7 py-2 text-xs focus:outline-none cursor-pointer">
              <option>Past 24 Hours</option>
              <option>Past 7 Days</option>
              <option>Past 30 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* ERP System Status + Overall Sync Rate */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {erpSystems.map((sys) => (
          <Card key={sys.name}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <sys.Icon size={16} className="text-muted-foreground" />
                  </div>
                  <span className="font-semibold text-sm text-foreground">{sys.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${sys.dotColor} animate-pulse`} />
                  <span className={`text-xs font-semibold ${sys.status === "Online" ? "text-green-600" : "text-amber-600"}`}>{sys.status}</span>
                </div>
              </div>
              <div className="mt-2">
                <p className="text-xs text-muted-foreground">Sync Queue</p>
                <p className={`text-xl font-bold mt-0.5 ${sys.queueColor}`}>
                  {sys.queue} <span className="text-xs font-normal text-muted-foreground">{sys.queueLabel}</span>
                </p>
              </div>
              <p className={`text-xs mt-1 ${sys.latency ? "text-red-500 font-medium" : "text-muted-foreground"}`}>
                {sys.latency ? `Latency: ${sys.lastSync}` : `Last sync: ${sys.lastSync}`}
              </p>
            </CardContent>
          </Card>
        ))}

        {/* Overall Sync Success Rate */}
        <Card className="bg-[#161616] text-white border-[#2A2A2A]">
          <CardContent className="p-4">
            <p className="text-xs text-black">Overall Sync Success Rate</p>
            <div className="flex items-end gap-2 mt-1">
              <p className="text-3xl font-bold text-black">{overallSyncRate}%</p>
              <span className="text-green-400 text-sm font-medium mb-1">+0.2%</span>
            </div>
            <div className="flex items-end gap-0.5 mt-3">
              {[3, 4, 3, 5, 4, 5, 6, 7, 6, 8, 7, 8].map((h, i) => (
                <div
                  key={i}
                  className={`w-2 rounded-sm ${i >= 8 ? "bg-amber-400" : "bg-[#007AC2]/70"}`}
                  style={{ height: `${h * 3}px` }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Flow + Quality Scorecard */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Data Flow Architecture */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-3 border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Data Flow Architecture</CardTitle>
              <button className="p-1 rounded hover:bg-muted text-muted-foreground transition-colors">
                <Maximize2 size={14} />
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center justify-center gap-4">
              {/* Source ERPs */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-28 h-20 border-2 border-border rounded-xl flex flex-col items-center justify-center bg-muted/50 relative">
                  <Cpu size={24} className="text-amber-500" />
                  <span className="text-xs font-semibold text-foreground mt-1">Source ERPs</span>
                  <span className="text-[10px] text-amber-600 font-medium">1 Alert</span>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">!</span>
                  </div>
                </div>
                <span className="text-xs text-amber-500 font-medium">Processing</span>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-0.5 bg-amber-400 relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-[6px] border-l-amber-400 border-y-[4px] border-y-transparent" />
                </div>
              </div>

              {/* MDM Hub */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-28 h-20 border-2 border-[#007AC2] rounded-xl flex flex-col items-center justify-center bg-[#007AC2]/5 shadow-md">
                  <Link2 size={24} className="text-[#007AC2]" />
                  <span className="text-xs font-bold text-[#007AC2] mt-1">MDM Hub</span>
                  <span className="text-[10px] text-green-600 font-medium">Optimal</span>
                </div>
                <span className="text-xs text-green-500 font-medium">Published</span>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-0.5 bg-green-400 relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-[6px] border-l-green-400 border-y-[4px] border-y-transparent" />
                </div>
              </div>

              {/* Target MES */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-28 h-20 border-2 border-border rounded-xl flex flex-col items-center justify-center bg-muted/50">
                  <Building2 size={24} className="text-muted-foreground" />
                  <span className="text-xs font-semibold text-foreground mt-1">Target MES</span>
                  <span className="text-[10px] text-green-600 font-medium">Synced</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Quality Scorecard */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3 border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Data Quality by Domain</CardTitle>
              <button className="text-xs text-primary hover:underline font-medium">View Details</button>
            </div>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {qualityScorecard.map((item) => (
              <div key={item.domain}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-muted flex items-center justify-center">
                      <item.Icon size={13} className="text-muted-foreground" />
                    </div>
                    <span className="text-sm text-foreground font-medium">{item.domain}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-sm font-bold ${item.belowTarget ? "text-red-600" : "text-foreground"}`}>{item.score}%</span>
                    {item.belowTarget && <span className="text-[10px] text-red-500 font-medium">(Below target)</span>}
                  </div>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.score}%`, transition: "width 0.5s ease" }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Sync Error Log */}
      <Card>
        <CardHeader className="pb-3 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-sm font-semibold">
                Recent Sync Errors & Warnings
                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700">3 Active Issues</span>
              </CardTitle>
            </div>
            <button className="flex items-center gap-1.5 border border-border rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:border-primary bg-card transition-colors">
              <Download size={12} /> Export Log
            </button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Timestamp", "System Node", "Entity / ID", "Error Description", "Severity", "Action"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold text-foreground text-xs uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {syncErrors.map((err, idx) => (
                  <tr key={idx} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">{err.timestamp}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{err.system}</td>
                    <td className="px-4 py-3 font-semibold text-primary">{err.entityId}</td>
                    <td className="px-4 py-3 text-muted-foreground max-w-sm">{err.description}</td>
                    <td className="px-4 py-3">
                      {err.severity === "Critical"
                        ? <span className="flex items-center gap-1 text-xs text-red-600 font-semibold"><XCircle size={13} /> Critical</span>
                        : <span className="flex items-center gap-1 text-xs text-amber-600 font-semibold"><AlertTriangle size={13} /> Warning</span>
                      }
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-xs text-primary font-semibold hover:underline">{err.action}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
