import { useState } from "react";
import { motion } from "motion/react";
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  Download, 
  Plus, 
  Search,
  Filter,
  CreditCard,
  Banknote,
  Receipt,
  ArrowRightLeft,
  Calendar as CalendarIcon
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
import { ledgerEntries as initialLedgerEntries, accountsPayable } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function Finance() {
  const [entries, setEntries] = useState(initialLedgerEntries);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEntry, setNewEntry] = useState({
    account: "",
    type: "Debit",
    amount: "",
    description: ""
  });

  const handleAddEntry = () => {
    if (!newEntry.account || !newEntry.amount || !newEntry.description) {
      toast.error("Please fill in all fields");
      return;
    }

    const entry = {
      id: `GL-2026-${String(entries.length + 1).padStart(3, '0')}`,
      account: newEntry.account,
      type: newEntry.type,
      amount: parseFloat(newEntry.amount),
      date: new Date().toISOString().split('T')[0],
      description: newEntry.description
    };

    setEntries([entry, ...entries]);
    setIsDialogOpen(false);
    setNewEntry({ account: "", type: "Debit", amount: "", description: "" });
    toast.success("Journal entry added successfully");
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
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Financial Management</h2>
          <p className="text-sm text-slate-500">General ledger, accounts payable, and cash flow monitoring</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Download className="w-3.5 h-3.5 mr-2" />
            Financial Statements
          </Button>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                <Plus className="w-3.5 h-3.5 mr-2" />
                New Journal Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>New Journal Entry</DialogTitle>
                <DialogDescription>
                  Record a new transaction in the general ledger.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="account">Account Name</Label>
                  <Input 
                    id="account" 
                    placeholder="e.g. Cash at Bank" 
                    value={newEntry.account}
                    onChange={(e) => setNewEntry({...newEntry, account: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="type">Type</Label>
                    <Select 
                      value={newEntry.type} 
                      onValueChange={(value) => setNewEntry({...newEntry, type: value})}
                    >
                      <SelectTrigger id="type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Debit">Debit</SelectItem>
                        <SelectItem value="Credit">Credit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="amount">Amount ($)</Label>
                    <Input 
                      id="amount" 
                      type="number" 
                      placeholder="0.00" 
                      value={newEntry.amount}
                      onChange={(e) => setNewEntry({...newEntry, amount: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Input 
                    id="description" 
                    placeholder="Transaction details..." 
                    value={newEntry.description}
                    onChange={(e) => setNewEntry({...newEntry, description: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddEntry}>Post Entry</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Banknote className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Cash Balance</p>
                <h3 className="text-2xl font-bold text-slate-900">$4.2M</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Receivables</p>
                <h3 className="text-2xl font-bold text-slate-900">$1.8M</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Payables</p>
                <h3 className="text-2xl font-bold text-slate-900">$842K</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <Receipt className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Net Profit</p>
                <h3 className="text-2xl font-bold text-slate-900">$1.1M</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Ledger Table */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900">Recent Ledger Entries</CardTitle>
              <CardDescription>Latest transactions in the general ledger</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="px-6 font-semibold text-slate-900">Account</TableHead>
                  <TableHead className="font-semibold text-slate-900">Type</TableHead>
                  <TableHead className="font-semibold text-slate-900">Amount</TableHead>
                  <TableHead className="font-semibold text-slate-900">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {entries.map((entry) => (
                  <TableRow key={entry.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="px-6 font-medium text-slate-900">
                      <div>
                        <p>{entry.account}</p>
                        <p className="text-[10px] text-slate-400 font-normal">{entry.description}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(
                        "text-[10px]",
                        entry.type === "Debit" ? "text-blue-600 border-blue-200" : "text-emerald-600 border-emerald-200"
                      )}>
                        {entry.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold text-slate-900">${entry.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-slate-500 text-xs">{entry.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Accounts Payable Table */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900">Accounts Payable</CardTitle>
              <CardDescription>Outstanding vendor invoices and due dates</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">Manage AP</Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="px-6 font-semibold text-slate-900">Vendor</TableHead>
                  <TableHead className="font-semibold text-slate-900">Amount</TableHead>
                  <TableHead className="font-semibold text-slate-900">Due Date</TableHead>
                  <TableHead className="font-semibold text-slate-900">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {accountsPayable.map((invoice) => (
                  <TableRow key={invoice.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="px-6 font-medium text-slate-900">{invoice.vendor}</TableCell>
                    <TableCell className="font-semibold text-slate-900">${invoice.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-slate-500 text-xs">{invoice.dueDate}</TableCell>
                    <TableCell>
                      <Badge className={cn(
                        "text-[10px]",
                        invoice.status === "Unpaid" ? "bg-amber-50 text-amber-600 border-amber-200" : 
                        invoice.status === "Overdue" ? "bg-red-50 text-red-600 border-red-200" : "bg-blue-50 text-blue-600 border-blue-200"
                      )}>
                        {invoice.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
