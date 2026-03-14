"use client"

import { useState } from "react"
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  FolderKanban,
  CheckCircle2,
  Clock,
  AlertCircle,
  Target,
  Calendar
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Navbar } from "@/components/navbar"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

// Monthly project data
const monthlyData = [
  { month: "ม.ค.", projects: 8, completed: 5, value: 2.4 },
  { month: "ก.พ.", projects: 12, completed: 8, value: 3.8 },
  { month: "มี.ค.", projects: 15, completed: 10, value: 5.2 },
  { month: "เม.ย.", projects: 10, completed: 7, value: 3.1 },
  { month: "พ.ค.", projects: 14, completed: 11, value: 4.5 },
  { month: "มิ.ย.", projects: 18, completed: 12, value: 6.2 },
]

// Team performance data
const teamPerformance = [
  { name: "สมชาย", completed: 15, inProgress: 3, pending: 2 },
  { name: "สมหญิง", completed: 12, inProgress: 4, pending: 1 },
  { name: "วิชัย", completed: 10, inProgress: 2, pending: 3 },
  { name: "นิภา", completed: 14, inProgress: 5, pending: 2 },
  { name: "ประยุทธ์", completed: 8, inProgress: 3, pending: 4 },
  { name: "สมศักดิ์", completed: 11, inProgress: 2, pending: 1 },
]

// Status distribution - using computed colors
const statusDistributionColors = ["#64748b", "#f97316", "#eab308", "#3b82f6", "#a855f7", "#22c55e"]
const statusDistribution = [
  { name: "รอตรวจ TOR", value: 5, color: "#64748b" },
  { name: "รอแก้ไข TOR", value: 3, color: "#f97316" },
  { name: "เตรียมเอกสาร", value: 8, color: "#eab308" },
  { name: "รอผลประมูล", value: 4, color: "#3b82f6" },
  { name: "ดำเนินการ", value: 6, color: "#a855f7" },
  { name: "เสร็จสิ้น", value: 12, color: "#22c55e" },
]

// Priority distribution
const priorityDistribution = [
  { name: "ด่วนมาก", value: 8, color: "#ec4899" },
  { name: "สำคัญ", value: 15, color: "#eab308" },
  { name: "ปกติ", value: 20, color: "#22c55e" },
]

// Win rate by month
const winRateData = [
  { month: "ม.ค.", winRate: 62 },
  { month: "ก.พ.", winRate: 68 },
  { month: "มี.ค.", winRate: 72 },
  { month: "เม.ย.", winRate: 65 },
  { month: "พ.ค.", winRate: 78 },
  { month: "มิ.ย.", winRate: 75 },
]

// Institution type distribution
const institutionTypes = [
  { name: "มหาวิทยาลัย", value: 18, color: "#3b82f6" },
  { name: "วิทยาลัย", value: 12, color: "#8b5cf6" },
  { name: "โรงเรียน", value: 8, color: "#10b981" },
  { name: "สถาบันวิจัย", value: 5, color: "#f59e0b" },
]

function StatCard({ 
  title, 
  value, 
  change, 
  changeType, 
  icon: Icon, 
  description 
}: { 
  title: string
  value: string | number
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  icon: React.ComponentType<{ className?: string }>
  description?: string
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
        <Icon className="h-5 w-5 text-gray-400" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        {change && (
          <p className={`text-xs flex items-center gap-1 mt-1 ${
            changeType === "positive" ? "text-green-600" : 
            changeType === "negative" ? "text-red-600" : "text-gray-500"
          }`}>
            {changeType === "positive" ? <TrendingUp className="h-3 w-3" /> : 
             changeType === "negative" ? <TrendingDown className="h-3 w-3" /> : null}
            {change}
          </p>
        )}
        {description && (
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  )
}

export default function StatsPage() {
  const [timeRange, setTimeRange] = useState("6months")

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">สถิติ</h1>
            <p className="text-sm text-gray-500">ภาพรวมข้อมูลและรายงานสถิติทั้งหมด</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[180px]">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue placeholder="ช่วงเวลา" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">1 เดือนล่าสุด</SelectItem>
                <SelectItem value="3months">3 เดือนล่าสุด</SelectItem>
                <SelectItem value="6months">6 เดือนล่าสุด</SelectItem>
                <SelectItem value="1year">1 ปีล่าสุด</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="โครงการทั้งหมด"
            value={77}
            change="+12% จากเดือนก่อน"
            changeType="positive"
            icon={FolderKanban}
          />
          <StatCard
            title="เสร็จสิ้นแล้ว"
            value={53}
            change="68.8% completion rate"
            changeType="positive"
            icon={CheckCircle2}
          />
          <StatCard
            title="กำลังดำเนินการ"
            value={19}
            description="รวม 24 งานย่อย"
            icon={Clock}
          />
          <StatCard
            title="เกินกำหนด"
            value={5}
            change="-2 จากเดือนก่อน"
            changeType="positive"
            icon={AlertCircle}
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Project Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                แนวโน้มโครงการรายเดือน
              </CardTitle>
              <CardDescription>จำนวนโครงการและมูลค่ารวม (ล้านบาท)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  projects: { label: "โครงการใหม่", color: "#3b82f6" },
                  completed: { label: "เสร็จสิ้น", color: "#22c55e" },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar dataKey="projects" name="โครงการใหม่" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" name="เสร็จสิ้น" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Win Rate Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                อัตราการชนะประมูล
              </CardTitle>
              <CardDescription>เปอร์เซ็นต์การชนะประมูลรายเดือน</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  winRate: { label: "Win Rate", color: "#22c55e" },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={winRateData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
                    <ChartTooltip 
                      content={<ChartTooltipContent />}
                      formatter={(value) => [`${value}%`, "Win Rate"]}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="winRate" 
                      stroke="#22c55e" 
                      strokeWidth={3}
                      dot={{ fill: "#22c55e", strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">สถานะโครงการ</CardTitle>
              <CardDescription>การกระจายตามสถานะปัจจุบัน</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {statusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name) => [`${value} โครงการ`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {statusDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-gray-600 truncate">{item.name}</span>
                    <span className="text-xs font-medium ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Priority Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">ระดับความสำคัญ</CardTitle>
              <CardDescription>การกระจายตามลำดับความสำคัญ</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={priorityDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {priorityDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name) => [`${value} โครงการ`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {priorityDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-600">{item.name}</span>
                    <span className="text-sm font-medium ml-auto">{item.value}</span>
                    <Badge variant="secondary" className="text-xs">
                      {Math.round((item.value / 43) * 100)}%
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Institution Types */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">ประเภทสถาบัน</CardTitle>
              <CardDescription>การกระจายตามประเภทหน่วยงาน</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={institutionTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {institutionTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name) => [`${value} โครงการ`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {institutionTypes.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-600">{item.name}</span>
                    <span className="text-sm font-medium ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              ผลงานทีม
            </CardTitle>
            <CardDescription>สรุปผลงานแต่ละคนในทีม</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                completed: { label: "เสร็จสิ้น", color: "#22c55e" },
                inProgress: { label: "กำลังดำเนินการ", color: "#3b82f6" },
                pending: { label: "รอดำเนินการ", color: "#94a3b8" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={80} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="completed" name="เสร็จสิ้น" fill="#22c55e" stackId="stack" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="inProgress" name="กำลังดำเนินการ" fill="#3b82f6" stackId="stack" />
                  <Bar dataKey="pending" name="รอดำเนินการ" fill="#94a3b8" stackId="stack" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
