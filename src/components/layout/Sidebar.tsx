import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Wallet, 
  TrendingUp, 
  ShoppingCart, 
  Package, 
  Building2, 
  CheckCircle2, 
  FileText, 
  BarChart3, 
  Share2, 
  Settings,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "finance", label: "Finance", icon: Wallet },
  { id: "budgeting", label: "Budgeting", icon: TrendingUp },
  { id: "procurement", label: "Procurement", icon: ShoppingCart },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "capital-projects", label: "Capital Projects", icon: Building2 },
  { id: "approvals", label: "Approvals", icon: CheckCircle2 },
  { id: "contracts", label: "Contracts", icon: FileText },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "integrations", label: "Integrations", icon: Share2 },
  { id: "admin", label: "Admin", icon: ShieldCheck },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen border-r border-slate-800">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-xl tracking-tight text-white">Enterprise ERP</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto scrollbar-hide">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center justify-between px-3 py-2 rounded-md transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-blue-600/10 text-blue-400 font-medium" 
                : "hover:bg-slate-800 hover:text-slate-100"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className={cn(
                "w-5 h-5",
                activeTab === item.id ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"
              )} />
              <span className="text-sm">{item.label}</span>
            </div>
            {activeTab === item.id && <ChevronRight className="w-4 h-4" />}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={() => setActiveTab("settings")}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200",
            activeTab === "settings" ? "bg-slate-800 text-white" : "text-slate-500 hover:bg-slate-800 hover:text-slate-300"
          )}
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm font-medium">Settings</span>
        </button>
      </div>
    </div>
  );
}
