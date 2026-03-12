import { useState, useEffect } from "react";
import { Save, Moon, Sun, Bell, Lock, User, LogOut, ChevronRight, Shield, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/Card";
import { Button } from "../components/Button";
import { useTheme } from "../context/ThemeContext";
import { useUser } from "../context/UserContext";

interface SettingsSection {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { currentUser } = useUser();
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "John Doe",
    email: "john.doe@company.com",
    phone: "+1 (555) 123-4567",
    department: "Supply Chain",
    role: "MDM Administrator",
    notifications: true,
    emailAlerts: true,
    dataExport: true,
    twoFactor: false,
    sessionTimeout: 30,
    language: "English",
  });

  // Update form data when current user changes
  useEffect(() => {
    setFormData({
      fullName: currentUser.name,
      email: "user@company.com",
      phone: "+1 (555) 000-0000",
      department: "Not Specified",
      role: currentUser.roleLabel,
      notifications: true,
      emailAlerts: true,
      dataExport: true,
      twoFactor: false,
      sessionTimeout: 30,
      language: "English",
    });
    setActiveSection("profile");
  }, [currentUser.id]);

  const sections: SettingsSection[] = [
    { id: "profile", label: "Profile", icon: <User size={18} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
    { id: "security", label: "Security", icon: <Lock size={18} /> },
    { id: "preferences", label: "Preferences", icon: <Globe size={18} /> },
  ];

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account, preferences, and security settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm">
            <CardContent className="p-0">
              <div className="space-y-1">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                      activeSection === section.id
                        ? "bg-primary/10 text-primary border-l-2 border-l-primary"
                        : "text-muted-foreground hover:bg-muted/50"
                    }`}
                  >
                    {section.icon}
                    {section.label}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Profile Section */}
          {activeSection === "profile" && (
            <>
              <Card className="shadow-sm">
                <CardHeader className="border-b border-border/50">
                  <CardTitle className="text-lg">Profile Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-5">
                  {/* Avatar Section */}
                  <div className="flex items-center gap-4 pb-4 border-b border-border/30">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${currentUser.avatarColor}`}>
                      <span className="text-white text-2xl font-bold">{currentUser.initials}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Profile Picture</p>
                      <button className="text-xs text-primary hover:underline mt-1">Change Avatar</button>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Full Name</label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={e => handleChange("fullName", e.target.value)}
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => handleChange("email", e.target.value)}
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => handleChange("phone", e.target.value)}
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Department</label>
                      <input
                        type="text"
                        value={formData.department}
                        onChange={e => handleChange("department", e.target.value)}
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Role</label>
                    <select
                      value={formData.role}
                      disabled
                      className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 cursor-not-allowed opacity-60 bg-muted/30"
                    >
                      <option>{formData.role}</option>
                    </select>
                    <p className="text-xs text-muted-foreground mt-1">Role cannot be changed in settings</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-t-4 border-t-red-500">
                <CardHeader>
                  <CardTitle className="text-lg text-red-700">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Irreversible and destructive actions</p>
                  <button className="flex items-center gap-2 px-4 py-2.5 border border-red-500/30 text-red-700 text-sm font-medium rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                    <LogOut size={16} />
                    Sign Out from All Devices
                  </button>
                </CardContent>
              </Card>
            </>
          )}

          {/* Notifications Section */}
          {activeSection === "notifications" && (
            <Card className="shadow-sm">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="text-lg">Notification Preferences</CardTitle>
                <CardDescription>Control how and when you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-5">
                {/* Toggle Options */}
                {[
                  {
                    id: "notifications",
                    label: "Push Notifications",
                    description: "Receive browser notifications for important events",
                  },
                  {
                    id: "emailAlerts",
                    label: "Email Alerts",
                    description: "Get email notifications for critical updates",
                  },
                  {
                    id: "dataExport",
                    label: "Data Export Notifications",
                    description: "Receive alerts when data exports are ready",
                  },
                ].map(option => (
                  <div key={option.id} className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-muted/30 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-foreground">{option.label}</p>
                      <p className="text-xs text-muted-foreground mt-1">{option.description}</p>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData[option.id as keyof typeof formData] as boolean}
                        onChange={e => handleChange(option.id, e.target.checked)}
                        className="w-5 h-5 border border-border rounded cursor-pointer"
                      />
                    </label>
                  </div>
                ))}

                {/* Notification Frequency */}
                <div className="pt-4 border-t border-border/30">
                  <label className="text-sm font-medium text-foreground block mb-3">Notification Frequency</label>
                  <div className="space-y-2">
                    {["Real-time", "Hourly Digest", "Daily Digest", "Weekly Digest"].map(freq => (
                      <label key={freq} className="flex items-center gap-3 cursor-pointer">
                        <input type="radio" name="frequency" defaultChecked={freq === "Real-time"} className="w-4 h-4 cursor-pointer" />
                        <span className="text-sm text-foreground">{freq}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security Section */}
          {activeSection === "security" && (
            <>
              <Card className="shadow-sm">
                <CardHeader className="border-b border-border/50">
                  <CardTitle className="text-lg">Security Settings</CardTitle>
                  <CardDescription>Manage your account security and access controls</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-5">
                  {/* Two Factor Auth */}
                  <div className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <Shield size={18} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{formData.twoFactor ? "Enabled" : "Disabled"}</p>
                      </div>
                    </div>
                    <button className="text-xs text-primary font-medium hover:underline">
                      {formData.twoFactor ? "Manage" : "Enable"}
                    </button>
                  </div>

                  {/* Session Timeout */}
                  <div className="pt-4 border-t border-border/30">
                    <label className="text-sm font-medium text-foreground block mb-3">Session Timeout (minutes)</label>
                    <input
                      type="number"
                      min="5"
                      max="240"
                      value={formData.sessionTimeout}
                      onChange={e => handleChange("sessionTimeout", parseInt(e.target.value))}
                      className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20"
                    />
                    <p className="text-xs text-muted-foreground mt-2">Auto-logout after {formData.sessionTimeout} minutes of inactivity</p>
                  </div>

                  {/* Change Password */}
                  <div className="pt-4 border-t border-border/30">
                    <button className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted/50 transition-colors">
                      <Lock size={16} />
                      Change Password
                    </button>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Active Sessions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { device: "Chrome on Windows", location: "New York, USA", lastActive: "2 minutes ago" },
                    { device: "Safari on macOS", location: "San Francisco, USA", lastActive: "1 hour ago" },
                  ].map((session, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border border-border/50 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{session.device}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{session.location} • {session.lastActive}</p>
                      </div>
                      <button className="text-xs text-red-600 font-medium hover:text-red-700">Revoke</button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </>
          )}

          {/* Preferences Section */}
          {activeSection === "preferences" && (
            <Card className="shadow-sm">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="text-lg">Preferences</CardTitle>
                <CardDescription>Customize your experience</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-5">
                {/* Theme Toggle */}
                <div className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      {theme === "dark" ? <Moon size={18} className="text-amber-600" /> : <Sun size={18} className="text-amber-600" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Dark Mode</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Currently: {theme === "dark" ? "Enabled" : "Disabled"}</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-medium rounded hover:bg-primary/20 transition-colors"
                  >
                    Toggle
                  </button>
                </div>

                {/* Language */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Language</label>
                  <select
                    value={formData.language}
                    onChange={e => handleChange("language", e.target.value)}
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 cursor-pointer"
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Chinese</option>
                  </select>
                </div>

                {/* Data Export */}
                <div className="pt-4 border-t border-border/30">
                  <p className="text-sm font-medium text-foreground mb-3">Data Management</p>
                  <button className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted/50 transition-colors">
                    <Globe size={16} />
                    Download My Data
                  </button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Save Button */}
          <div className="flex items-center gap-3 pt-6 border-t border-border/30">
            <Button
              onClick={handleSave}
              className="flex items-center gap-2 bg-primary text-white hover:bg-primary/90"
            >
              <Save size={16} />
              Save Changes
            </Button>
            {saved && <p className="text-sm text-green-600 font-medium">✓ Changes saved</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
