import { motion } from "motion/react";
import { 
  BarChart3, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  FileText, 
  Calendar, 
  MoreHorizontal, 
  ExternalLink,
  PieChart,
  TrendingUp,
  History,
  Clock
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
import { reportTemplates } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function Reports() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-8 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Reports & Analytics</h2>
          <p className="text-sm text-slate-500">Generate and schedule automated business intelligence reports</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <History className="w-3.5 h-3.5 mr-2" />
            Scheduled Reports
          </Button>
          <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
            <Plus className="w-3.5 h-3.5 mr-2" />
            Create Custom Report
          </Button>
        </div>
      </div>

      {/* Report Categories */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-slate-200 shadow-sm hover:bg-slate-50/50 transition-all cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Finance</h4>
            <p className="text-xs text-slate-500 mt-1">12 templates</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm hover:bg-slate-50/50 transition-all cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Performance</h4>
            <p className="text-xs text-slate-500 mt-1">8 templates</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm hover:bg-slate-50/50 transition-all cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-600 group-hover:text-white transition-all">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Compliance</h4>
            <p className="text-xs text-slate-500 mt-1">5 templates</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm hover:bg-slate-50/50 transition-all cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 group-hover:text-white transition-all">
              <PieChart className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Operations</h4>
            <p className="text-xs text-slate-500 mt-1">15 templates</p>
          </CardContent>
        </Card>
      </div>

      {/* Report Templates Table */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
          <div>
            <CardTitle className="text-lg font-semibold text-slate-900">Report Templates</CardTitle>
            <CardDescription>Select a template to generate a new report</CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Search templates..." className="pl-10 h-9 text-sm" />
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
                <TableHead className="px-8 font-semibold text-slate-900">Report Name</TableHead>
                <TableHead className="font-semibold text-slate-900">Category</TableHead>
                <TableHead className="font-semibold text-slate-900">Last Generated</TableHead>
                <TableHead className="font-semibold text-slate-900">Format</TableHead>
                <TableHead className="text-right px-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportTemplates.map((report) => (
                <TableRow key={report.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="px-8 font-medium text-slate-900">{report.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px] bg-slate-50 text-slate-600 border-slate-200">
                      {report.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-500 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {report.lastGenerated}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-600 font-semibold text-xs">{report.format}</TableCell>
                  <TableCell className="text-right px-8">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="outline" size="sm" className="text-xs h-8">
                        <Download className="w-3.5 h-3.5 mr-2" />
                        Generate
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900">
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
