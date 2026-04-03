import { motion } from "motion/react";
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertCircle, 
  FileText, 
  ShoppingCart, 
  User, 
  ArrowRight,
  MessageSquare,
  History,
  Filter,
  Search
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
import { approvalQueue } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function Approvals() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-8 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Approval Workflow</h2>
          <p className="text-sm text-slate-500">Review and authorize pending requisitions, invoices, and contracts</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <History className="w-3.5 h-3.5 mr-2" />
            Approval History
          </Button>
          <Button size="sm" className="text-xs bg-emerald-600 hover:bg-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 mr-2" />
            Bulk Approve
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-slate-200 shadow-sm bg-blue-50/30">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Pending My Review</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">14</h3>
            </div>
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm bg-amber-50/30">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-amber-600">Urgent Approvals</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">5</h3>
            </div>
            <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
              <AlertCircle className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm bg-emerald-50/30">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-600">Approved Today</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">28</h3>
            </div>
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Approval Queue */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
          <div>
            <CardTitle className="text-lg font-semibold text-slate-900">Active Approval Queue</CardTitle>
            <CardDescription>Items awaiting your electronic signature</CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Search queue..." className="pl-10 h-9 text-sm" />
            </div>
            <Button variant="outline" size="sm" className="h-9">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100">
            {approvalQueue.map((item) => (
              <div key={item.id} className="p-6 hover:bg-slate-50/50 transition-all group">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                      item.type === "Requisition" ? "bg-blue-50 text-blue-600" : 
                      item.type === "Invoice" ? "bg-emerald-50 text-emerald-600" : "bg-purple-50 text-purple-600"
                    )}>
                      {item.type === "Requisition" ? <ShoppingCart className="w-6 h-6" /> : 
                       item.type === "Invoice" ? <FileText className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-slate-900">{item.type} Approval: {item.id}</h4>
                        <Badge variant="outline" className={cn(
                          "text-[10px] font-medium",
                          item.priority === "Critical" ? "bg-red-50 text-red-600 border-red-200" : 
                          item.priority === "High" ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-slate-50 text-slate-600 border-slate-200"
                        )}>
                          {item.priority}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" /> {item.requester}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> Submitted {item.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-2 italic">"Requested for Q2 department supplies and hardware upgrades."</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Total Amount</p>
                      <p className="text-2xl font-bold text-slate-900">${item.amount.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="text-slate-600 border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all">
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-900">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-6 border-t border-slate-100 bg-slate-50/30 flex justify-center">
            <Button variant="ghost" className="text-sm font-medium text-slate-500 hover:text-slate-900">
              Load More Pending Items
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
