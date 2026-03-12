import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line, Area, AreaChart,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/Card";
import { TrendingUp, ShieldCheck, AlertTriangle, CheckCircle2 } from "lucide-react";

const bomCreationTrend = [
  { month: "Sep", created: 1120, approved: 980, rejected: 45 },
  { month: "Oct", created: 1340, approved: 1190, rejected: 62 },
  { month: "Nov", created: 1280, approved: 1100, rejected: 58 },
  { month: "Dec", created: 950, approved: 870, rejected: 30 },
  { month: "Jan", created: 1480, approved: 1320, rejected: 71 },
  { month: "Feb", created: 1560, approved: 1410, rejected: 65 },
  { month: "Mar", created: 1620, approved: 1500, rejected: 48 },
];

const slaPerformance = [
  { plant: "Plant 1000", onTime: 92, breached: 8 },
  { plant: "Plant 2000", onTime: 87, breached: 13 },
  { plant: "Plant 3000", onTime: 95, breached: 5 },
  { plant: "Plant 4000", onTime: 78, breached: 22 },
  { plant: "Plant 5000", onTime: 91, breached: 9 },
];

const ruleViolations = [
  { name: "BOM", value: 34, color: "#1F3A8A" },
  { name: "Material", value: 21, color: "#2563EB" },
  { name: "Vendor", value: 18, color: "#F59E0B" },
  { name: "Routing", value: 9, color: "#10B981" },
  { name: "Effectivity", value: 14, color: "#EF4444" },
];

const qualityTrend = [
  { week: "W1", bom: 97.2, material: 94.8, vendor: 80.1 },
  { week: "W2", bom: 98.1, material: 95.2, vendor: 81.5 },
  { week: "W3", bom: 97.8, material: 95.9, vendor: 80.8 },
  { week: "W4", bom: 98.5, material: 96.1, vendor: 82.3 },
  { week: "W5", bom: 99.1, material: 96.5, vendor: 81.9 },
  { week: "W6", bom: 98.8, material: 96.3, vendor: 82.1 },
  { week: "W7", bom: 99.2, material: 96.5, vendor: 82.1 },
];

const summaryKPIs = [
  { label: "Total BOM Changes (YTD)", value: "9,350", sub: "+18% vs last year", color: "text-blue-700", iconName: "TrendingUp", bg: "bg-blue-50" },
  { label: "Avg Approval Time", value: "2.4 days", sub: "Target: 3 days", color: "text-green-700", iconName: "CheckCircle2", bg: "bg-green-50" },
  { label: "Active Rule Violations", value: "96", sub: "38 critical, 58 warnings", color: "text-red-700", iconName: "AlertTriangle", bg: "bg-red-50" },
  { label: "Avg Data Quality", value: "96.4%", sub: "Target: 98.0%", color: "text-indigo-700", iconName: "ShieldCheck", bg: "bg-indigo-50" },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics &amp; Reporting</h1>
        <p className="text-sm text-muted-foreground mt-1.5">Enterprise MDM performance metrics and data quality insights</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        <Card className="shadow-sm hover:shadow-md transition-all"><CardContent className="pt-6 px-6 pb-6"><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total BOM Changes (YTD)</p><p className="text-3xl font-bold mt-3 text-blue-700">9,350</p><p className="text-sm text-muted-foreground/80 mt-2.5 font-medium">+18% vs last year</p></CardContent></Card>
        <Card className="shadow-sm hover:shadow-md transition-all"><CardContent className="pt-6 px-6 pb-6"><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Avg Approval Time</p><p className="text-3xl font-bold mt-3 text-green-700">2.4 days</p><p className="text-sm text-muted-foreground/80 mt-2.5 font-medium">Target: 3 days</p></CardContent></Card>
        <Card className="shadow-sm hover:shadow-md transition-all"><CardContent className="pt-6 px-6 pb-6"><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Active Rule Violations</p><p className="text-3xl font-bold mt-3 text-red-700">96</p><p className="text-sm text-muted-foreground/80 mt-2.5 font-medium">38 critical, 58 warnings</p></CardContent></Card>
        <Card className="shadow-sm hover:shadow-md transition-all"><CardContent className="pt-6 px-6 pb-6"><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Avg Data Quality</p><p className="text-3xl font-bold mt-3 text-indigo-700">96.4%</p><p className="text-sm text-muted-foreground/80 mt-2.5 font-medium">Target: 98.0%</p></CardContent></Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
        <Card className="lg:col-span-2 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="pb-4 border-b border-border/50">
            <CardTitle className="text-base font-semibold">BOM Creation Trends</CardTitle>
            <CardDescription className="text-sm text-muted-foreground/80">Monthly BOM lifecycle activity across all plants</CardDescription>
          </CardHeader>
          <CardContent className="pt-5 px-0 pb-0">
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={bomCreationTrend} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0", fontSize: "12px" }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area type="monotone" dataKey="created" stroke="#2563EB" fill="url(#colorCreated)" strokeWidth={2} name="Created" dot={false} />
                  <Area type="monotone" dataKey="approved" stroke="#10B981" fill="url(#colorApproved)" strokeWidth={2} name="Approved" dot={false} />
                  <Line type="monotone" dataKey="rejected" stroke="#EF4444" strokeWidth={1.5} strokeDasharray="4 2" name="Rejected" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-all">
          <CardHeader className="pb-4 border-b border-border/50">
            <CardTitle className="text-base font-semibold">Rule Violations by Domain</CardTitle>
            <CardDescription className="text-sm text-muted-foreground/80">Current active violations</CardDescription>
          </CardHeader>
          <CardContent className="pt-5 px-6 pb-6">
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={ruleViolations} cx="50%" cy="50%" outerRadius={80} innerRadius={40} paddingAngle={2} dataKey="value">
                    {ruleViolations.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {ruleViolations.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        <Card className="shadow-sm hover:shadow-md transition-all">
          <CardHeader className="pb-4 border-b border-border/50">
            <CardTitle className="text-base font-semibold">Approval SLA Performance by Plant</CardTitle>
            <CardDescription className="text-sm text-muted-foreground/80">% of approvals completed within SLA</CardDescription>
          </CardHeader>
          <CardContent className="pt-5 px-0 pb-0">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={slaPerformance} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                  <XAxis type="number" domain={[0, 100]} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                  <YAxis type="category" dataKey="plant" fontSize={11} tickLine={false} axisLine={false} width={70} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0", fontSize: "12px" }} formatter={(v) => [`${v}%`]} />
                  <Bar dataKey="onTime" stackId="a" fill="#10B981" name="On Time" />
                  <Bar dataKey="breached" stackId="a" fill="#FCA5A5" name="SLA Breached" radius={[0, 4, 4, 0]} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-all">
          <CardHeader className="pb-4 border-b border-border/50">
            <CardTitle className="text-base font-semibold">Data Quality Score Trends</CardTitle>
            <CardDescription className="text-sm text-muted-foreground/80">Weekly data quality by master data domain</CardDescription>
          </CardHeader>
          <CardContent className="pt-5 px-0 pb-0">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={qualityTrend} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="week" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis domain={[75, 100]} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0", fontSize: "12px" }} formatter={(v) => [`${v}%`]} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="bom" stroke="#1F3A8A" strokeWidth={2} name="BOM" dot={false} />
                  <Line type="monotone" dataKey="material" stroke="#2563EB" strokeWidth={2} name="Material" dot={false} />
                  <Line type="monotone" dataKey="vendor" stroke="#F59E0B" strokeWidth={2} name="Vendor" dot={false} strokeDasharray="4 2" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
