import { BrowserRouter, Routes, Route } from "react-router";
import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";
import { Sidebar } from "./components/Sidebar";
import { TopNavbar } from "./components/TopNavbar";
import { Dashboard } from "./pages/Dashboard";
import { BOMs } from "./pages/BOMs";
import { CreateBOM } from "./pages/CreateBOM";
import { UploadBOM } from "./pages/UploadBOM";
import { Materials } from "./pages/Materials";
import { Vendors } from "./pages/Vendors";
import { MyRequests } from "./pages/MyRequests";
import { PendingApprovals } from "./pages/PendingApprovals";
import { CompletedRequests } from "./pages/CompletedRequests";
import { ChangeDocuments } from "./pages/ChangeDocuments";
import { GovernanceRules } from "./pages/GovernanceRules";
import { ERPMonitoring } from "./pages/ERPMonitoring";
import { Analytics } from "./pages/Analytics";
import { Settings } from "./pages/Settings";
import { MaterialCreate } from "./pages/material/MaterialCreate";
import { MaterialUpload } from "./pages/material/MaterialUpload";
import { MaterialMyRequests } from "./pages/material/MaterialMyRequests";
import { VendorCreate } from "./pages/vendor/VendorCreate";
import { VendorUpload } from "./pages/vendor/VendorUpload";
import { VendorMyRequests } from "./pages/vendor/VendorMyRequests";

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
      <BrowserRouter>
        <div className="flex h-screen bg-background overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top Navbar */}
            <TopNavbar />

            {/* Page Content */}
            <main className="flex-1 overflow-y-auto p-6 bg-background">
              <div className="max-w-screen-2xl mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/boms" element={<BOMs />} />
                  <Route path="/create-bom" element={<CreateBOM />} />
                  <Route path="/upload-bom" element={<UploadBOM />} />
                  <Route path="/materials" element={<Materials />} />
                  <Route path="/vendors" element={<Vendors />} />
                  <Route path="/my-requests" element={<MyRequests />} />
                  <Route path="/pending-approvals" element={<PendingApprovals />} />
                  <Route path="/completed-requests" element={<CompletedRequests />} />
                  <Route path="/change-documents" element={<ChangeDocuments />} />
                  <Route path="/rules" element={<GovernanceRules />} />
                  <Route path="/erp-monitoring" element={<ERPMonitoring />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/material/create" element={<MaterialCreate />} />
                  <Route path="/material/upload" element={<MaterialUpload />} />
                  <Route path="/material/my-requests" element={<MaterialMyRequests />} />
                  <Route path="/vendor/create" element={<VendorCreate />} />
                  <Route path="/vendor/upload" element={<VendorUpload />} />
                  <Route path="/vendor/my-requests" element={<VendorMyRequests />} />
                </Routes>
              </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-border px-8 py-3 flex items-center justify-center bg-background">
              <p className="text-xs text-muted-foreground">
                Powered by{" "}
                <a
                  href="https://alphaxine.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  Alphaxine
                </a>{" "}
                &copy; 2026
              </p>
            </footer>
          </div>
        </div>
      </BrowserRouter>
    </ThemeProvider>
    </UserProvider>
  );
}

export default App;
