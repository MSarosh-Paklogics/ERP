import { useState } from "react";
import { motion } from "motion/react";
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Truck, 
  AlertCircle,
  ArrowRightLeft,
  Warehouse,
  ArrowUpRight,
  ArrowDownLeft,
  History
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
import { inventoryItems as initialInventoryItems, stockMovements } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function Inventory() {
  const [items, setItems] = useState(initialInventoryItems);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    name: "",
    category: "Hardware",
    stock: "",
    minStock: "",
    unitPrice: ""
  });

  const handleAddItem = () => {
    if (!newItem.name || !newItem.stock || !newItem.minStock || !newItem.unitPrice) {
      toast.error("Please fill in all fields");
      return;
    }

    const item = {
      id: `SKU-${String(items.length + 1000).padStart(4, '0')}`,
      name: newItem.name,
      category: newItem.category,
      stock: parseInt(newItem.stock),
      minStock: parseInt(newItem.minStock),
      unitPrice: parseFloat(newItem.unitPrice)
    };

    setItems([item, ...items]);
    setIsDialogOpen(false);
    setNewItem({ name: "", category: "Hardware", stock: "", minStock: "", unitPrice: "" });
    toast.success(`${newItem.name} added to inventory`);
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
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Inventory & Warehouse</h2>
          <p className="text-sm text-slate-500">Monitor stock levels, warehouse movements, and asset tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Download className="w-3.5 h-3.5 mr-2" />
            Stock Report
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                <Plus className="w-3.5 h-3.5 mr-2" />
                Add New Item
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add Inventory Item</DialogTitle>
                <DialogDescription>
                  Register a new item in the warehouse system.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Item Name</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. Dell Monitor 24\" 
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={newItem.category} 
                    onValueChange={(value) => setNewItem({...newItem, category: value})}
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Hardware">Hardware</SelectItem>
                      <SelectItem value="Furniture">Furniture</SelectItem>
                      <SelectItem value="Supplies">Supplies</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="stock">Initial Stock</Label>
                    <Input 
                      id="stock" 
                      type="number" 
                      placeholder="0" 
                      value={newItem.stock}
                      onChange={(e) => setNewItem({...newItem, stock: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="minStock">Min Stock</Label>
                    <Input 
                      id="minStock" 
                      type="number" 
                      placeholder="0" 
                      value={newItem.minStock}
                      onChange={(e) => setNewItem({...newItem, minStock: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="price">Unit Price ($)</Label>
                    <Input 
                      id="price" 
                      type="number" 
                      placeholder="0.00" 
                      value={newItem.unitPrice}
                      onChange={(e) => setNewItem({...newItem, unitPrice: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddItem}>Add Item</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Inventory Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Total Items</p>
                <h3 className="text-2xl font-bold text-slate-900">{items.length}</h3>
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
                <p className="text-sm font-medium text-slate-500">Low Stock</p>
                <h3 className="text-2xl font-bold text-slate-900">
                  {items.filter(i => i.stock <= i.minStock).length}
                </h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <ArrowRightLeft className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Active Transfers</p>
                <h3 className="text-2xl font-bold text-slate-900">8</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <Warehouse className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Warehouses</p>
                <h3 className="text-2xl font-bold text-slate-900">4</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inventory Table */}
        <Card className="lg:col-span-2 border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900">Stock Directory</CardTitle>
              <CardDescription>Comprehensive list of assets and inventory items</CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder="Search stock..." className="pl-10 h-8 text-xs" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="px-6 font-semibold text-slate-900">Item Name</TableHead>
                  <TableHead className="font-semibold text-slate-900">Category</TableHead>
                  <TableHead className="font-semibold text-slate-900">Stock</TableHead>
                  <TableHead className="font-semibold text-slate-900">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="px-6 font-medium text-slate-900">
                      <div>
                        <p>{item.name}</p>
                        <p className="text-[10px] text-slate-400 font-normal">{item.id}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600 text-xs">{item.category}</TableCell>
                    <TableCell className="font-semibold text-slate-900">{item.stock}</TableCell>
                    <TableCell>
                      <Badge className={cn(
                        "text-[10px]",
                        item.stock <= item.minStock ? "bg-red-50 text-red-600 border-red-200" : "bg-emerald-50 text-emerald-600 border-emerald-200"
                      )}>
                        {item.stock <= item.minStock ? "Low Stock" : "Healthy"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Stock Movements */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-slate-400" />
              <CardTitle className="text-lg font-semibold text-slate-900">Recent Movements</CardTitle>
            </div>
            <CardDescription>Latest warehouse activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {stockMovements.map((movement) => (
              <div key={movement.id} className="flex items-start gap-4">
                <div className={cn(
                  "p-2 rounded-lg shrink-0",
                  movement.type === "Inbound" ? "bg-emerald-50 text-emerald-600" : 
                  movement.type === "Outbound" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
                )}>
                  {movement.type === "Inbound" ? <ArrowDownLeft className="w-4 h-4" /> : 
                   movement.type === "Outbound" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowRightLeft className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{movement.item}</p>
                  <p className="text-xs text-slate-500">{movement.warehouse} • {movement.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">
                    {movement.type === "Outbound" ? "-" : "+"}{movement.quantity}
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">{movement.type}</p>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full text-xs font-medium text-slate-600 mt-4">
              View All Movements
            </Button>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
