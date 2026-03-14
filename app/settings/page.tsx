"use client"

import { useState, useEffect } from "react"
import { 
  Settings, 
  Users, 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  GripVertical,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Palette,
  LayoutGrid,
  Calendar,
  FileText,
  Upload,
  Check,
  Clock,
  User,
  ChevronDown,
  ChevronUp,
  FolderOpen,
  Copy,
  Paperclip
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Navbar } from "@/components/navbar"

interface User {
  id: string
  name: string
  role: string
  avatar: string
  email: string
  enabled: boolean
}

interface KanbanColumn {
  id: string
  title: string
  bgColor: string
  responsibleRole: string
  order: number
  cardFields: CardFieldConfig[]
  statusOptions: string[]
  customStatusLabel: string
  allowStatusUpdate: boolean
  requiredApproval: boolean
  notificationSettings: {
    email: boolean
    line: boolean
    autoReminder: boolean
    reminderDays: number
  }
}

interface CardFieldConfig {
  fieldId: string
  visible: boolean
  order: number
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"users" | "kanban">("users")
  
  // User Management State
  const [users, setUsers] = useState<User[]>([
    { id: "1", name: "สมชาย", role: "Technical", avatar: "", email: "somchai@company.com", enabled: true },
    { id: "2", name: "สมหญิง", role: "Admin", avatar: "", email: "somying@company.com", enabled: true },
    { id: "3", name: "วิชัย", role: "Technical Manager", avatar: "", email: "vichai@company.com", enabled: true },
    { id: "4", name: "นิภา", role: "Sales", avatar: "", email: "nipa@company.com", enabled: true },
    { id: "5", name: "ประยุทธ์", role: "Admin", avatar: "", email: "prayut@company.com", enabled: true },
    { id: "6", name: "สมศักดิ์", role: "Support", avatar: "", email: "somsak@company.com", enabled: true },
    { id: "7", name: "มานี", role: "Manager", avatar: "", email: "manee@company.com", enabled: true },
    { id: "8", name: "ปิติ", role: "Purchasing", avatar: "", email: "piti@company.com", enabled: true },
  ])

  const [showUserDialog, setShowUserDialog] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [newUser, setNewUser] = useState<Partial<User>>({
    name: "",
    role: "",
    email: "",
    enabled: true
  })

  // Kanban Board State
  const [kanbanColumns, setKanbanColumns] = useState<KanbanColumn[]>([
    {
      id: "tor-review",
      title: "ตรวจ TOR",
      bgColor: "bg-slate-600",
      responsibleRole: "Technical",
      order: 1,
      cardFields: [
        { fieldId: "assignee", visible: true, order: 1 },
        { fieldId: "dueDate", visible: true, order: 2 },
        { fieldId: "priority", visible: true, order: 3 },
      ],
      statusOptions: ["รอตรวจ", "กำลังตรวจ", "ตรวจเสร็จ", "ต้องแก้ไข", "ไม่ผ่าน"],
      customStatusLabel: "สถานะการตรวจ",
      allowStatusUpdate: true,
      requiredApproval: false,
      notificationSettings: {
        email: true,
        line: false,
        autoReminder: true,
        reminderDays: 2
      }
    },
    {
      id: "waiting-announcement",
      title: "ประกาศเชิญชวน",
      bgColor: "bg-yellow-500",
      responsibleRole: "Admin / Sales",
      order: 2,
      cardFields: [
        { fieldId: "assignee", visible: true, order: 1 },
        { fieldId: "dueDate", visible: true, order: 2 },
        { fieldId: "notes", visible: true, order: 3 },
      ],
      statusOptions: ["รอประกาศ", "ประกาศแล้ว", "รอดรับแล้วแล้วแล้ว", "ยกเลิก"],
      customStatusLabel: "สถานะการประกาศ",
      allowStatusUpdate: true,
      requiredApproval: true,
      notificationSettings: {
        email: true,
        line: true,
        autoReminder: false,
        reminderDays: 3
      }
    },
    {
      id: "prepare-docs",
      title: "เตรียมเอกสารประมูล",
      bgColor: "bg-blue-500",
      responsibleRole: "Sales",
      order: 3,
      cardFields: [
        { fieldId: "assignee", visible: true, order: 1 },
        { fieldId: "dueDate", visible: true, order: 2 },
        { fieldId: "documents", visible: true, order: 3 },
      ],
      statusOptions: ["รอเอกสาร", "กำลังเตรียม", "เตรียมเสร็จ", "ส่งมอบแล้ว"],
      customStatusLabel: "สถานะเอกสาร",
      allowStatusUpdate: true,
      requiredApproval: false,
      notificationSettings: {
        email: false,
        line: false,
        autoReminder: true,
        reminderDays: 1
      }
    },
    {
      id: "sales-approval",
      title: "อนุมัติใบขอขาย",
      bgColor: "bg-purple-500",
      responsibleRole: "Technical / Tech Manager",
      order: 4,
      cardFields: [
        { fieldId: "assignee", visible: true, order: 1 },
        { fieldId: "dueDate", visible: true, order: 2 },
        { fieldId: "notes", visible: true, order: 3 },
      ],
      statusOptions: ["รออนุมัติ", "อนุมัติแล้ว", "ไม่อนุมัติ", "ต้องแก้ไข"],
      customStatusLabel: "สถานะการอนุมัติ",
      allowStatusUpdate: true,
      requiredApproval: true,
      notificationSettings: {
        email: true,
        line: true,
        autoReminder: true,
        reminderDays: 2
      }
    },
    {
      id: "final-approval",
      title: "อนุมัติขั้นสุดท้าย",
      bgColor: "bg-green-600",
      responsibleRole: "Admin",
      order: 5,
      cardFields: [
        { fieldId: "assignee", visible: true, order: 1 },
        { fieldId: "dueDate", visible: true, order: 2 },
        { fieldId: "notes", visible: true, order: 3 },
      ],
      statusOptions: ["รออนุมัติสุดท้าย", "อนุมัติสุดท้ายแล้ว", "ไม่อนุมัติ"],
      customStatusLabel: "สถานะอนุมัติสุดท้าย",
      allowStatusUpdate: true,
      requiredApproval: true,
      notificationSettings: {
        email: true,
        line: false,
        autoReminder: false,
        reminderDays: 1
      }
    }
  ])

  // User Management Functions
  const handleAddUser = () => {
    console.log('handleAddUser called with:', newUser)
    if (newUser.name && newUser.role && newUser.email) {
      const user: User = {
        id: Date.now().toString(),
        name: newUser.name,
        role: newUser.role,
        email: newUser.email,
        avatar: "",
        enabled: newUser.enabled || true
      }
      setUsers([...users, user])
      setNewUser({ name: "", role: "", email: "", enabled: true })
      setShowUserDialog(false)
      console.log('User added successfully:', user)
    } else {
      console.log('Missing required fields:', newUser)
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setNewUser({ name: user.name, role: user.role, email: user.email, enabled: user.enabled })
    setShowUserDialog(true)
  }

  const handleUpdateUser = () => {
    console.log('handleUpdateUser called with:', editingUser, newUser)
    if (editingUser && newUser.name && newUser.role && newUser.email) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...newUser } as User : u))
      setEditingUser(null)
      setNewUser({ name: "", role: "", email: "", enabled: true })
      setShowUserDialog(false)
      console.log('User updated successfully')
    } else {
      console.log('Missing required fields or no editing user:', { editingUser, newUser })
    }
  }

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId))
  }

  const handleToggleUser = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, enabled: !u.enabled } : u))
  }

  // Kanban Board Functions
  const updateKanbanColumn = (columnId: string, updates: Partial<KanbanColumn>) => {
    setKanbanColumns(columns => 
      columns.map(col => col.id === columnId ? { ...col, ...updates } : col)
    )
  }

  const moveKanbanColumn = (columnId: string, direction: "up" | "down") => {
    const columns = [...kanbanColumns].sort((a, b) => a.order - b.order)
    const index = columns.findIndex(col => col.id === columnId)
    
    if (index === -1) return
    
    const newIndex = direction === "up" ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= columns.length) return
    
    const [removed] = columns.splice(index, 1)
    columns.splice(newIndex, 0, removed)
    
    // Update order numbers
    columns.forEach((col, idx) => {
      col.order = idx + 1
    })
    
    setKanbanColumns(columns)
  }

  const updateCardField = (columnId: string, fieldId: string, updates: Partial<CardFieldConfig>) => {
    setKanbanColumns(columns => 
      columns.map(col => {
        if (col.id === columnId) {
          return {
            ...col,
            cardFields: col.cardFields.map(field => 
              field.fieldId === fieldId ? { ...field, ...updates } : field
            )
          }
        }
        return col
      })
    )
  }

  const defaultRoles = ["Admin", "Technical", "Sales", "Support", "Manager", "Purchasing"]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">การตั้งค่า</h1>
            <p className="text-sm text-gray-500">
              จัดการผู้ใช้งานและการตั้งค่ากระดานติดตามสถานะ
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "users" | "kanban")} className="mb-6">
          <TabsList className="bg-white border">
            <TabsTrigger value="users" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Users className="h-4 w-4 mr-2" />
              รายชื่อผู้ใช้งาน
            </TabsTrigger>
            <TabsTrigger value="kanban" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <LayoutGrid className="h-4 w-4 mr-2" />
              กระดานติดตามสถานะ
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-blue-600" />
                  รายชื่อผู้ใช้งาน
                </CardTitle>
                <Button onClick={() => { setEditingUser(null); setNewUser({ name: "", role: "", email: "", enabled: true }); setShowUserDialog(true) }}>
                  <Plus className="h-4 w-4 mr-2" />
                  เพิ่มผู้ใช้งาน
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                        <Badge variant={user.enabled ? "default" : "secondary"}>
                          {user.role}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={user.enabled}
                          onCheckedChange={() => handleToggleUser(user.id)}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditUser(user)}
                        >
                          <Edit2 className="h-3 w-3 mr-1" />
                          แก้ไข
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-500 hover:text-red-700 border-red-200 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          ลบ
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Kanban Tab */}
          <TabsContent value="kanban" className="mt-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <LayoutGrid className="h-5 w-5 text-blue-600" />
                    การตั้งค่ากระดานติดตามสถานะ
                  </CardTitle>
                  <p className="text-sm text-gray-500">
                    แก้ไขชื่อขั้นตอน, จัดลำดับ, และปรับแต่งการ์ดของแต่ละขั้นตอน
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {kanbanColumns
                      .sort((a, b) => a.order - b.order)
                      .map((column) => (
                        <KanbanStageCard
                          key={column.id}
                          column={column}
                          onUpdate={(updates) => updateKanbanColumn(column.id, updates)}
                          onMoveUp={() => moveKanbanColumn(column.id, "up")}
                          onMoveDown={() => moveKanbanColumn(column.id, "down")}
                          onUpdateCardField={(fieldId, updates) => updateCardField(column.id, fieldId, updates)}
                        />
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* User Dialog */}
        <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingUser ? "แก้ไขผู้ใช้งาน" : "เพิ่มผู้ใช้งาน"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="userName">ชื่อผู้ใช้งาน *</Label>
                <Input
                  id="userName"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  placeholder="กรอกชื่อผู้ใช้งาน"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userEmail">อีเมล *</Label>
                <Input
                  id="userEmail"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  placeholder="กรอกอีเมล"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="userRole">ตำแหน่ง *</Label>
                <Select value={newUser.role} onValueChange={(value) => setNewUser({ ...newUser, role: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="เลือกตำแหน่ง" />
                  </SelectTrigger>
                  <SelectContent>
                    {defaultRoles.map(role => (
                      <SelectItem key={role} value={role}>{role}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Switch 
                  checked={newUser.enabled}
                  onCheckedChange={(checked) => setNewUser({ ...newUser, enabled: checked })}
                />
                <Label className="text-sm">เปิดใช้งาน</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowUserDialog(false)}>
                ยกเลิก
              </Button>
              <Button onClick={editingUser ? handleUpdateUser : handleAddUser} className="bg-blue-600 hover:bg-blue-700">
                {editingUser ? "บันทึกการแก้ไข" : "เพิ่มผู้ใช้งาน"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}

interface KanbanStageCardProps {
  column: KanbanColumn
  onUpdate: (updates: Partial<KanbanColumn>) => void
  onMoveUp: () => void
  onMoveDown: () => void
  onUpdateCardField: (fieldId: string, updates: Partial<CardFieldConfig>) => void
}

function KanbanStageCard({ column, onUpdate, onMoveUp, onMoveDown, onUpdateCardField }: KanbanStageCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="p-4 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded-full ${column.bgColor}`}></div>
            <div>
              <h3 className="font-medium text-gray-900">{column.title}</h3>
              <p className="text-sm text-gray-500">{column.responsibleRole}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={onMoveUp}>
              <ArrowUp className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onMoveDown}>
              <ArrowDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {isExpanded && (
          <div className="space-y-4">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>ชื่อขั้นตอน</Label>
                <Input
                  value={column.title}
                  onChange={(e) => onUpdate({ title: e.target.value })}
                  placeholder="กรอกชื่อขั้นตอน"
                />
              </div>
              <div className="space-y-2">
                <Label>ผู้รับผิดชอบ</Label>
                <Input
                  value={column.responsibleRole}
                  onChange={(e) => onUpdate({ responsibleRole: e.target.value })}
                  placeholder="กรอกผู้รับผิดชอบ"
                />
              </div>
            </div>
            
            {/* Color Selection */}
            <div className="space-y-2">
              <Label>สีพื้นหลัง</Label>
              <div className="flex gap-2">
                {[
                  { value: "bg-slate-600", label: "Slate", color: "#475569" },
                  { value: "bg-yellow-500", label: "Yellow", color: "#eab308" },
                  { value: "bg-blue-500", label: "Blue", color: "#3b82f6" },
                  { value: "bg-purple-500", label: "Purple", color: "#a855f7" },
                  { value: "bg-green-600", label: "Green", color: "#16a34a" },
                  { value: "bg-red-500", label: "Red", color: "#ef4444" },
                  { value: "bg-orange-500", label: "Orange", color: "#f97316" },
                  { value: "bg-pink-500", label: "Pink", color: "#ec4899" },
                ].map((color) => (
                  <button
                    key={color.value}
                    onClick={() => onUpdate({ bgColor: color.value })}
                    className={`px-3 py-2 rounded text-white text-sm font-medium ${column.bgColor === color.value ? 'ring-2 ring-offset-2 ring-' + color.value.slice(2) : ''}`}
                    style={{ backgroundColor: color.color }}
                  >
                    {color.label}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Card Fields Configuration */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-medium">การตั้งค่าการ์ด</Label>
                <p className="text-sm text-gray-500">เลือกข้อมูลที่จะแสดงบนการ์ดในขั้นตอนนี้</p>
              </div>
              <div className="space-y-3">
                {column.cardFields.map((field) => (
                  <div key={field.fieldId} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={field.visible}
                        onCheckedChange={(checked) => onUpdateCardField(field.fieldId, { visible: checked })}
                      />
                      <div>
                        <p className="font-medium text-sm">
                          {field.fieldId === "assignee" && "ผู้รับผิดชอบ"}
                          {field.fieldId === "dueDate" && "วันที่ครบกำหนด"}
                          {field.fieldId === "priority" && "ความสำคัญ"}
                          {field.fieldId === "notes" && "หมายเพิ่มเติม"}
                          {field.fieldId === "progress" && "ความคืดหน้า"}
                          {field.fieldId === "documents" && "เอกสารแนบ"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {field.fieldId === "assignee" && "แสดงชื่อผู้รับผิดชอบ"}
                          {field.fieldId === "dueDate" && "แสดงวันที่ต้องทำ"}
                          {field.fieldId === "priority" && "แสดงระดับความสำคัญ"}
                          {field.fieldId === "notes" && "แสดงหมายเพิ่มเติม"}
                          {field.fieldId === "progress" && "แสดงความคืดหน้า"}
                          {field.fieldId === "documents" && "แสดงเอกสารที่แนบ"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">ลำดับ: {field.order}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Move field up or down in the array
                          const currentOrder = field.order
                          const fields = [...column.cardFields]
                          const currentIndex = fields.findIndex(f => f.fieldId === field.fieldId)
                          
                          if (currentIndex > 0) {
                            // Move up
                            const temp = fields[currentIndex]
                            fields[currentIndex] = fields[currentIndex - 1]
                            fields[currentIndex - 1] = temp
                            fields[currentIndex - 1].order = currentOrder
                            fields[currentIndex].order = currentOrder - 1
                          } else if (currentIndex < fields.length - 1) {
                            // Move down
                            const temp = fields[currentIndex]
                            fields[currentIndex + 1] = temp
                            fields[currentIndex + 1].order = currentOrder
                            fields[currentIndex].order = currentOrder + 1
                          }
                          
                          onUpdate({ cardFields: fields })
                        }}
                      >
                        <GripVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Status Update Configuration */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-medium">การตั้งค่าการอัพเดตสถานะ</Label>
                <p className="text-sm text-gray-500">กำหนดวิธีการอัพเดตสถานะในขั้นตอนนี้</p>
              </div>
              
              {/* Status Update Toggle */}
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={column.allowStatusUpdate}
                    onCheckedChange={(checked) => onUpdate({ allowStatusUpdate: checked })}
                  />
                  <div>
                    <p className="font-medium text-sm">อนุญาตการอัพเดตสถานะ</p>
                    <p className="text-xs text-gray-500">ผู้ใช้สามารถเปลี่ยนสถานะของการ์ดในขั้นตอนนี้ได้</p>
                  </div>
                </div>
              </div>
              
              {/* Required Approval */}
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={column.requiredApproval}
                    onCheckedChange={(checked) => onUpdate({ requiredApproval: checked })}
                  />
                  <div>
                    <p className="font-medium text-sm">ต้องการอนุมัติ</p>
                    <p className="text-xs text-gray-500">การเปลี่ยนสถานะต้องได้รับการอนุมัติก่อน</p>
                  </div>
                </div>
              </div>
              
              {/* Custom Status Label */}
              <div className="space-y-2">
                <Label>ชื่อฉลากสถานะ</Label>
                <Input
                  value={column.customStatusLabel}
                  onChange={(e) => onUpdate({ customStatusLabel: e.target.value })}
                  placeholder="กรอกชื่อฉลากสถานะ"
                />
              </div>
              
              {/* Status Options */}
              <div className="space-y-2">
                <Label>ตัวเลือกสถานะ</Label>
                <div className="space-y-2">
                  {column.statusOptions.map((option, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...column.statusOptions]
                          newOptions[index] = e.target.value
                          onUpdate({ statusOptions: newOptions })
                        }}
                        placeholder={`สถานะ ${index + 1}`}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newOptions = column.statusOptions.filter((_, i) => i !== index)
                          onUpdate({ statusOptions: newOptions })
                        }}
                        className="text-red-500 hover:text-red-700 border-red-200 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newOptions = [...column.statusOptions, ""]
                      onUpdate({ statusOptions: newOptions })
                    }}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    เพิ่มตัวเลือกสถานะ
                  </Button>
                </div>
              </div>
              
              {/* Notification Settings */}
              <div className="space-y-3">
                <Label className="text-base font-medium">การแจ้งเตือน</Label>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={column.notificationSettings.email}
                      onCheckedChange={(checked) => onUpdate({ 
                        notificationSettings: { ...column.notificationSettings, email: checked }
                      })}
                    />
                    <Label className="text-sm">อีเมล</Label>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={column.notificationSettings.line}
                      onCheckedChange={(checked) => onUpdate({ 
                        notificationSettings: { ...column.notificationSettings, line: checked }
                      })}
                    />
                    <Label className="text-sm">LINE</Label>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Switch
                    checked={column.notificationSettings.autoReminder}
                    onCheckedChange={(checked) => onUpdate({ 
                      notificationSettings: { ...column.notificationSettings, autoReminder: checked }
                    })}
                  />
                  <div className="flex-1">
                    <Label className="text-sm">แจ้งเตือนอัตโนมัติ</Label>
                    <p className="text-xs text-gray-500">ทุก {column.notificationSettings.reminderDays} วัน</p>
                  </div>
                  <Input
                    type="number"
                    value={column.notificationSettings.reminderDays}
                    onChange={(e) => onUpdate({ 
                      notificationSettings: { ...column.notificationSettings, reminderDays: parseInt(e.target.value) || 1 }
                    })}
                    className="w-20"
                    min="1"
                    max="30"
                  />
                  <Label className="text-sm">วัน</Label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
