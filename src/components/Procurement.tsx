import { useState } from "react";
import { motion } from "motion/react";
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal, 
  Package, 
  Truck, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  XCircle,
  ChevronRight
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
import { requisitions as initialRequisitions, purchaseOrders, inventoryItems } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function Procurement() {
  const [requisitionList, setRequisitionList] = useState(initialRequisitions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newReq, setNewReq] = useState({
    requester: "Admin User",
    department: "IT",
    amount: "",
    priority: "Medium"
  });

  const handleAddRequisition = () => {
    if (!newReq.amount) {
      toast.error("Please enter an amount");
      return;
    }

    const req = {
      id: `REQ-2026-${String(requisitionList.length + 1).padStart(3, '0')}`,
      requester: newReq.requester,
      department: newReq.department,
      amount: parseFloat(newReq.amount),
      date: new Date().toISOString().split('T')[0],
      status: "Pending",
      priority: newReq.priority
    };

    setRequisitionList([req, ...requisitionList]);
    setIsDialogOpen(false);
    setNewReq({ requester: "Admin User", department: "IT", amount: "", priority: "Medium" });
    toast.success("Requisition submitted for approval");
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
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Procurement & Purchasing</h2>
          <p className="text-sm text-slate-500">Manage requisitions, purchase orders, and vendor relationships</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Download className="w-3.5 h-3.5 mr-2" />
            Export POs
          </Button>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                <Plus className="w-3.5 h-3.5 mr-2" />
                Create Requisition
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create Requisition</DialogTitle>
                <DialogDescription>
                  Submit a new request for goods or services.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="dept">Department</Label>
                  <Select 
                    value={newReq.department} 
                    onValueChange={(value) => setNewReq({...newReq, department: value})}
                  >
                    <SelectTrigger id="dept">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IT">Information Technology</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Operations">Operations</SelectItem>
                      <SelectItem value="Facilities">Facilities</SelectItem>
                      <SelectItem value="Marketing">Marketing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="amount">Estimated Amount ($)</Label>
                    <Input 
                      id="amount" 
                      type="number" 
                      placeholder="0.00" 
                      value={newReq.amount}
                      onChange={(e) => setNewReq({...newReq, amount: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select 
                      value={newReq.priority} 
                      onValueChange={(value) => setNewReq({...newReq, priority: value})}
                    >
                      <SelectTrigger id="priority">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddRequisition}>Submit Request</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Open Requisitions</p>
                <h3 className="text-2xl font-bold text-slate-900">12</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Active POs</p>
                <h3 className="text-2xl font-bold text-slate-900">45</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Pending Approval</p>
                <h3 className="text-2xl font-bold text-slate-900">8</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Critical Low Stock</p>
                <h3 className="text-2xl font-bold text-slate-900">5</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="requisitions" className="space-y-6">
        <TabsList className="bg-slate-100/50 p-1 border border-slate-200">
          <TabsTrigger value="requisitions" className="text-xs font-medium px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Requisitions
          </TabsTrigger>
          <TabsTrigger value="purchase-orders" className="text-xs font-medium px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Purchase Orders
          </TabsTrigger>
          <TabsTrigger value="inventory" className="text-xs font-medium px-6 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Inventory / Warehouse
          </TabsTrigger>
        </TabsList>

        <TabsContent value="requisitions" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
              <div>
                <CardTitle className="text-lg font-semibold text-slate-900">Requisition Management</CardTitle>
                <CardDescription>Review and process departmental purchase requests</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input placeholder="Search requisitions..." className="pl-10 h-9 text-sm" />
                </div>
                <Button variant="outline" size="sm" className="h-9">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="px-8 font-semibold text-slate-900">ID</TableHead>
                    <TableHead className="font-semibold text-slate-900">Requester</TableHead>
                    <TableHead className="font-semibold text-slate-900">Department</TableHead>
                    <TableHead className="font-semibold text-slate-900">Amount</TableHead>
                    <TableHead className="font-semibold text-slate-900">Date</TableHead>
                    <TableHead className="font-semibold text-slate-900">Status</TableHead>
                    <TableHead className="font-semibold text-slate-900">Priority</TableHead>
                    <TableHead className="text-right px-8"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requisitionList.map((req) => (
                    <TableRow key={req.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="px-8 font-medium text-slate-900">{req.id}</TableCell>
                      <TableCell className="text-slate-600">{req.requester}</TableCell>
                      <TableCell className="text-slate-600">{req.department}</TableCell>
                      <TableCell className="text-slate-900 font-semibold">${req.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-slate-500 text-xs">{req.date}</TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "text-[10px] font-medium",
                          req.status === "Approved" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : 
                          req.status === "Pending" ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-red-50 text-red-600 border-red-200"
                        )}>
                          {req.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(
                          "text-[10px] font-medium",
                          req.priority === "Critical" ? "bg-red-50 text-red-600 border-red-200" : 
                          req.priority === "High" ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-slate-50 text-slate-600 border-slate-200"
                        )}>
                          {req.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-8">
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-900">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="purchase-orders" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
              <div>
                <CardTitle className="text-lg font-semibold text-slate-900">Purchase Orders</CardTitle>
                <CardDescription>Track active and closed purchase orders</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input placeholder="Search POs..." className="pl-10 h-9 text-sm" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="px-8 font-semibold text-slate-900">PO Number</TableHead>
                    <TableHead className="font-semibold text-slate-900">Vendor</TableHead>
                    <TableHead className="font-semibold text-slate-900">Department</TableHead>
                    <TableHead className="font-semibold text-slate-900">Amount</TableHead>
                    <TableHead className="font-semibold text-slate-900">Date</TableHead>
                    <TableHead className="font-semibold text-slate-900">Status</TableHead>
                    <TableHead className="text-right px-8"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders.map((po) => (
                    <TableRow key={po.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="px-8 font-medium text-slate-900">{po.id}</TableCell>
                      <TableCell className="text-slate-600">{po.vendor}</TableCell>
                      <TableCell className="text-slate-600">{po.department}</TableCell>
                      <TableCell className="text-slate-900 font-semibold">${po.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-slate-500 text-xs">{po.date}</TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "text-[10px] font-medium",
                          po.status === "Open" ? "bg-blue-50 text-blue-600 border-blue-200" : "bg-slate-50 text-slate-600 border-slate-200"
                        )}>
                          {po.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-8">
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-900">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
              <div>
                <CardTitle className="text-lg font-semibold text-slate-900">Inventory & Warehouse</CardTitle>
                <CardDescription>Monitor stock levels and asset categories</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="h-9">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="px-8 font-semibold text-slate-900">SKU</TableHead>
                    <TableHead className="font-semibold text-slate-900">Item Name</TableHead>
                    <TableHead className="font-semibold text-slate-900">Category</TableHead>
                    <TableHead className="font-semibold text-slate-900">Stock</TableHead>
                    <TableHead className="font-semibold text-slate-900">Unit Price</TableHead>
                    <TableHead className="font-semibold text-slate-900">Status</TableHead>
                    <TableHead className="text-right px-8"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryItems.map((item) => (
                    <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="px-8 font-medium text-slate-900">{item.id}</TableCell>
                      <TableCell className="text-slate-600">{item.name}</TableCell>
                      <TableCell className="text-slate-600">{item.category}</TableCell>
                      <TableCell className="text-slate-900 font-semibold">{item.stock}</TableCell>
                      <TableCell className="text-slate-600">${item.unitPrice.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "text-[10px] font-medium",
                          item.stock <= item.minStock ? "bg-red-50 text-red-600 border-red-200" : "bg-emerald-50 text-emerald-600 border-emerald-200"
                        )}>
                          {item.stock <= item.minStock ? "Low Stock" : "Healthy"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-8">
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-900">
                          Restock
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
