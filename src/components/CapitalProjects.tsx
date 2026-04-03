import { motion } from "motion/react";
import { 
  Building2, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Calendar,
  BarChart3,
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
import { capitalProjects, projectMilestones } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function CapitalProjects() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-8 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Capital Projects</h2>
          <p className="text-sm text-slate-500">Manage major infrastructure investments and project lifecycles</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Download className="w-3.5 h-3.5 mr-2" />
            Project ROI Report
          </Button>
          <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
            <Plus className="w-3.5 h-3.5 mr-2" />
            Initiate New Project
          </Button>
        </div>
      </div>

      {/* Project Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Active Projects</p>
                <h3 className="text-2xl font-bold text-slate-900">12</h3>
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
                <p className="text-sm font-medium text-slate-500">Total Budget</p>
                <h3 className="text-2xl font-bold text-slate-900">$12.4M</h3>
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
                <p className="text-sm font-medium text-slate-500">Avg. Progress</p>
                <h3 className="text-2xl font-bold text-slate-900">64%</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Milestones Met</p>
                <h3 className="text-2xl font-bold text-slate-900">45</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Projects List */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900">Project Portfolio</CardTitle>
              <CardDescription>Active capital investment projects</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {capitalProjects.map((project) => (
                <div key={project.id} className="p-6 hover:bg-slate-50/50 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-slate-900">{project.name}</h4>
                        <Badge variant="outline" className="text-[10px] bg-blue-50 text-blue-600 border-blue-200">
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500">{project.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900">${(project.spent / 1000000).toFixed(2)}M / ${(project.budget / 1000000).toFixed(2)}M</p>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-600 rounded-full" 
                            style={{ width: `${project.progress}%` }} 
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-500">{project.progress}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Project Milestones */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900">Upcoming Milestones</CardTitle>
              <CardDescription>Critical project deadlines and progress</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">Timeline View</Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="px-6 font-semibold text-slate-900">Milestone</TableHead>
                  <TableHead className="font-semibold text-slate-900">Due Date</TableHead>
                  <TableHead className="font-semibold text-slate-900">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projectMilestones.map((milestone) => (
                  <TableRow key={milestone.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="px-6 font-medium text-slate-900">
                      <div>
                        <p>{milestone.name}</p>
                        <p className="text-[10px] text-slate-400 font-normal">{milestone.project}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-500 text-xs">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {milestone.dueDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn(
                        "text-[10px]",
                        milestone.status === "Completed" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-blue-50 text-blue-600 border-blue-200"
                      )}>
                        {milestone.status}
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
