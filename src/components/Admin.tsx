import { useState } from "react";
import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Users, 
  History, 
  Share2, 
  Settings, 
  Key, 
  Lock, 
  Database, 
  Globe, 
  Cloud, 
  CheckCircle2, 
  RefreshCw, 
  ExternalLink,
  Search,
  Filter,
  Plus,
  Download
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { users as initialUsers, auditLog, integrations } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function Admin() {
  const [userList, setUserList] = useState(initialUsers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "User"
  });

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) {
      toast.error("Please fill in all fields");
      return;
    }

    const user = {
      id: `USR-${String(userList.length + 1).padStart(3, '0')}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: "Active"
    };

    setUserList([...userList, user]);
    setIsDialogOpen(false);
    setNewUser({ name: "", email: "", role: "User" });
    toast.success(`User ${newUser.name} added successfully`);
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
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Admin & Security</h2>
          <p className="text-sm text-slate-500">Manage users, system security, and third-party integrations</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Database className="w-3.5 h-3.5 mr-2" />
            System Status
          </Button>
          <Button size="sm" className="text-xs bg-slate-900 hover:bg-slate-800 text-white">
            <Lock className="w-3.5 h-3.5 mr-2" />
            Security Audit
          </Button>
        </div>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="bg-slate-100/50 p-1 border border-slate-200">
          <TabsTrigger value="users" className="text-xs font-medium px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            User Management
          </TabsTrigger>
          <TabsTrigger value="integrations" className="text-xs font-medium px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Integrations
          </TabsTrigger>
          <TabsTrigger value="audit-log" className="text-xs font-medium px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Audit Log
          </TabsTrigger>
          <TabsTrigger value="security" className="text-xs font-medium px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Security Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
              <div>
                <CardTitle className="text-lg font-semibold text-slate-900">User Directory</CardTitle>
                <CardDescription>Manage role-based access for all system users</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input placeholder="Search users..." className="pl-10 h-9 text-sm" />
                </div>
                
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="h-9 bg-blue-600 hover:bg-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Add New User</DialogTitle>
                      <DialogDescription>
                        Create a new user account and assign a role.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input 
                          id="name" 
                          placeholder="John Doe" 
                          value={newUser.name}
                          onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="john@enterprise.com" 
                          value={newUser.email}
                          onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="role">System Role</Label>
                        <Select 
                          value={newUser.role} 
                          onValueChange={(value) => setNewUser({...newUser, role: value})}
                        >
                          <SelectTrigger id="role">
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Super Admin">Super Admin</SelectItem>
                            <SelectItem value="Finance Manager">Finance Manager</SelectItem>
                            <SelectItem value="Procurement Officer">Procurement Officer</SelectItem>
                            <SelectItem value="Accountant">Accountant</SelectItem>
                            <SelectItem value="User">User</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                      <Button onClick={handleAddUser}>Create User</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="px-8 font-semibold text-slate-900">User Name</TableHead>
                    <TableHead className="font-semibold text-slate-900">Email Address</TableHead>
                    <TableHead className="font-semibold text-slate-900">System Role</TableHead>
                    <TableHead className="font-semibold text-slate-900">Status</TableHead>
                    <TableHead className="text-right px-8"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userList.map((user) => (
                    <TableRow key={user.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="px-8 font-medium text-slate-900">{user.name}</TableCell>
                      <TableCell className="text-slate-600">{user.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] font-medium bg-slate-50 text-slate-600 border-slate-200">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "text-[10px] font-medium",
                          user.status === "Active" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-slate-50 text-slate-600 border-slate-200"
                        )}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-8">
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-900">
                          Edit Permissions
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((integration) => (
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
            <Card className="border-dashed border-2 border-slate-200 shadow-none hover:bg-slate-50/50 transition-all cursor-pointer flex flex-col items-center justify-center p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <Plus className="w-6 h-6 text-slate-400" />
              </div>
              <h4 className="text-sm font-semibold text-slate-900">Add New Integration</h4>
              <p className="text-xs text-slate-500 mt-1">Connect to third-party ERP services</p>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="audit-log" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
              <div>
                <CardTitle className="text-lg font-semibold text-slate-900">System Audit Trail</CardTitle>
                <CardDescription>Immutable record of all system activities and changes</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="h-9">
                <Download className="w-4 h-4 mr-2" />
                Export Audit Log
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="px-8 font-semibold text-slate-900">Timestamp</TableHead>
                    <TableHead className="font-semibold text-slate-900">User</TableHead>
                    <TableHead className="font-semibold text-slate-900">Action</TableHead>
                    <TableHead className="font-semibold text-slate-900">IP Address</TableHead>
                    <TableHead className="text-right px-8"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLog.map((log) => (
                    <TableRow key={log.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="px-8 text-xs text-slate-500">{log.timestamp}</TableCell>
                      <TableCell className="font-medium text-slate-900">{log.user}</TableCell>
                      <TableCell className="text-slate-600 font-medium">{log.action}</TableCell>
                      <TableCell className="text-slate-500 text-xs">{log.ip}</TableCell>
                      <TableCell className="text-right px-8">
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-900">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-slate-900">Authentication & SSO</CardTitle>
                </div>
                <CardDescription>Configure MFA, SSO, and session policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">Multi-Factor Authentication (MFA)</p>
                    <p className="text-xs text-slate-500">Require MFA for all administrative users</p>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200">Enforced</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">Single Sign-On (SSO)</p>
                    <p className="text-xs text-slate-500">Microsoft Entra ID integration</p>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200">Active</Badge>
                </div>
                <Button variant="outline" className="w-full text-xs font-medium">Manage Identity Providers</Button>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                    <Lock className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-slate-900">Data Security & Compliance</CardTitle>
                </div>
                <CardDescription>Encryption, residency, and retention policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">Data Residency</p>
                    <p className="text-xs text-slate-500">Primary Region: US-East-1 (AWS)</p>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">US-Hosted</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">Encryption at Rest</p>
                    <p className="text-xs text-slate-500">AES-256 Bit Encryption</p>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200">Active</Badge>
                </div>
                <Button variant="outline" className="w-full text-xs font-medium">View Compliance Reports</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
