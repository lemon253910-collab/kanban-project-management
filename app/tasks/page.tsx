"use client"

import { useState } from "react"
import { 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ChevronDown,
  Calendar,
  FileText,
  MoreHorizontal,
  Eye,
  Edit,
  MessageSquare
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Navbar } from "@/components/navbar"

interface UserTask {
  id: string
  projectId: string
  projectName: string
  institution: string
  taskName: string
  description: string
  status: "pending" | "in-progress" | "completed" | "overdue"
  priority: "ด่วนมาก" | "สำคัญ" | "ปกติ"
  dueDate: string
  createdDate: string
  notes: string[]
  stage: string
}

// Current user's tasks
const currentUser = {
  name: "สมชาย",
  role: "Sales",
  avatar: ""
}

const userTasks: UserTask[] = [
  {
    id: "TASK-001",
    projectId: "EDU-001",
    projectName: "โครงการจัดซื้อคอมพิวเตอร์",
    institution: "มหาวิทยาลัยเกษตรศาสตร์",
    taskName: "ตรวจสอบเอกสาร TOR",
    description: "ตรวจสอบเอกสาร TOR และเตรียมส่งให้ Support ตรวจ",
    status: "overdue",
    priority: "ด่วนมาก",
    dueDate: "14/03/2026",
    createdDate: "10/03/2026",
    notes: ["รอข้อมูลจากลูกค้า", "ติดต่อลูกค้าแล้ว 2 ครั้ง"],
    stage: "รอตรวจ TOR"
  },
  {
    id: "TASK-002",
    projectId: "EDU-004",
    projectName: "โครงการติดตั้งระบบเครือข่าย",
    institution: "สถาบันเทคโนโลยีพระจอมเกล้าฯ ลาดกระบัง",
    taskName: "เตรียมใบเสนอราคา",
    description: "จัดทำใบเสนอราคาและส่งให้ Manager อนุมัติ",
    status: "in-progress",
    priority: "สำคัญ",
    dueDate: "18/03/2026",
    createdDate: "12/03/2026",
    notes: ["กำลังคำนวณต้นทุน"],
    stage: "เตรียมเอกสารประมูล"
  },
  {
    id: "TASK-003",
    projectId: "EDU-007",
    projectName: "โครงการจัดซื้อโปรเจคเตอร์",
    institution: "มหาวิทยาลัยมหิดล",
    taskName: "ติดตามผลการประมูล",
    description: "เช็กผลประกาศจากเว็บกรมบัญชีกลาง",
    status: "pending",
    priority: "ปกติ",
    dueDate: "20/03/2026",
    createdDate: "15/03/2026",
    notes: [],
    stage: "รอผลประมูล"
  },
  {
    id: "TASK-004",
    projectId: "EDU-003",
    projectName: "โครงการปรับปรุงห้องเรียน IT",
    institution: "โรงเรียนสวนกุหลาบวิทยาลัย",
    taskName: "ประสานงานกับ Admin เรื่องเอกสาร",
    description: "ส่งข้อมูลให้ Admin จัดเตรียมเอกสารสัญญา",
    status: "completed",
    priority: "ปกติ",
    dueDate: "12/03/2026",
    createdDate: "08/03/2026",
    notes: ["เสร็จเรียบร้อยแล้ว"],
    stage: "เตรียมทำสัญญา"
  },
  {
    id: "TASK-005",
    projectId: "EDU-101",
    projectName: "โครงการปรับปรุงห้องปฏิบัติการ",
    institution: "จุฬาลงกรณ์มหาวิทยาลัย",
    taskName: "นัดหมายส่งมอบสินค้า",
    description: "ประสานงานกับลูกค้าเพื่อนัดวันส่งมอบและติดตั้ง",
    status: "in-progress",
    priority: "ด่วนมาก",
    dueDate: "16/03/2026",
    createdDate: "10/03/2026",
    notes: ["รอลูกค้ายืนยันวันที่"],
    stage: "ส่งมอบและติดตั้ง"
  },
]

function getStatusConfig(status: UserTask["status"]) {
  const configs = {
    "pending": { label: "รอดำเนินการ", color: "bg-gray-100 text-gray-700", icon: Clock },
    "in-progress": { label: "กำลังดำเนินการ", color: "bg-blue-100 text-blue-700", icon: Clock },
    "completed": { label: "เสร็จสิ้น", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
    "overdue": { label: "เกินกำหนด", color: "bg-red-100 text-red-700", icon: AlertCircle },
  }
  return configs[status]
}

function getPriorityConfig(priority: UserTask["priority"]) {
  const configs = {
    "ด่วนมาก": "bg-pink-100 text-pink-700 border-pink-200",
    "สำคัญ": "bg-yellow-100 text-yellow-700 border-yellow-200",
    "ปกติ": "bg-green-100 text-green-700 border-green-200",
  }
  return configs[priority]
}

function TaskCard({ task }: { task: UserTask }) {
  const statusConfig = getStatusConfig(task.status)
  const StatusIcon = statusConfig.icon

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          {/* Left: Task Info */}
          <div className="flex-1 space-y-3">
            {/* Header Row */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs font-mono">
                {task.projectId}
              </Badge>
              <Badge variant="secondary" className={getPriorityConfig(task.priority)}>
                {task.priority}
              </Badge>
              <Badge variant="secondary" className={statusConfig.color}>
                <StatusIcon className="h-3 w-3 mr-1" />
                {statusConfig.label}
              </Badge>
            </div>

            {/* Task Name */}
            <h3 className="font-semibold text-gray-900">{task.taskName}</h3>
            
            {/* Project Info */}
            <div className="text-sm text-gray-600">
              <p className="font-medium">{task.projectName}</p>
              <p className="text-gray-500">{task.institution}</p>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600">{task.description}</p>

            {/* Stage Badge */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">ขั้นตอน:</span>
              <Badge variant="outline" className="text-xs">
                {task.stage}
              </Badge>
            </div>

            {/* Notes Preview */}
            {task.notes.length > 0 && (
              <div className="bg-gray-50 rounded-md p-2 text-sm text-gray-600">
                <div className="flex items-center gap-1 text-gray-500 mb-1">
                  <MessageSquare className="h-3 w-3" />
                  <span className="text-xs">บันทึกล่าสุด:</span>
                </div>
                <p className="text-gray-700">{task.notes[task.notes.length - 1]}</p>
              </div>
            )}

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>สร้างเมื่อ: {task.createdDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span className={task.status === "overdue" ? "text-red-600 font-medium" : ""}>
                  กำหนดแล้วเสร็จ: {task.dueDate}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex flex-col items-end gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Eye className="h-4 w-4 mr-2" />
                  ดูรายละเอียด
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Edit className="h-4 w-4 mr-2" />
                  แก้ไข
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  เพิ่มบันทึก
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  ทำเครื่องหมายเสร็จ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function TasksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")

  const filteredTasks = userTasks.filter(task => {
    const matchesSearch = 
      task.taskName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.projectId.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || task.status === statusFilter
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  // Summary stats
  const stats = {
    total: userTasks.length,
    pending: userTasks.filter(t => t.status === "pending").length,
    inProgress: userTasks.filter(t => t.status === "in-progress").length,
    completed: userTasks.filter(t => t.status === "completed").length,
    overdue: userTasks.filter(t => t.status === "overdue").length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">งานที่ต้องทำ</h1>
              <p className="text-sm text-gray-500">งานทั้งหมดที่ได้รับมอบหมายให้คุณ</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback className="bg-blue-100 text-blue-700">
                {currentUser.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-gray-900">{currentUser.name}</p>
              <p className="text-xs text-gray-500">{currentUser.role}</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">งานทั้งหมด</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-l-4 border-l-gray-400">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">รอดำเนินการ</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-700">{stats.pending}</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">กำลังดำเนินการ</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">เสร็จสิ้น</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-l-4 border-l-red-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">เกินกำหนด</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-600">{stats.overdue}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="ค้นหางาน, โครงการ, หรือรหัส..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  สถานะ
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setStatusFilter("all")}>ทั้งหมด</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("pending")}>รอดำเนินการ</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("in-progress")}>กำลังดำเนินการ</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("completed")}>เสร็จสิ้น</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("overdue")}>เกินกำหนด</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <FileText className="h-4 w-4" />
                  ความสำคัญ
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setPriorityFilter("all")}>ทั้งหมด</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("ด่วนมาก")}>ด่วนมาก</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("สำคัญ")}>สำคัญ</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriorityFilter("ปกติ")}>ปกติ</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Active Filters Display */}
        {(statusFilter !== "all" || priorityFilter !== "all") && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-gray-500">ตัวกรอง:</span>
            {statusFilter !== "all" && (
              <Badge variant="secondary" className="gap-1">
                สถานะ: {getStatusConfig(statusFilter as UserTask["status"]).label}
                <button onClick={() => setStatusFilter("all")} className="ml-1 hover:text-red-600">×</button>
              </Badge>
            )}
            {priorityFilter !== "all" && (
              <Badge variant="secondary" className="gap-1">
                ความสำคัญ: {priorityFilter}
                <button onClick={() => setPriorityFilter("all")} className="ml-1 hover:text-red-600">×</button>
              </Badge>
            )}
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs text-gray-500"
              onClick={() => { setStatusFilter("all"); setPriorityFilter("all") }}
            >
              ล้างทั้งหมด
            </Button>
          </div>
        )}

        {/* Task List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <Card className="bg-white">
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">ไม่พบงานที่ตรงกับการค้นหา</p>
              </CardContent>
            </Card>
          ) : (
            filteredTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          )}
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-500 text-center">
          แสดง {filteredTasks.length} จาก {userTasks.length} งาน
        </div>
      </main>
    </div>
  )
}
