"use client"

import { useState, useMemo } from "react"
import { RefreshCw, Bell, Calendar, Filter } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface Task {
  id: string
  projectName: string
  institution: string
  assignee: {
    name: string
    avatar: string
    role: string
  }
  status: string
  dueDate: string
  dueDateObj: Date
}

// Helper to calculate days remaining and priority
function getDaysRemaining(dueDate: Date): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dueDate)
  due.setHours(0, 0, 0, 0)
  const diffTime = due.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

function getPriorityFromDays(daysRemaining: number): "ด่วนมาก" | "สำคัญ" | "ปกติ" | "เกินกำหนด" {
  if (daysRemaining < 0) return "เกินกำหนด"
  if (daysRemaining <= 3) return "ด่วนมาก"
  if (daysRemaining <= 7) return "สำคัญ"
  return "ปกติ"
}

// Sample tasks with dates
const tasks: Task[] = [
  {
    id: "EDU-001",
    projectName: "โครงการจัดซื้อคอมพิวเตอร์",
    institution: "มหาวิทยาลัยเกษตรศาสตร์",
    assignee: { name: "สมชาย", avatar: "", role: "Sales" },
    status: "รอตรวจ TOR",
    dueDate: "14/03/2026",
    dueDateObj: new Date(2026, 2, 14),
  },
  {
    id: "EDU-002",
    projectName: "โครงการจัดหาอุปกรณ์วิทยาศาสตร์",
    institution: "วิทยาลัยเทคนิคกรุงเทพ",
    assignee: { name: "สมหญิง", avatar: "", role: "Admin" },
    status: "รอแก้ไข TOR",
    dueDate: "18/03/2026",
    dueDateObj: new Date(2026, 2, 18),
  },
  {
    id: "EDU-003",
    projectName: "โครงการปรับปรุงห้องเรียน IT",
    institution: "โรงเรียนสวนกุหลาบวิทยาลัย",
    assignee: { name: "วิชัย", avatar: "", role: "Support" },
    status: "เตรียมเอกสารประมูล",
    dueDate: "20/03/2026",
    dueDateObj: new Date(2026, 2, 20),
  },
  {
    id: "EDU-004",
    projectName: "โครงการติดตั้งระบบเครือข่าย",
    institution: "สถาบันเทคโนโลยีพระจอมเกล้าฯ ลาดกระบัง",
    assignee: { name: "นิภา", avatar: "", role: "Sales" },
    status: "รออนุมัติใบขอขาย",
    dueDate: "22/03/2026",
    dueDateObj: new Date(2026, 2, 22),
  },
  {
    id: "EDU-005",
    projectName: "โครงการจัดซื้อเครื่องพิมพ์",
    institution: "มหาวิทยาลัยธรรมศาสตร์",
    assignee: { name: "ประยุทธ์", avatar: "", role: "Admin" },
    status: "รอผลประมูล",
    dueDate: "25/03/2026",
    dueDateObj: new Date(2026, 2, 25),
  },
  {
    id: "EDU-006",
    projectName: "โครงการปรับปรุงห้องปฏิบัติการ",
    institution: "จุฬาลงกรณ์มหาวิทยาลัย",
    assignee: { name: "สมศักดิ์", avatar: "", role: "Support" },
    status: "ติดตามสัญญาซื้อขาย",
    dueDate: "28/03/2026",
    dueDateObj: new Date(2026, 2, 28),
  },
  {
    id: "EDU-007",
    projectName: "โครงการจัดซื้อโปรเจคเตอร์",
    institution: "มหาวิทยาลัยมหิดล",
    assignee: { name: "สมชาย", avatar: "", role: "Sales" },
    status: "ส่งมอบและติดตั้ง",
    dueDate: "10/04/2026",
    dueDateObj: new Date(2026, 3, 10),
  },
]

// All statuses matching Kanban board
const allStatuses = [
  // Pre-bidding
  "รอตรวจ TOR",
  "รอแก้ไข TOR",
  "รอประกาศเชิญชวน",
  "เตรียมเอกสารประมูล",
  "รออนุมัติใบขอขาย",
  "รออนุมัติขั้นสุดท้าย",
  // Post-bidding
  "รอผลประมูล",
  "เตรียมทำสัญญา",
  "ติดตามสัญญาซื้อขาย",
  "ยืนยันข้อมูลเตรียมสั่งของ",
  "รออนุมัติสั่งสินค้า",
  "ดำเนินการสั่งสินค้า",
  "ส่งมอบและติดตั้ง",
]

function getPriorityBadge(priority: string, daysRemaining: number) {
  const styles: Record<string, string> = {
    "เกินกำหนด": "bg-red-100 text-red-700 hover:bg-red-100",
    "ด่วนมาก": "bg-pink-100 text-pink-700 hover:bg-pink-100",
    "สำคัญ": "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
    "ปกติ": "bg-green-100 text-green-700 hover:bg-green-100",
  }
  return (
    <div className="flex flex-col gap-1">
      <Badge variant="secondary" className={styles[priority]}>
        {priority}
      </Badge>
      <span className="text-xs text-gray-500">
        {daysRemaining < 0 
          ? `เกิน ${Math.abs(daysRemaining)} วัน`
          : daysRemaining === 0 
            ? "วันนี้" 
            : `อีก ${daysRemaining} วัน`}
      </span>
    </div>
  )
}

function getStatusBadge(status: string) {
  const statusColors: Record<string, string> = {
    // Pre-bidding
    "รอตรวจ TOR": "bg-slate-100 text-slate-700",
    "รอแก้ไข TOR": "bg-orange-100 text-orange-700",
    "รอประกาศเชิญชวน": "bg-yellow-100 text-yellow-700",
    "เตรียมเอกสารประมูล": "bg-blue-100 text-blue-700",
    "รออนุมัติใบขอขาย": "bg-purple-100 text-purple-700",
    "รออนุมัติขั้นสุดท้าย": "bg-green-100 text-green-700",
    // Post-bidding
    "รอผลประมูล": "bg-slate-100 text-slate-700",
    "เตรียมทำสัญญา": "bg-blue-100 text-blue-700",
    "ติดตามสัญญาซื้อขาย": "bg-orange-100 text-orange-700",
    "ยืนยันข้อมูลเตรียมสั่งของ": "bg-yellow-100 text-yellow-700",
    "รออนุมัติสั่งสินค้า": "bg-purple-100 text-purple-700",
    "ดำเนินการสั่งสินค้า": "bg-indigo-100 text-indigo-700",
    "ส่งมอบและติดตั้ง": "bg-green-100 text-green-700",
  }
  return (
    <Badge variant="secondary" className={statusColors[status] || "bg-gray-100 text-gray-700"}>
      {status}
    </Badge>
  )
}

function formatDate(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

export function TaskTable() {
  const [periodFilter, setPeriodFilter] = useState<"week" | "month">("week")
  const [startDate, setStartDate] = useState<string>("")
  const [endDate, setEndDate] = useState<string>("")
  const [showDateFilter, setShowDateFilter] = useState(false)

  const filteredTasks = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    // If custom date filter is applied
    if (startDate && endDate) {
      const start = new Date(startDate)
      const end = new Date(endDate)
      end.setHours(23, 59, 59, 999)
      return tasks.filter(task => {
        const taskDate = task.dueDateObj
        return taskDate >= start && taskDate <= end
      })
    }
    
    // Weekly filter - this week only
    if (periodFilter === "week") {
      const startOfWeek = new Date(today)
      const dayOfWeek = startOfWeek.getDay()
      const diff = startOfWeek.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1)
      startOfWeek.setDate(diff)
      startOfWeek.setHours(0, 0, 0, 0)
      
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(startOfWeek.getDate() + 6)
      endOfWeek.setHours(23, 59, 59, 999)
      
      return tasks.filter(task => {
        const taskDate = task.dueDateObj
        return taskDate >= startOfWeek && taskDate <= endOfWeek
      })
    }
    
    // Monthly filter - includes all tasks in this month (which includes this week)
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0)
    endOfMonth.setHours(23, 59, 59, 999)
    
    return tasks.filter(task => {
      const taskDate = task.dueDateObj
      return taskDate >= startOfMonth && taskDate <= endOfMonth
    })
  }, [periodFilter, startDate, endDate])

  const clearDateFilter = () => {
    setStartDate("")
    setEndDate("")
    setShowDateFilter(false)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Table Header Controls */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-500 hover:text-blue-600 hover:bg-blue-50"
          >
            <RefreshCw className="h-5 w-5" />
            <span className="sr-only">รีเฟรช</span>
          </Button>
          
          {/* Period Filter Tabs */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1 ml-2">
            <button
              onClick={() => { setPeriodFilter("week"); clearDateFilter() }}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                periodFilter === "week" && !startDate
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              งานสัปดาห์นี้
            </button>
            <button
              onClick={() => { setPeriodFilter("month"); clearDateFilter() }}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                periodFilter === "month" && !startDate
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              งานเดือนนี้
            </button>
          </div>

          {/* Custom Date Range Filter */}
          <Popover open={showDateFilter} onOpenChange={setShowDateFilter}>
            <PopoverTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className={`ml-2 gap-2 ${startDate && endDate ? "bg-blue-50 border-blue-300 text-blue-700" : ""}`}
              >
                <Filter className="h-4 w-4" />
                {startDate && endDate 
                  ? `${formatDate(new Date(startDate))} - ${formatDate(new Date(endDate))}`
                  : "กรองช่วงวันที่"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="start">
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">เลือกช่วงวันที่</h4>
                <div className="grid gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-600">วันเริ่มต้น</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-600">วันสิ้นสุด</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={clearDateFilter}
                  >
                    ล้าง
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => setShowDateFilter(false)}
                    disabled={!startDate || !endDate}
                  >
                    ตกลง
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <Badge variant="secondary" className="bg-gray-100 text-gray-600">
          {filteredTasks.length} รายการ
        </Badge>
      </div>

      {/* Data Table */}
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 hover:bg-gray-50">
            <TableHead className="font-semibold text-gray-700 w-[280px]">ชื่อโครงการ / สถาบัน</TableHead>
            <TableHead className="font-semibold text-gray-700">ผู้รับผิดชอบ</TableHead>
            <TableHead className="font-semibold text-gray-700">ความสำคัญ</TableHead>
            <TableHead className="font-semibold text-gray-700">สถานะ</TableHead>
            <TableHead className="font-semibold text-gray-700">กำหนดแล้วเสร็จ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredTasks.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                ไม่พบข้อมูลงานในช่วงเวลาที่เลือก
              </TableCell>
            </TableRow>
          ) : (
            filteredTasks.map((task) => {
              const daysRemaining = getDaysRemaining(task.dueDateObj)
              const priority = getPriorityFromDays(daysRemaining)
              const isOverdue = daysRemaining < 0

              return (
                <TableRow key={task.id} className="hover:bg-gray-50">
                  <TableCell className="max-w-[280px]">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium text-gray-900 break-words whitespace-normal">
                        {task.id} {task.projectName}
                      </span>
                      <span className="text-sm text-gray-500 break-words whitespace-normal">
                        {task.institution}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
                        <AvatarFallback className="bg-gray-200 text-gray-700 text-xs">
                          {task.assignee.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-900">{task.assignee.name}</span>
                        <span className="text-xs text-gray-500">{task.assignee.role}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(priority, daysRemaining)}</TableCell>
                  <TableCell>{getStatusBadge(task.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {isOverdue && (
                        <Bell className="h-4 w-4 text-red-500 fill-red-500" />
                      )}
                      <span className={isOverdue ? "text-red-600 font-medium" : "text-gray-700"}>
                        {task.dueDate}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
