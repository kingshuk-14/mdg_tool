import { useState } from "react";
import {
  LayoutDashboard, Layers, Package, Truck, ShieldCheck, Activity,
  BarChart2, Settings, ChevronLeft, ChevronRight, LogOut, ChevronDown,
  FilePlus, Upload, FileText, Clock, CheckCircle, FileCheck, ChevronUp,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import logo from "../../logo.png";
import { useUser, ALL_USERS, UserRole, AppUser } from "../context/UserContext";

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  allowedRoles?: UserRole[];
}

interface NavSection {
  title: string;
  items: NavItem[];
  collapsible?: boolean;
  allowedRoles?: UserRole[];
}

const navSections: NavSection[] = [
  {
    title: "",
    items: [
      { icon: LayoutDashboard, label: "Dashboard",  path: "/" },
      { icon: BarChart2,       label: "Analytics",  path: "/analytics" },
    ],
  },
  {
    title: "BOM Management",
    collapsible: true,
    allowedRoles: ["admin", "bom-user"],
    items: [
      { icon: FilePlus,  label: "Create BOM",         path: "/create-bom" },
      { icon: Upload,    label: "Upload BOM",          path: "/upload-bom" },
      { icon: FileText,  label: "My Change Requests",  path: "/my-requests" },
      { icon: Layers,    label: "BOM List",            path: "/boms" },
    ],
  },
  {
    title: "Material Management",
    collapsible: true,
    allowedRoles: ["admin", "material-user"],
    items: [
      { icon: FilePlus,  label: "Create Material",     path: "/material/create" },
      { icon: Upload,    label: "Upload Material",     path: "/material/upload" },
      { icon: FileText,  label: "My Change Requests",  path: "/material/my-requests" },
      { icon: Package,   label: "Material List",       path: "/materials" },
    ],
  },
  {
    title: "Vendor Management",
    collapsible: true,
    allowedRoles: ["admin", "vendor-user"],
    items: [
      { icon: FilePlus,  label: "Create Vendor",       path: "/vendor/create" },
      { icon: Upload,    label: "Upload Vendor",       path: "/vendor/upload" },
      { icon: FileText,  label: "My Change Requests",  path: "/vendor/my-requests" },
      { icon: Truck,     label: "Vendor List",         path: "/vendors" },
    ],
  },
  {
    title: "Workflow",
    collapsible: true,
    items: [
      { icon: Clock,       label: "Pending Approvals",   path: "/pending-approvals" },
      { icon: CheckCircle, label: "Completed Requests",  path: "/completed-requests" },
      { icon: FileCheck,   label: "Change Documents",    path: "/change-documents" },
    ],
  },
  {
    title: "Governance",
    collapsible: true,
    allowedRoles: ["admin"],
    items: [
      { icon: ShieldCheck, label: "Rules",        path: "/rules" },
      { icon: Activity,    label: "ERP Monitor",  path: "/erp-monitoring" },
    ],
  },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({
    "BOM Management": true,
    "Material Management": true,
    "Vendor Management": true,
    "Workflow": true,
    "Governance": true,
  });
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const { currentUser, setCurrentUser, hasAccess } = useUser();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const toggleSection = (title: string) => {
    setCollapsedSections(prev => {
      const newState: Record<string, boolean> = {};
      // Set all sections to collapsed (true)
      Object.keys(prev).forEach(key => {
        newState[key] = true;
      });
      // Toggle the clicked section to open (false)
      newState[title] = !prev[title];
      return newState;
    });
  };

  const handleSelectUser = (user: AppUser) => {
    setCurrentUser(user);
    setUserDropdownOpen(false);
  };

  const visibleSections = navSections.filter(section =>
    !section.allowedRoles || hasAccess(section.allowedRoles)
  );

  return (
    <div
      className={`relative flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-sidebar-border min-h-[64px]">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src={logo} alt="Tata Logo" className="w-8 h-8 object-contain flex-shrink-0" />
          {!isCollapsed && (
            <div className="min-w-0">
              <div className="text-sidebar-foreground font-bold text-sm leading-tight truncate">BOM Governance</div>
              <div className="text-sidebar-foreground/40 text-[10px] leading-tight truncate">MDG Change Management</div>
            </div>
          )}
        </div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded-md hover:bg-sidebar-accent text-sidebar-foreground/40 hover:text-sidebar-foreground transition-colors flex-shrink-0"
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-3">
        {visibleSections.map((section, idx) => (
          <div key={idx} className="mb-1">
            {section.title && !isCollapsed && (
              <button
                onClick={() => section.collapsible && toggleSection(section.title)}
                className={`w-full flex items-center justify-between px-4 py-1.5 ${
                  section.collapsible ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span className="text-[10px] font-semibold text-sidebar-foreground/40 uppercase tracking-widest">
                  {section.title}
                </span>
                {section.collapsible && (
                  <ChevronDown
                    size={12}
                    className={`text-sidebar-foreground/40 transition-transform ${
                      collapsedSections[section.title] ? "-rotate-90" : ""
                    }`}
                  />
                )}
              </button>
            )}
            {!collapsedSections[section.title] && (
              <nav className="space-y-0.5 px-2">
                {section.items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm ${
                      isActive(item.path)
                        ? "bg-[#007AC2] text-white font-medium"
                        : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <item.icon size={17} className="flex-shrink-0" />
                    {!isCollapsed && <span>{item.label}</span>}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        ))}
      </div>

      {/* Settings */}
      <div className="border-t border-sidebar-border px-2 py-2">
        <Link
          to="/settings"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm ${
            isActive("/settings")
              ? "bg-[#007AC2] text-white font-medium"
              : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          }`}
          title={isCollapsed ? "Settings" : undefined}
        >
          <Settings size={17} className="flex-shrink-0" />
          {!isCollapsed && <span>Settings</span>}
        </Link>
      </div>

      {/* User Section */}
      <div className="border-t border-sidebar-border relative">
        <button
          onClick={() => !isCollapsed && setUserDropdownOpen(!userDropdownOpen)}
          className="w-full px-4 py-3 flex items-center gap-2.5 hover:bg-sidebar-accent transition-colors"
        >
          <div className={`w-7 h-7 rounded-full ${currentUser.avatarColor} flex items-center justify-center flex-shrink-0`}>
            <span className="text-white text-xs font-semibold">{currentUser.initials}</span>
          </div>
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0 text-left">
                <div className="text-xs text-sidebar-foreground font-medium truncate">{currentUser.name}</div>
                <div className="text-[10px] text-sidebar-foreground/40 truncate">{currentUser.roleLabel}</div>
              </div>
              {userDropdownOpen ? (
                <ChevronUp size={13} className="text-sidebar-foreground/40 flex-shrink-0" />
              ) : (
                <ChevronDown size={13} className="text-sidebar-foreground/40 flex-shrink-0" />
              )}
            </>
          )}
        </button>

        {/* User Dropdown */}
        {userDropdownOpen && !isCollapsed && (
          <div className="absolute bottom-full left-0 right-0 bg-sidebar border border-sidebar-border rounded-t-lg overflow-hidden shadow-lg z-50">
            <div className="px-3 py-2 border-b border-sidebar-border">
              <p className="text-[10px] font-semibold text-sidebar-foreground/40 uppercase tracking-widest">Switch User / Role</p>
            </div>
            {ALL_USERS.map((user) => (
              <button
                key={user.id}
                onClick={() => handleSelectUser(user)}
                className={`w-full px-3 py-2.5 flex items-center gap-2.5 transition-colors text-left ${
                  currentUser.id === user.id
                    ? "bg-[#007AC2]/10 text-sidebar-foreground"
                    : "hover:bg-sidebar-accent text-sidebar-foreground/70 hover:text-sidebar-foreground"
                }`}
              >
                <div className={`w-6 h-6 rounded-full ${user.avatarColor} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-[10px] font-bold">{user.initials}</span>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium truncate">{user.name}</div>
                  <div className="text-[10px] text-sidebar-foreground/40 truncate">{user.roleLabel}</div>
                </div>
                {currentUser.id === user.id && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#007AC2] flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Logout */}
        {!isCollapsed && (
          <button className="absolute bottom-3 right-3 text-sidebar-foreground/40 hover:text-sidebar-foreground transition-colors">
            <LogOut size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
