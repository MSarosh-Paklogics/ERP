import { useState } from "react";
import { motion } from "motion/react";
import { 
  Share2, 
  Plus, 
  Search, 
  Filter, 
  RefreshCw, 
  Settings, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle,
  Database,
  Globe,
  Cloud,
  ShieldCheck,
  MoreHorizontal
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { integrations as initialIntegrations, auditLog } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function Integrations() {
  const [integrationList, setIntegrationList] = useState(initialIntegrations);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newIntegration, setNewIntegration] = useState({
    name: "",
    category: "HR / Payroll"
  });

  const handleAddIntegration = () => {
    if (!newIntegration.name) {
      toast.error("Please enter a name");
      return;
    }

    const integration = {
      id: `INT-${String(integrationList.length + 1).padStart(3, '0')}`,
      name: newIntegration.name,
      category: newIntegration.category,
      status: "Connected",
      lastSync: "Just now"
    };

    setIntegrationList([...integrationList, integration]);
    setIsDialogOpen(false);
    setNewIntegration({ name: "", category: "HR / Payroll" });
    toast.success(`${newIntegration.name} connected successfully`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-8 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Integrations</h2>
          <p className="text-sm text-slate-500">Manage third-party ERP, HR, and financial service connections</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Database className="w-3.5 h-3.5 mr-2" />
            API Documentation
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                <Plus className="w-3.5 h-3.5 mr-2" />
                Add New Integration
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Connect New Service</DialogTitle>
                <DialogDescription>
                  Integrate a new third-party service with the ERP system.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Service Name</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. HubSpot CRM" 
                    value={newIntegration.name}
                    onChange={(e) => setNewIntegration({...newIntegration, name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={newIntegration.category} 
                    onValueChange={(value) => setNewIntegration({...newIntegration, category: value})}
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="HR / Payroll">HR / Payroll</SelectItem>
                      <SelectItem value="Expense Management">Expense Management</SelectItem>
                      <SelectItem value="Asset Performance">Asset Performance</SelectItem>
                      <SelectItem value="SSO / Identity">SSO / Identity</SelectItem>
                      <SelectItem value="Sales">Sales</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddIntegration}>Connect Service</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Integration Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-slate-200 shadow-sm bg-blue-50/30">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <Cloud className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-600">Cloud Services</p>
                <h3 className="text-2xl font-bold text-slate-900">8 Connected</h3>
              </div>
            </div>
            <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200">Healthy</Badge>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm bg-purple-50/30">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-purple-600">External APIs</p>
                <h3 className="text-2xl font-bold text-slate-900">15 Active</h3>
              </div>
            </div>
            <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200">Healthy</Badge>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm bg-amber-50/30">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-amber-600">Security Syncs</p>
                <h3 className="text-2xl font-bold text-slate-900">4 Active</h3>
              </div>
            </div>
            <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200">Healthy</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrationList.map((integration) => (
          <Card key={integration.id} className="border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-base font-bold text-slate-900">{integration.name}</CardTitle>
                <CardDescription className="text-xs">{integration.category}</CardDescription>
              </div>
              <Badge className={cn(
                "text-[10px] font-medium",
                integration.status === "Connected" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-slate-50 text-slate-600 border-slate-200"
              )}>
                {integration.status}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Last Sync</span>
                <span className="font-medium text-slate-700">{integration.lastSync}</span>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 text-xs h-8">
                  <RefreshCw className="w-3.5 h-3.5 mr-2" />
                  Sync Now
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        <Card 
          onClick={() => setIsDialogOpen(true)}
          className="border-dashed border-2 border-slate-200 shadow-none hover:bg-slate-50/50 transition-all cursor-pointer flex flex-col items-center justify-center p-8 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <Plus className="w-6 h-6 text-slate-400" />
          </div>
          <h4 className="text-sm font-semibold text-slate-900">Add New Integration</h4>
          <p className="text-xs text-slate-500 mt-1">Connect to third-party ERP services</p>
        </Card>
      </div>

      {/* Integration Health Table */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
          <div>
            <CardTitle className="text-lg font-semibold text-slate-900">Integration Health & Logs</CardTitle>
            <CardDescription>Real-time status of system-to-system communications</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="h-9">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Status
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="px-8 font-semibold text-slate-900">Integration</TableHead>
                <TableHead className="font-semibold text-slate-900">Endpoint</TableHead>
                <TableHead className="font-semibold text-slate-900">Response Time</TableHead>
                <TableHead className="font-semibold text-slate-900">Status</TableHead>
                <TableHead className="text-right px-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {integrationList.map((int) => (
                <TableRow key={int.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="px-8 font-medium text-slate-900">{int.name}</TableCell>
                  <TableCell className="text-slate-500 text-xs truncate max-w-[200px]">api.enterprise.com/v1/{int.id.toLowerCase()}</TableCell>
                  <TableCell className="text-slate-600 font-semibold text-xs">124ms</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-medium text-slate-600">Operational</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right px-8">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  );
}
