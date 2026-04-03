import { motion } from "motion/react";
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal, 
  Calendar, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  ShieldCheck,
  Briefcase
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
import { contracts } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function Contracts() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-8 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Contract Management</h2>
          <p className="text-sm text-slate-500">Monitor vendor agreements, expiry dates, and compliance</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Download className="w-3.5 h-3.5 mr-2" />
            Export Contracts
          </Button>
          <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
            <Plus className="w-3.5 h-3.5 mr-2" />
            New Contract
          </Button>
        </div>
      </div>

      {/* Contract Lifecycle Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Total Active</p>
                <h3 className="text-2xl font-bold text-slate-900">112</h3>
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
                <p className="text-sm font-medium text-amber-600">Expiring Soon</p>
                <h3 className="text-2xl font-bold text-slate-900">12</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-emerald-600">Compliant</p>
                <h3 className="text-2xl font-bold text-slate-900">98%</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-purple-500">Total Value</p>
                <h3 className="text-2xl font-bold text-slate-900">$12.4M</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contracts Table */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
          <div>
            <CardTitle className="text-lg font-semibold text-slate-900">Active Vendor Agreements</CardTitle>
            <CardDescription>Comprehensive list of all current legal contracts</CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Search contracts..." className="pl-10 h-9 text-sm" />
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
                <TableHead className="px-8 font-semibold text-slate-900">Contract ID</TableHead>
                <TableHead className="font-semibold text-slate-900">Vendor Name</TableHead>
                <TableHead className="font-semibold text-slate-900">Type</TableHead>
                <TableHead className="font-semibold text-slate-900">Total Value</TableHead>
                <TableHead className="font-semibold text-slate-900">Expiry Date</TableHead>
                <TableHead className="font-semibold text-slate-900">Status</TableHead>
                <TableHead className="text-right px-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contracts.map((contract) => (
                <TableRow key={contract.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="px-8 font-medium text-slate-900">{contract.id}</TableCell>
                  <TableCell className="text-slate-600 font-medium">{contract.vendor}</TableCell>
                  <TableCell className="text-slate-500 text-xs">{contract.type}</TableCell>
                  <TableCell className="text-slate-900 font-semibold">${contract.value.toLocaleString()}</TableCell>
                  <TableCell className="text-slate-500 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {contract.expiry}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn(
                      "text-[10px] font-medium",
                      contract.status === "Active" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : 
                      contract.status === "Expiring Soon" ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-slate-50 text-slate-600 border-slate-200"
                    )}>
                      {contract.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right px-8">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-900">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-900">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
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
