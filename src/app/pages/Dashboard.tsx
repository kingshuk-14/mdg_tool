import { Link, useNavigate } from "react-router";
import {
  Layers, TrendingUp, TrendingDown, Clock, ShieldCheck, RefreshCw,
  AlertTriangle, AlertCircle, ArrowRight, Plus, Download, Edit3, BookOpen,
  CheckCircle2, Activity,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/Card";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { pendingCount, completedCount } from "../data/requests";

const kpiCards = [
  {
    title: "Total Active BOMs",
    value: "14,285",
    change: "+3.2% from last month",
    changePositive: true,
    icon: Layers,
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600 dark:text-blue-400",
    accent: "border-t-blue-500",
  },
  {
    title: "Pending Approvals",
    value: String(pendingCount),
    change: `${pendingCount} require action`,
    changePositive: false,
    icon: Clock,
    iconBg: "bg-orange-100 dark:bg-orange-900/30",
    iconColor: "text-orange-600 dark:text-orange-400",
    accent: "border-t-orange-500",
  },
  {
    title: "Data Quality Score",
    value: "96.4%",
    change: "Target: 98.0%",
    changePositive: false,
    sub: "Target",
    icon: ShieldCheck,
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    accent: "border-t-indigo-500",
  },
  {
    title: "ERP Sync Success",
    value: "99.8%",
    change: "Last 24 hours",
    changePositive: true,
    icon: RefreshCw,
    iconBg: "bg-green-100 dark:bg-green-900/30",
    iconColor: "text-green-600 dark:text-green-400",
    accent: "border-t-green-500",
    bars: true,
  },
];

const recentActivity = [
  {
    initials: "SJ",
    color: "bg-[#007AC2]",
    text: (<><span className="font-semibold text-foreground">Sarah Jones</span> approved BOM revision v03 for <span className="text-primary cursor-pointer hover:underline">Material #100293</span></>),
    time: "10 mins ago · Plant 1000",
    badge: "Approved",
    badgeVariant: "info" as const,
  },
  {
    initials: "MK",
    color: "bg-slate-500",
    text: (<><span className="font-semibold text-foreground">Mike Kumar</span> created draft BOM for new Assembly Line 4 <span className="text-primary cursor-pointer hover:underline">Material #100552</span></>),
    time: "1 hour ago · Plant 2000",
    badge: "Draft",
    badgeVariant: "default" as const,
  },
  {
    initials: "SYS",
    color: "bg-cyan-600",
    isSystem: true,
    text: (<><span className="font-semibold text-foreground">System</span> completed automated Data Quality check</>),
    time: "2 hours ago · Global",
    badge: "Completed",
    badgeVariant: "success" as const,
  },
  {
    initials: "PL",
    color: "bg-purple-600",
    text: (<><span className="font-semibold text-foreground">Priya Lal</span> updated effectivity dates for <span className="text-primary cursor-pointer hover:underline">Material #100488</span></>),
    time: "4 hours ago · Plant 1000",
    badge: "In Review",
    badgeVariant: "warning" as const,
  },
  {
    initials: "RJ",
    color: "bg-teal-600",
    text: (<><span className="font-semibold text-foreground">Rahul Jain</span> submitted mass change request for Vendor Parts</>),
    time: "5 hours ago · Plant 3000",
    badge: "In Review",
    badgeVariant: "warning" as const,
  },
];

const governanceAlerts = [
  {
    level: "Critical",
    domain: "Data Quality",
    borderColor: "border-l-red-500",
    titleColor: "text-red-600",
    bg: "bg-red-50 dark:bg-red-900/10",
    icon: AlertCircle,
    iconColor: "text-red-500",
    message: "BOM #89921 missing mandatory component weights. ERP sync blocked.",
    time: "2m ago",
    action: "Fix Issue",
    actionPath: "/boms",
  },
  {
    level: "Warning",
    domain: "SLA Breach",
    borderColor: "border-l-orange-500",
    titleColor: "text-orange-600",
    bg: "bg-orange-50 dark:bg-orange-900/10",
    icon: AlertTriangle,
    iconColor: "text-orange-500",
    message: "5 Draft BOMs exceeding 14-day SLA for review in Plant 1000.",
    time: "1h ago",
    action: "View Queue",
    actionPath: "/pending-approvals",
  },
  {
    level: "Warning",
    domain: "Rule Violation",
    borderColor: "border-l-orange-500",
    titleColor: "text-orange-600",
    bg: "bg-orange-50 dark:bg-orange-900/10",
    icon: AlertTriangle,
    iconColor: "text-orange-500",
    message: "Data Quality score dropped below 95% threshold for Material Group 'Packaging'.",
    time: "3h ago",
    action: "View Scorecard",
    actionPath: "/analytics",
  },
];

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title} className={`relative overflow-hidden border-t-4 ${kpi.accent} transition-all duration-300 hover:shadow-md dark:hover:shadow-lg hover:-translate-y-1`}>
            <CardContent className="pt-7 px-6 pb-6">
              <div className="flex items-start justify-between gap-4">
                {/* Left: all text */}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{kpi.title}</p>
                  <p className="text-3xl font-bold text-foreground mt-2.5 leading-tight">{kpi.value}</p>
                  {kpi.changePositive ? (
                    <div className="flex items-center gap-1.5 mt-3">
                      <TrendingUp size={14} className="text-green-600 flex-shrink-0" />
                      <span className="text-sm text-green-600 font-semibold">{kpi.change}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 mt-3">
                      {kpi.sub === "Target" ? (
                        <span className="text-sm text-muted-foreground font-medium">{kpi.change}</span>
                      ) : (
                        <>
                          <TrendingDown size={14} className="text-orange-500 flex-shrink-0" />
                          <span className="text-sm text-orange-500 font-semibold">{kpi.change}</span>
                        </>
                      )}
                    </div>
                  )}
                  {kpi.bars && (
                    <div className="flex items-end gap-1 mt-3.5">
                      {[1,2,3,4,5,6,7].map((b) => (
                        <div key={b} className={`flex-1 rounded-sm transition-all ${b <= 6 ? "bg-green-500" : "bg-orange-400"}`} style={{ height: `${10 + b * 3}px` }} />
                      ))}
                    </div>
                  )}
                </div>
                {/* Right: icon box */}
                <div className={`w-12 h-12 rounded-xl ${kpi.iconBg} flex items-center justify-center flex-shrink-0 transition-colors`}>
                  <kpi.icon size={24} className={kpi.iconColor} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Middle Row: Activity + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-5">
        {/* Recent Master Data Activity */}
        <Card className="lg:col-span-3 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="pb-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Recent Master Data Activity</CardTitle>
              </div>
              <Link to="/boms">
                <button className="text-xs text-primary hover:text-primary/80 hover:underline flex items-center gap-1.5 font-semibold transition-colors">
                  View All <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/40">
              {recentActivity.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3.5 px-6 py-4 hover:bg-muted/40 transition-colors duration-200">
                  <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-sm`}>
                    {item.isSystem ? <Activity size={15} strokeWidth={1.5} /> : item.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground/90 leading-relaxed">{item.text}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1">{item.time}</p>
                  </div>
                  <Badge variant={item.badgeVariant} className="flex-shrink-0 text-xs font-medium">
                    {item.badge}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Governance Alerts */}
        <Card className="lg:col-span-2 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="pb-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Governance Alerts</CardTitle>
              <Link to="/rules">
                <button className="text-xs text-primary hover:text-primary/80 hover:underline font-semibold transition-colors">View All</button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-3.5">
            {governanceAlerts.map((alert, idx) => (
              <div key={idx} className={`border-l-4 ${alert.borderColor} ${alert.bg} rounded-r-lg p-4 transition-all hover:shadow-sm`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <alert.icon size={14} className={alert.iconColor} />
                    <span className={`text-xs font-bold ${alert.titleColor}`}>{alert.level} · {alert.domain}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-medium">{alert.time}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">{alert.message}</p>
                <button
                  onClick={() => navigate(alert.actionPath)}
                  className={`text-xs font-semibold ${alert.titleColor} hover:underline flex items-center gap-1`}
                >
                  {alert.action} <ArrowRight size={10} />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <Link to="/create-bom">
          <button className="w-full flex items-center justify-center gap-2.5 bg-primary hover:bg-primary/90 text-white font-semibold py-3.5 px-5 rounded-lg transition-all duration-300 text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0">
            <Plus size={17} strokeWidth={2.5} /> Create BOM
          </button>
        </Link>
        <Link to="/upload-bom">
          <button className="w-full flex items-center justify-center gap-2.5 bg-white dark:bg-card border border-border hover:border-primary/60 hover:bg-muted dark:hover:bg-muted/50 text-foreground font-semibold py-3.5 px-5 rounded-lg transition-all duration-300 text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0">
            <Download size={17} strokeWidth={2} className="text-primary" /> Import from ERP
          </button>
        </Link>
        <Link to="/boms">
          <button className="w-full flex items-center justify-center gap-2.5 bg-white dark:bg-card border border-border hover:border-primary/60 hover:bg-muted dark:hover:bg-muted/50 text-foreground font-semibold py-3.5 px-5 rounded-lg transition-all duration-300 text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0">
            <Edit3 size={17} strokeWidth={2} className="text-primary" /> Bulk Update
          </button>
        </Link>
        <Link to="/rules">
          <button className="w-full flex items-center justify-center gap-2.5 bg-white dark:bg-card border border-border hover:border-primary/60 hover:bg-muted dark:hover:bg-muted/50 text-foreground font-semibold py-3.5 px-5 rounded-lg transition-all duration-300 text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0">
            <BookOpen size={17} strokeWidth={2} className="text-primary" /> Define Rule
          </button>
        </Link>
      </div>
    </div>
  );
}
