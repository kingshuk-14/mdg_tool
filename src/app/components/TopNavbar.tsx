import { Bell, Search, Sun, Moon, Plus, HelpCircle, X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useUser } from "../context/UserContext";

interface Notification {
  id: string;
  type: "success" | "warning" | "info";
  title: string;
  message: string;
  timestamp: string;
}

export function TopNavbar() {
  const { theme, toggleTheme } = useTheme();
  const { currentUser } = useUser();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "success",
      title: "Material Updated",
      message: "Material MAT-001 has been successfully updated by John Doe",
      timestamp: "5 minutes ago",
    },
    {
      id: "2",
      type: "warning",
      title: "Pending Approval",
      message: "BOM change request BOM-045 requires your approval",
      timestamp: "30 minutes ago",
    },
    {
      id: "3",
      type: "info",
      title: "Sync Completed",
      message: "ERP synchronization completed with 98.4% success rate",
      timestamp: "1 hour ago",
    },
  ]);

  const removeNotification = (id: string) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const getNotificationIcon = (type: "success" | "warning" | "info") => {
    switch (type) {
      case "success":
        return <CheckCircle size={16} className="text-green-500" />;
      case "warning":
        return <AlertCircle size={16} className="text-amber-500" />;
      case "info":
        return <Info size={16} className="text-blue-500" />;
    }
  };

  const getNotificationBgColor = (type: "success" | "warning" | "info") => {
    switch (type) {
      case "success":
        return "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800";
      case "warning":
        return "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800";
      case "info":
        return "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800";
    }
  };

  return (
    <div className="h-16 bg-sidebar border-b border-sidebar-border px-6 flex items-center justify-between gap-4">
      {/* Search Bar */}
      <div className="flex-1 max-w-lg">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-sidebar-foreground/40" />
          <input
            type="text"
            placeholder="Search BOMs, Materials, Vendors..."
            className="w-full bg-sidebar-accent border border-sidebar-border rounded-full pl-9 pr-4 py-2 text-sm text-sidebar-foreground placeholder-muted-foreground focus:outline-none focus:border-[#007AC2] transition-colors"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-1.5">
        <button className="p-2 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors">
          <Plus size={18} />
        </button>

        <button className="p-2 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors">
          <HelpCircle size={18} />
        </button>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors"
          title="Toggle theme"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#007AC2] rounded-full text-white text-[9px] font-bold flex items-center justify-center">{notifications.length}</span>
        </button>

        {/* Notifications Panel */}
        {showNotifications && (
          <div className="absolute top-16 right-6 w-96 bg-background border border-border rounded-lg shadow-xl z-50">
            <div className="border-b border-border px-4 py-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
              <button
                onClick={() => setShowNotifications(false)}
                className="p-1 hover:bg-muted rounded transition-colors text-muted-foreground hover:text-foreground"
              >
                <X size={16} />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.length > 0 ? (
                <div className="divide-y divide-border">
                  {notifications.map(notif => (
                    <div key={notif.id} className={`p-3 border-l-4 ${notif.type === "success" ? "border-l-green-500" : notif.type === "warning" ? "border-l-amber-500" : "border-l-blue-500"}`}>
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notif.type)}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">{notif.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{notif.message}</p>
                          <p className="text-[11px] text-muted-foreground/60 mt-1">{notif.timestamp}</p>
                        </div>
                        <button
                          onClick={() => removeNotification(notif.id)}
                          className="p-1 hover:bg-muted rounded transition-colors flex-shrink-0 text-muted-foreground hover:text-foreground"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-8 text-center">
                  <p className="text-sm text-muted-foreground">No notifications</p>
                </div>
              )}
            </div>
            {notifications.length > 0 && (
              <div className="border-t border-border px-4 py-2 text-center">
                <button className="text-xs text-primary hover:underline font-medium">Clear all</button>
              </div>
            )}
          </div>
        )}

        <div className="ml-1 flex items-center gap-2">
          <button
            className={`w-8 h-8 rounded-full ${currentUser.avatarColor} flex items-center justify-center text-white text-xs font-bold hover:opacity-90 transition-opacity`}
            title={currentUser.name}
          >
            {currentUser.initials}
          </button>
        </div>
      </div>
    </div>
  );
}
