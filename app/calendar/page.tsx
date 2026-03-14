"use client"

import { useState, useMemo } from "react"
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Clock,
  Filter
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Navbar } from "@/components/navbar"

interface CalendarEvent {
  id: string
  projectId: string
  projectName: string
  taskName: string
  date: Date
  type: "deadline" | "meeting" | "delivery" | "milestone"
  assignee: string
  status: string
}

// Sample calendar events
const events: CalendarEvent[] = [
  { id: "1", projectId: "EDU-001", projectName: "โครงการจัดซื้อคอมพิวเตอร์", taskName: "ส่งเอกสาร TOR", date: new Date(2026, 2, 14), type: "deadline", assignee: "สมชาย", status: "รอตรวจ TOR" },
  { id: "2", projectId: "EDU-002", projectName: "โครงการจัดหาอุปกรณ์วิทยาศาสตร์", taskName: "ประชุมตรวจ TOR", date: new Date(2026, 2, 15), type: "meeting", assignee: "สมหญิง", status: "รอแก้ไข TOR" },
  { id: "3", projectId: "EDU-003", projectName: "โครงการปรับปรุงห้องเรียน IT", taskName: "ประกาศเชิญชวน", date: new Date(2026, 2, 18), type: "milestone", assignee: "วิชัย", status: "รอประกาศเชิญชวน" },
  { id: "4", projectId: "EDU-004", projectName: "โครงการติดตั้งระบบเครือข่าย", taskName: "กำหนดยื่นซอง", date: new Date(2026, 2, 20), type: "deadline", assignee: "นิภา", status: "เตรียมเอกสารประมูล" },
  { id: "5", projectId: "EDU-005", projectName: "โครงการจัดซื้อเครื่องพิมพ์", taskName: "ประกาศผลประมูล", date: new Date(2026, 2, 22), type: "milestone", assignee: "ประยุทธ์", status: "รอผลประมูล" },
  { id: "6", projectId: "EDU-006", projectName: "โครงการปรับปรุงห้องปฏิบัติการ", taskName: "ลงนามสัญญา", date: new Date(2026, 2, 25), type: "deadline", assignee: "สมศักดิ์", status: "เตรียมทำสัญญา" },
  { id: "7", projectId: "EDU-007", projectName: "โครงการจัดซื้อโปรเจคเตอร์", taskName: "ส่งมอบสินค้า", date: new Date(2026, 2, 28), type: "delivery", assignee: "สมชาย", status: "ส่งมอบและติดตั้ง" },
  { id: "8", projectId: "EDU-101", projectName: "โครงการติดตั้งระบบ LAN", taskName: "ติดตามสัญญา", date: new Date(2026, 2, 16), type: "deadline", assignee: "วิชัย", status: "ติดตามสัญญาซื้อขาย" },
  { id: "9", projectId: "EDU-102", projectName: "โครงการจัดซื้อเฟอร์นิเจอร์", taskName: "อนุมัติสั่งของ", date: new Date(2026, 2, 19), type: "milestone", assignee: "นิภา", status: "รออนุมัติสั่งสินค้า" },
  { id: "10", projectId: "EDU-103", projectName: "โครงการปรับปรุงห้องสมุด", taskName: "รอของเข้า", date: new Date(2026, 3, 2), type: "delivery", assignee: "ประยุทธ์", status: "ดำเนินการสั่งสินค้า" },
]

const THAI_MONTHS = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
]

const THAI_DAYS = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."]

function getEventTypeConfig(type: CalendarEvent["type"]) {
  const configs = {
    deadline: { label: "กำหนดส่ง", color: "bg-red-100 text-red-700 border-red-200", dotColor: "bg-red-500" },
    meeting: { label: "ประชุม", color: "bg-blue-100 text-blue-700 border-blue-200", dotColor: "bg-blue-500" },
    delivery: { label: "ส่งมอบ", color: "bg-green-100 text-green-700 border-green-200", dotColor: "bg-green-500" },
    milestone: { label: "เหตุการณ์สำคัญ", color: "bg-purple-100 text-purple-700 border-purple-200", dotColor: "bg-purple-500" },
  }
  return configs[type]
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)) // March 2026
  const [viewMode, setViewMode] = useState<"month" | "week">("month")
  const [filterType, setFilterType] = useState<string>("all")
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get days in month and first day of month
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOfMonth = new Date(year, month, 1).getDay()

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const days: (number | null)[] = []
    
    // Add empty slots for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null)
    }
    
    // Add actual days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    
    return days
  }, [daysInMonth, firstDayOfMonth])

  // Get events for a specific day
  const getEventsForDay = (day: number) => {
    return events.filter(event => {
      const eventDate = event.date
      const matches = eventDate.getDate() === day && 
        eventDate.getMonth() === month && 
        eventDate.getFullYear() === year
      
      if (filterType === "all") return matches
      return matches && event.type === filterType
    })
  }

  // Get events for selected date
  const selectedDateEvents = selectedDate 
    ? events.filter(event => {
        const matches = event.date.toDateString() === selectedDate.toDateString()
        if (filterType === "all") return matches
        return matches && event.type === filterType
      })
    : []

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
    setSelectedDate(null)
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
    setSelectedDate(null)
  }

  const goToToday = () => {
    const today = new Date()
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1))
    setSelectedDate(today)
  }

  // Check if a day is today
  const isToday = (day: number) => {
    const today = new Date()
    return day === today.getDate() && 
      month === today.getMonth() && 
      year === today.getFullYear()
  }

  // Upcoming events (next 7 days)
  const upcomingEvents = useMemo(() => {
    const today = new Date()
    const weekFromNow = new Date(today)
    weekFromNow.setDate(weekFromNow.getDate() + 7)
    
    return events
      .filter(event => {
        const matches = event.date >= today && event.date <= weekFromNow
        if (filterType === "all") return matches
        return matches && event.type === filterType
      })
      .sort((a, b) => a.date.getTime() - b.date.getTime())
  }, [filterType])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">ปฏิทิน</h1>
            <p className="text-sm text-gray-500">ดูกำหนดการและงานที่ต้องทำ</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[160px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="กรองประเภท" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">ทั้งหมด</SelectItem>
                <SelectItem value="deadline">กำหนดส่ง</SelectItem>
                <SelectItem value="meeting">ประชุม</SelectItem>
                <SelectItem value="delivery">ส่งมอบ</SelectItem>
                <SelectItem value="milestone">เหตุการณ์สำคัญ</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Grid */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={goToPreviousMonth}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <h2 className="text-xl font-semibold text-gray-900 min-w-[180px] text-center">
                      {THAI_MONTHS[month]} {year + 543}
                    </h2>
                    <Button variant="outline" size="icon" onClick={goToNextMonth}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button variant="outline" size="sm" onClick={goToToday}>
                    วันนี้
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Day Headers */}
                <div className="grid grid-cols-7 mb-2">
                  {THAI_DAYS.map((day, index) => (
                    <div 
                      key={day} 
                      className={`text-center py-2 text-sm font-medium ${
                        index === 0 ? "text-red-500" : index === 6 ? "text-blue-500" : "text-gray-500"
                      }`}
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, index) => {
                    if (day === null) {
                      return <div key={`empty-${index}`} className="h-24 bg-gray-50 rounded-lg" />
                    }

                    const dayEvents = getEventsForDay(day)
                    const isSelected = selectedDate?.getDate() === day && 
                      selectedDate?.getMonth() === month && 
                      selectedDate?.getFullYear() === year
                    const dayOfWeek = new Date(year, month, day).getDay()
                    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDate(new Date(year, month, day))}
                        className={`h-24 p-1.5 rounded-lg border transition-colors text-left flex flex-col ${
                          isSelected 
                            ? "bg-blue-50 border-blue-300" 
                            : isToday(day)
                              ? "bg-blue-100 border-blue-400"
                              : "bg-white border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className={`text-sm font-medium ${
                          isToday(day) 
                            ? "bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center"
                            : isWeekend
                              ? dayOfWeek === 0 ? "text-red-500" : "text-blue-500"
                              : "text-gray-900"
                        }`}>
                          {day}
                        </span>
                        
                        <div className="flex-1 overflow-hidden mt-1 space-y-0.5">
                          {dayEvents.slice(0, 3).map(event => {
                            const config = getEventTypeConfig(event.type)
                            return (
                              <div 
                                key={event.id}
                                className={`text-xs px-1 py-0.5 rounded truncate ${config.color}`}
                              >
                                {event.taskName}
                              </div>
                            )
                          })}
                          {dayEvents.length > 3 && (
                            <div className="text-xs text-gray-500 px-1">
                              +{dayEvents.length - 3} อื่นๆ
                            </div>
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                  <span className="text-sm text-gray-500">ประเภท:</span>
                  {["deadline", "meeting", "delivery", "milestone"].map(type => {
                    const config = getEventTypeConfig(type as CalendarEvent["type"])
                    return (
                      <div key={type} className="flex items-center gap-1.5">
                        <div className={`w-2.5 h-2.5 rounded-full ${config.dotColor}`} />
                        <span className="text-xs text-gray-600">{config.label}</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Date Events */}
            {selectedDate && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <CalendarIcon className="h-5 w-5 text-blue-600" />
                    {selectedDate.getDate()} {THAI_MONTHS[selectedDate.getMonth()]} {selectedDate.getFullYear() + 543}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedDateEvents.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">ไม่มีกำหนดการ</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedDateEvents.map(event => {
                        const config = getEventTypeConfig(event.type)
                        return (
                          <div key={event.id} className="p-3 bg-gray-50 rounded-lg space-y-2">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-xs font-mono">
                                {event.projectId}
                              </Badge>
                              <Badge className={config.color}>
                                {config.label}
                              </Badge>
                            </div>
                            <p className="font-medium text-gray-900">{event.taskName}</p>
                            <p className="text-sm text-gray-600">{event.projectName}</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>ผู้รับผิดชอบ: {event.assignee}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Upcoming Events */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-orange-500" />
                  กำหนดการ 7 วันข้างหน้า
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingEvents.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">ไม่มีกำหนดการ</p>
                ) : (
                  <div className="space-y-3">
                    {upcomingEvents.map(event => {
                      const config = getEventTypeConfig(event.type)
                      const eventDate = event.date
                      return (
                        <div 
                          key={event.id} 
                          className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                          onClick={() => setSelectedDate(eventDate)}
                        >
                          <div className="flex flex-col items-center min-w-[40px]">
                            <span className="text-xs text-gray-500">
                              {THAI_MONTHS[eventDate.getMonth()].slice(0, 3)}
                            </span>
                            <span className="text-lg font-bold text-gray-900">
                              {eventDate.getDate()}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <div className={`w-2 h-2 rounded-full ${config.dotColor}`} />
                              <span className="text-sm font-medium text-gray-900 truncate">
                                {event.taskName}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 truncate">
                              {event.projectId} - {event.projectName}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
