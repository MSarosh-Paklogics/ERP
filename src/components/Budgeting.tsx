import { motion } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  ComposedChart,
  Line,
  Area
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  Download, 
  Filter, 
  Plus, 
  Search,
  ChevronDown,
  PieChart as PieChartIcon,
  BarChart3,
  Calendar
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
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { budgetForecast, departments, capitalProjects } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function Budgeting() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-8 space-y-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Budgeting & Forecasting</h2>
          <p className="text-sm text-slate-500">Manage departmental budgets and capital project expenditures</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs">
            <Download className="w-3.5 h-3.5 mr-2" />
            Export Data
          </Button>
          <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
            <Plus className="w-3.5 h-3.5 mr-2" />
            New Budget Request
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Total Operating Budget</p>
                <h3 className="text-2xl font-bold text-slate-900">$258,300,000</h3>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="text-emerald-600 font-semibold flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" /> +2.4%
              </span>
              <span className="text-slate-400">vs. previous fiscal year</span>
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
                <p className="text-sm font-medium text-slate-500">YTD Actual Spend</p>
                <h3 className="text-2xl font-bold text-slate-900">$142,100,000</h3>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="text-slate-600 font-semibold">55%</span>
              <span className="text-slate-400">of total budget utilized</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <PieChartIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Capital Project Budget</p>
                <h3 className="text-2xl font-bold text-slate-900">$6,700,000</h3>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="text-blue-600 font-semibold">2 active</span>
              <span className="text-slate-400">major capital projects</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Forecasting Chart */}
        <Card className="lg:col-span-2 border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-900">Budget vs. Forecast Analysis</CardTitle>
              <CardDescription>Monthly performance and projection for FY2026</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] h-8 text-xs">
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="it">IT</SelectItem>
                  <SelectItem value="ops">Operations</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="h-[400px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={budgetForecast}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#fff", borderRadius: "8px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                  itemStyle={{ fontSize: "12px", fontWeight: 500 }}
                />
                <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: "12px", paddingBottom: "20px" }} />
                <Bar dataKey="budget" name="Budget" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="actual" name="Actual" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                <Line type="monotone" dataKey="forecast" name="Forecast" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: "#f59e0b" }} />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Capital Projects List */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Capital Projects</CardTitle>
            <CardDescription>Major infrastructure investments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {capitalProjects.map((project) => (
              <div key={project.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{project.name}</p>
                    <p className="text-xs text-slate-500">{project.id}</p>
                  </div>
                  <Badge variant="outline" className="text-[10px] bg-blue-50 text-blue-600 border-blue-200">
                    {project.status}
                  </Badge>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-medium text-slate-900">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-500" 
                      style={{ width: `${project.progress}%` }} 
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <p className="text-slate-400">Spent</p>
                    <p className="font-semibold text-slate-900">${(project.spent / 1000000).toFixed(2)}M</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400">Budget</p>
                    <p className="font-semibold text-slate-900">${(project.budget / 1000000).toFixed(2)}M</p>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full text-xs font-medium text-slate-600 mt-4">
              Manage Capital Budget
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Departmental Budget Table */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-6">
          <div>
            <CardTitle className="text-lg font-semibold text-slate-900">Departmental Budget Visibility</CardTitle>
            <CardDescription>Detailed breakdown of expenditures by business unit</CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Search departments..." className="pl-10 h-9 text-sm" />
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
                <TableHead className="px-8 font-semibold text-slate-900">Department Name</TableHead>
                <TableHead className="font-semibold text-slate-900">Annual Budget</TableHead>
                <TableHead className="font-semibold text-slate-900">YTD Actual</TableHead>
                <TableHead className="font-semibold text-slate-900">Variance</TableHead>
                <TableHead className="font-semibold text-slate-900">Utilization</TableHead>
                <TableHead className="font-semibold text-slate-900">Status</TableHead>
                <TableHead className="text-right px-8"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departments.map((dept) => (
                <TableRow key={dept.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="px-8 font-medium text-slate-900">{dept.name}</TableCell>
                  <TableCell className="text-slate-600">${dept.budget.toLocaleString()}</TableCell>
                  <TableCell className="text-slate-600">${dept.actual.toLocaleString()}</TableCell>
                  <TableCell className={cn(
                    "font-medium",
                    dept.variance < 0 ? "text-red-600" : "text-emerald-600"
                  )}>
                    ${dept.variance.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3 w-32">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            (dept.actual / dept.budget) > 0.8 ? "bg-amber-500" : "bg-blue-500"
                          )} 
                          style={{ width: `${(dept.actual / dept.budget) * 100}%` }} 
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-500">{Math.round((dept.actual / dept.budget) * 100)}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn(
                      "text-[10px] font-medium",
                      dept.status === "On Track" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-amber-50 text-amber-600 border-amber-200"
                    )}>
                      {dept.status}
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
    </motion.div>
  );
}
