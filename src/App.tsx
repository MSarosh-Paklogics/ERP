/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./components/Dashboard";
import Budgeting from "./components/Budgeting";
import Procurement from "./components/Procurement";
import Approvals from "./components/Approvals";
import Contracts from "./components/Contracts";
import Admin from "./components/Admin";
import Finance from "./components/Finance";
import Inventory from "./components/Inventory";
import CapitalProjects from "./components/CapitalProjects";
import Reports from "./components/Reports";
import Integrations from "./components/Integrations";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "finance":
        return <Finance />;
      case "budgeting":
        return <Budgeting />;
      case "procurement":
        return <Procurement />;
      case "inventory":
        return <Inventory />;
      case "capital-projects":
        return <CapitalProjects />;
      case "approvals":
        return <Approvals />;
      case "contracts":
        return <Contracts />;
      case "reports":
        return <Reports />;
      case "integrations":
        return <Integrations />;
      case "admin":
        return <Admin />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] text-slate-500">
            <h2 className="text-2xl font-bold mb-2 tracking-tight">Module Under Development</h2>
            <p className="text-sm">This section is currently being provisioned for the Enterprise ERP environment.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header activeTab={activeTab} />
        <main className="flex-1 overflow-y-auto scroll-smooth">
          {renderContent()}
        </main>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
