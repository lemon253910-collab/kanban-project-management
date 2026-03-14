"use client"

import { useState } from "react"
import { 
  Plus, 
  Trash2, 
  Calendar,
  User,
  Building,
  FileText,
  Save,
  X,
  GripVertical,
  Edit2,
  Upload,
  ChevronDown,
  ChevronUp,
  Users,
  Clock,
  Settings,
  Eye,
  EyeOff,
  FolderOpen,
  Copy,
  Check,
  LayoutGrid,
  Paperclip,
  AlertTriangle
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Navbar } from "@/components/navbar"

// Card field types that can be shown on Kanban cards
const cardFieldOptions = [
  { id: "assignee", name: "ผู้รับผิดชอบ", icon: User },
  { id: "dueDate", name: "กำหนดแล้วเสร็จ", icon: Calendar },
  { id: "priority", name: "ความสำคัญ", icon: Clock },
  { id: "documents", name: "รายการเอกสาร", icon: FileText },
  { id: "approvalStatus", name: "สถานะการอนุมัติ", icon: Check },
  { id: "notes", name: "บันทึกย่อ", icon: Edit2 },
  { id: "attachments", name: "ไฟล์แนบ", icon: Upload },
  { id: "progress", name: "ความคืบหน้า", icon: LayoutGrid },
]

interface StageDocument {
  id: string
  name: string
  quantity: number
  required: boolean
}

interface ApprovalStep {
  id: string
  role: string
  assigneeId: string
}

interface CardFieldConfig {
  fieldId: string
  visible: boolean
  order: number
}

interface Stage {
  id: string
  name: string
  phase: "pre-bidding" | "post-bidding"
  color: string
  defaultResponsible: string
  daysToComplete: number
  enabled: boolean
  assigneeId: string
  documents: StageDocument[]
  approvalLoop: ApprovalStep[]
  attachedFiles: string[]
  isExpanded: boolean
  cardFields: CardFieldConfig[]
  statusOptions: string[]
  customStatusLabel: string
}

// Existing project templates
const projectTemplates = [
  {
    id: "template-1",
    name: "โครงการจัดซื้อคอมพิวเตอร์",
    institution: "มหาวิทยาลัยเกษตรศาสตร์",
    createdAt: "2024-01-15",
    stageCount: 11,
  },
  {
    id: "template-2",
    name: "โครงการจัดซื้ออุปกรณ์วิทยาศาสตร์",
    institution: "โรงเรียนสาธิต",
    createdAt: "2024-02-20",
    stageCount: 9,
  },
  {
    id: "template-3",
    name: "โครงการติดตั้งระบบเครือข่าย",
    institution: "กรมการปกครอง",
    createdAt: "2024-03-10",
    stageCount: 12,
  },
]

// Default stages from Kanban board
const defaultStages: Stage[] = [
  // Pre-bidding stages
  {
    id: "tor-review",
    name: "รอตรวจ TOR",
    phase: "pre-bidding",
    color: "bg-slate-600",
    defaultResponsible: "Technical",
    daysToComplete: 3,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "dueDate", visible: true, order: 2 },
      { fieldId: "priority", visible: true, order: 3 },
    ],
    statusOptions: ["ผ่าน", "ไม่ผ่าน"],
    customStatusLabel: "ผลการตรวจ TOR",
  },
  {
    id: "tor-revision",
    name: "รอแก้ไข TOR",
    phase: "pre-bidding",
    color: "bg-orange-500",
    defaultResponsible: "Technical",
    daysToComplete: 5,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "dueDate", visible: true, order: 2 },
      { fieldId: "notes", visible: true, order: 3 },
    ],
    statusOptions: ["แก้ไขเสร็จสิ้น"],
    customStatusLabel: "สถานะการแก้ไข",
  },
  {
    id: "waiting-announcement",
    name: "รอประกาศเชิญชวน",
    phase: "pre-bidding",
    color: "bg-yellow-500",
    defaultResponsible: "Admin / Sales",
    daysToComplete: 7,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "dueDate", visible: true, order: 2 },
    ],
    statusOptions: ["เรียบร้อย"],
    customStatusLabel: "สถานะประกาศ",
  },
  {
    id: "prepare-docs",
    name: "เตรียมเอกสารประมูล",
    phase: "pre-bidding",
    color: "bg-blue-500",
    defaultResponsible: "Sales",
    daysToComplete: 5,
    enabled: true,
    assigneeId: "",
    documents: [
      { id: "1", name: "แคตตาล็อก", quantity: 1, required: true },
      { id: "2", name: "สเปกสินค้า", quantity: 1, required: true },
      { id: "3", name: "หนังสือแต่งตั้งตัวแทน", quantity: 1, required: false },
      { id: "4", name: "ใบเสนอราคา", quantity: 1, required: true },
      { id: "5", name: "ใบขออนุญาตขาย", quantity: 1, required: false },
    ],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "documents", visible: true, order: 2 },
      { fieldId: "dueDate", visible: true, order: 3 },
    ],
    statusOptions: ["เรียบร้อย"],
    customStatusLabel: "สถานะเอกสาร",
  },
  {
    id: "sales-approval",
    name: "รออนุมัติใบขอขาย",
    phase: "pre-bidding",
    color: "bg-purple-500",
    defaultResponsible: "Technical / Tech Manager",
    daysToComplete: 2,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [
      { id: "1", role: "Technical", assigneeId: "" },
      { id: "2", role: "Technical Manager", assigneeId: "" },
    ],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "approvalStatus", visible: true, order: 1 },
      { fieldId: "assignee", visible: true, order: 2 },
    ],
    statusOptions: ["อนุมัติแล้ว"],
    customStatusLabel: "สถานะการอนุมัติ",
  },
  {
    id: "final-approval",
    name: "รออนุมัติขั้นสุดท้าย",
    phase: "pre-bidding",
    color: "bg-green-600",
    defaultResponsible: "Admin",
    daysToComplete: 1,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "dueDate", visible: true, order: 2 },
    ],
    statusOptions: ["อนุมัติ"],
    customStatusLabel: "สถานะอนุมัติ",
  },
  // Post-bidding stages
  {
    id: "prepare-contract",
    name: "เตรียมทำสัญญา",
    phase: "post-bidding",
    color: "bg-blue-500",
    defaultResponsible: "Sales / Admin",
    daysToComplete: 5,
    enabled: true,
    assigneeId: "",
    documents: [
      { id: "1", name: "หนังสือรับรองบริษัท", quantity: 3, required: true },
      { id: "2", name: "หนังสือมอบอำนาจ", quantity: 1, required: true },
      { id: "3", name: "หนังสือค้ำประกันธนาคาร", quantity: 1, required: false },
    ],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "documents", visible: true, order: 2 },
      { fieldId: "dueDate", visible: true, order: 3 },
    ],
    statusOptions: ["เรียบร้อย"],
    customStatusLabel: "สถานะสัญญา",
  },
  {
    id: "confirm-order",
    name: "ยืนยันข้อมูลเตรียมสั่งของ",
    phase: "post-bidding",
    color: "bg-yellow-500",
    defaultResponsible: "Sales / Admin",
    daysToComplete: 2,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "dueDate", visible: true, order: 2 },
    ],
    statusOptions: ["ยืนยันแล้ว"],
    customStatusLabel: "สถานะยืนยัน",
  },
  {
    id: "order-approval",
    name: "รออนุมัติสั่งสินค้า",
    phase: "post-bidding",
    color: "bg-purple-500",
    defaultResponsible: "Manager",
    daysToComplete: 2,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [
      { id: "1", role: "Manager", assigneeId: "" },
    ],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "approvalStatus", visible: true, order: 1 },
      { fieldId: "assignee", visible: true, order: 2 },
    ],
    statusOptions: ["อนุมัติแล้ว"],
    customStatusLabel: "สถานะอนุมัติ",
  },
  {
    id: "order-processing",
    name: "ดำเนินการสั่งสินค้า",
    phase: "post-bidding",
    color: "bg-indigo-500",
    defaultResponsible: "Purchasing",
    daysToComplete: 7,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "progress", visible: true, order: 2 },
      { fieldId: "dueDate", visible: true, order: 3 },
    ],
    statusOptions: ["สั่งแล้ว", "รอของ", "ของมาแล้ว"],
    customStatusLabel: "สถานะการสั่ง",
  },
  {
    id: "delivery-install",
    name: "ส่งมอบและติดตั้ง",
    phase: "post-bidding",
    color: "bg-green-600",
    defaultResponsible: "Support / Technical",
    daysToComplete: 5,
    enabled: true,
    assigneeId: "",
    documents: [],
    approvalLoop: [],
    attachedFiles: [],
    isExpanded: false,
    cardFields: [
      { fieldId: "assignee", visible: true, order: 1 },
      { fieldId: "dueDate", visible: true, order: 2 },
      { fieldId: "notes", visible: true, order: 3 },
    ],
    statusOptions: ["ส่งมอบแล้ว", "ติดตั้งแล้ว", "ปิดจ๊อบ"],
    customStatusLabel: "สถานะการส่งมอบ",
  },
]

interface AttachedFile {
  name: string
  size: number
  type: string
}

interface User {
  id: string
  name: string
  role: string
}

interface StageDocument {
  id: string
  name: string
  quantity: number
  required: boolean
}

interface ApprovalStep {
   id: string
  role: string
  assigneeId: string
}

interface CardFieldConfig {
  fieldId: string
  visible: boolean
  order: number
}

interface KanbanColumn {
  id: string
  title: string
  bgColor: string
  responsibleRole: string
  enabled: boolean
  order: number
  phase: "pre-bidding" | "post-bidding"
  daysToComplete: number
  assigneeId: string
  documents: StageDocument[]
  approvalLoop: ApprovalStep[]
  attachedFiles: AttachedFile[]
  isExpanded: boolean
  cardFields: CardFieldConfig[]
  statusOptions: string[]
  customStatusLabel: string
}

interface Project {
  id: string
  name: string
  institution: string
  description: string
  assignees: string[]
  startingStep: string
  attachedFiles: AttachedFile[]
  createdAt: string
  status: string
}

export default function CreateProjectPage() {
  const [activeTab, setActiveTab] = useState<"create" | "projects">("create")
  const [projectName, setProjectName] = useState("")
  const [institution, setInstitution] = useState("")
  const [description, setDescription] = useState("")
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([])
  const [startingStep, setStartingStep] = useState<string>("tor-review")
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([])
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  
  // Confirmation dialog states
  const [showCreateConfirm, setShowCreateConfirm] = useState(false)
  const [showEditConfirm, setShowEditConfirm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null)
  
  // Sample users for assignee selection
  const availableUsers = [
    { id: "1", name: "สมชาย", role: "Technical" },
    { id: "2", name: "สมหญิง", role: "Admin" },
    { id: "3", name: "วิชัย", role: "Technical Manager" },
    { id: "4", name: "นิภา", role: "Sales" },
    { id: "5", name: "ประยุทธ์", role: "Admin" },
    { id: "6", name: "สมศักดิ์", role: "Support" },
    { id: "7", name: "มานี", role: "Manager" },
    { id: "8", name: "ปิติ", role: "Purchasing" },
  ]
  
  // Available starting steps from kanban board
  const availableSteps = [
    { id: "tor-review", name: "ตรวจ TOR", phase: "pre-bidding" },
    { id: "waiting-announcement", name: "ประกาศเชิญชวน", phase: "pre-bidding" },
    { id: "prepare-docs", name: "เตรียมเอกสารประมูล", phase: "pre-bidding" },
    { id: "sales-approval", name: "อนุมัติใบขอขาย", phase: "pre-bidding" },
    { id: "final-approval", name: "อนุมัติขั้นสุดท้าย", phase: "pre-bidding" },
    { id: "prepare-contract", name: "เตรียมทำสัญญา", phase: "post-bidding" },
    { id: "confirm-order", name: "ยืนยันข้อมูลสั่งของ", phase: "post-bidding" },
    { id: "order-approval", name: "อนุมัติสั่งสินค้า", phase: "post-bidding" },
    { id: "order-processing", name: "ดำเนินการสั่งสินค้า", phase: "post-bidding" },
    { id: "delivery-install", name: "ส่งมอบและติดตั้ง", phase: "post-bidding" },
  ]
  
  // Sample existing projects
  const [existingProjects, setExistingProjects] = useState([
    {
      id: "proj-001",
      name: "โครงการจัดซื้อคอมพิวเตอร์",
      institution: "มหาวิทยาลัยเกษตรศาสตร์",
      description: "จัดซื้อคอมพิวเตอร์สำหรับห้องสมุดภาควิชาการ",
      assignees: ["1", "3"], // Multiple assignees
      startingStep: "tor-review",
      attachedFiles: [
        { name: "TOR_เบื้องคอม.pdf", size: 2048000, type: "application/pdf" },
        { name: "สเปคสินค้า.xlsx", size: 1024000, type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }
      ],
      createdAt: "2024-01-15",
      status: "กำลังดำเนินการ"
    },
    {
      id: "proj-002", 
      name: "โครงการติดตั้งระบบเครือข่าย",
      institution: "โรงเรียนสาธิตวิทยาลัย",
      description: "ติดตั้งระบบเครือข่ายใหม่ทั้วอำเภอ",
      assignees: ["4", "7"], // Multiple assignees
      startingStep: "prepare-docs",
      attachedFiles: [
        { name: "แผนผังโครงสร้าง.dwg", size: 5120000, type: "application/octet-stream" }
      ],
      createdAt: "2024-01-20",
      status: "รอดำเนินการ"
    },
    {
      id: "proj-003",
      name: "โครงการพัฒนาซอฟต์แวร์",
      institution: "กรมการปกครอง",
      description: "พัฒนาซอฟต์แวร์ระบบงานภายใน",
      assignees: ["2"], // Single assignee
      startingStep: "sales-approval",
      attachedFiles: [
        { name: "ใบเสนอราคา.pdf", size: 1536000, type: "application/pdf" },
        { name: "เอกสารทางเทคนิค.pdf", size: 3072000, type: "application/pdf" }
      ],
      createdAt: "2024-02-01",
      status: "เสร็จสิ้นแล้ว"
    },
    {
      id: "proj-004",
      name: "โครงการปรับปรุงอาคาร",
      institution: "สถาบันการศึกษา",
      description: "ปรับปรุงอาคารสถาบัน ชั้น 3-5",
      assignees: ["5", "6", "8"], // Multiple assignees
      startingStep: "prepare-contract",
      attachedFiles: [],
      createdAt: "2024-02-10",
      status: "กำลังวางแผน"
    },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowCreateConfirm(true)
  }
  
  const confirmCreateProject = () => {
    if (editingProjectId) {
      // Update existing project
      setExistingProjects(projects => 
        projects.map(p => 
          p.id === editingProjectId 
            ? { ...p, name: projectName, institution, description, assignees: selectedAssignees, startingStep, attachedFiles }
            : p
        )
      )
      setEditingProjectId(null)
    } else {
      // Create new project
      const newProject = {
        id: `proj-${Date.now()}`,
        name: projectName,
        institution,
        description,
        assignees: selectedAssignees,
        startingStep,
        attachedFiles,
        createdAt: new Date().toISOString().split('T')[0],
        status: "เพิ่งสร้าง"
      }
      setExistingProjects([...existingProjects, newProject])
    }
    
    // Clear form
    setProjectName("")
    setInstitution("")
    setDescription("")
    setSelectedAssignees([])
    setStartingStep("tor-review")
    setAttachedFiles([])
    setShowCreateConfirm(false)
    
    console.log(editingProjectId ? "Project updated" : "Project created", {
      projectName,
      institution,
      description,
      selectedAssignees,
      startingStep,
      attachedFiles,
    })
  }
  
  const handleEditProject = (project: any) => {
    setProjectName(project.name)
    setInstitution(project.institution)
    setDescription(project.description)
    setSelectedAssignees(project.assignees || [])
    setStartingStep(project.startingStep || "tor-review")
    setAttachedFiles(project.attachedFiles || [])
    setEditingProjectId(project.id)
    setActiveTab("create")
  }
  
  const confirmEditProject = () => {
    setShowEditConfirm(true)
  }
  
  const handleDeleteProject = (projectId: string) => {
    setProjectToDelete(projectId)
    setShowDeleteConfirm(true)
  }
  
  const confirmDeleteProject = () => {
    if (projectToDelete) {
      setExistingProjects(projects => projects.filter(p => p.id !== projectToDelete))
      setShowDeleteConfirm(false)
      setProjectToDelete(null)
    }
  }
  
  const handleCancelEdit = () => {
    setEditingProjectId(null)
    setProjectName("")
    setInstitution("")
    setDescription("")
    setSelectedAssignees([])
    setStartingStep("tor-review")
    setAttachedFiles([])
  }
  
  const handleAssigneeToggle = (userId: string) => {
    setSelectedAssignees(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newFiles = Array.from(files)
      setAttachedFiles(prev => [...prev, ...newFiles.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type
      }))])
    }
  }
  
  const handleRemoveFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }
  
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }
  
  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase()
    switch (extension) {
      case 'pdf': return '📄'
      case 'doc':
      case 'docx': return '📝'
      case 'xls':
      case 'xlsx': return '📊'
      case 'ppt':
      case 'pptx': return '📈'
      case 'dwg':
      case 'dxf': return '📐'
      default: return '📎'
    }
  }
  
  const getAssigneeNames = (assigneeIds: string[]) => {
    return assigneeIds.map(id => {
      const user = availableUsers.find(u => u.id === id)
      return user ? user.name : "ไม่ระบุ"
    }).join(", ")
  }
  
  const getStepName = (stepId: string) => {
    const step = availableSteps.find(s => s.id === stepId)
    return step ? step.name : "ไม่ระบุ"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">จัดการโปรเจค</h1>
            <p className="text-sm text-gray-500">
              สร้างโปรเจคใหม่หรือแก้ไขโปรเจคที่มีอยู่
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "create" | "projects")} className="mb-6">
          <TabsList className="bg-white border">
            <TabsTrigger value="create" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              {editingProjectId ? "แก้ไขโปรเจค" : "สร้างโปรเจคใหม่"}
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              <FolderOpen className="h-4 w-4 mr-2" />
              โปรเจคที่มีอยู่ ({existingProjects.length})
            </TabsTrigger>
          </TabsList>

          {/* Create/Edit Project Tab */}
          <TabsContent value="create" className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="max-w-2xl mx-auto">
                {/* Form Section - Full Width */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <FileText className="h-5 w-5 text-blue-600" />
                      {editingProjectId ? "แก้ไขโปรเจค" : "สร้างโปรเจคใหม่"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="projectName">ชื่อโครงการ *</Label>
                      <Input
                        id="projectName"
                        placeholder="เช่น โครงการจัดซื้อคอมพิวเตอร์"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="institution" className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-gray-500" />
                        ชื่อสถาบัน/หน่วยงาน *
                      </Label>
                      <Input
                        id="institution"
                        placeholder="เช่น มหาวิทยาลัยเกษตรศาสตร์"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>ผู้รับผิดชอบ *</Label>
                      <div className="space-y-2">
                        <div className="text-sm text-gray-600 mb-2">
                          เลือกผู้รับผิดชอบ ({selectedAssignees.length} คน)
                        </div>
                        <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border rounded-lg p-2">
                          {availableUsers.map((user) => (
                            <div
                              key={user.id}
                              className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                              onClick={() => handleAssigneeToggle(user.id)}
                            >
                              <Checkbox
                                checked={selectedAssignees.includes(user.id)}
                                onChange={() => {}} // Controlled by parent click
                              />
                              <div className="flex-1">
                                <div className="text-sm font-medium">{user.name}</div>
                                <div className="text-xs text-gray-500">{user.role}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                        {selectedAssignees.length > 0 && (
                          <div className="text-sm text-blue-600">
                            ผู้รับผิดชอบ: {getAssigneeNames(selectedAssignees)}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">รายละเอียดเพิ่มเติม</Label>
                      <Textarea
                        id="description"
                        placeholder="รายละเอียดโครงการ..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>ขั้นตอนที่เริ่ม *</Label>
                      <Select value={startingStep} onValueChange={setStartingStep}>
                        <SelectTrigger>
                          <SelectValue placeholder="เลือกขั้นตอนที่เริ่ม" />
                        </SelectTrigger>
                        <SelectContent>
                          <div className="p-2">
                            <div className="text-sm font-medium text-gray-700 mb-2">ก่อนประมูล</div>
                            {availableSteps.filter(step => step.phase === "pre-bidding").map((step) => (
                              <SelectItem key={step.id} value={step.id}>
                                {step.name}
                              </SelectItem>
                            ))}
                          </div>
                          <div className="p-2">
                            <div className="text-sm font-medium text-gray-700 mb-2">หลังประมูล</div>
                            {availableSteps.filter(step => step.phase === "post-bidding").map((step) => (
                              <SelectItem key={step.id} value={step.id}>
                                {step.name}
                              </SelectItem>
                            ))}
                          </div>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-gray-500">
                        สำหรับโปรเจคที่นำเข้ามาจากภายนอก ให้เลือกขั้นตอนที่เริ่มตามสถานะปัจจุบัน
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>เอกสารที่แนบ (สำหรับขั้นตอนที่เริ่ม)</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                        <input
                          type="file"
                          multiple
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-upload"
                        />
                        <label
                          htmlFor="file-upload"
                          className="cursor-pointer flex flex-col items-center justify-center text-center"
                        >
                          <Upload className="h-8 w-8 text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">
                            คลิกเพื่ออัพโหลดไฟล์ หรือลากไฟล์มาวางนี้
                          </p>
                          <p className="text-xs text-gray-500">
                            รองรับไฟล์ PDF, DOC, XLS, DWG และอื่นๆ
                          </p>
                        </label>
                      </div>
                      
                      {attachedFiles.length > 0 && (
                        <div className="space-y-2 mt-4">
                          <p className="text-sm font-medium text-gray-700">ไฟล์ที่แนบ ({attachedFiles.length} ไฟล์):</p>
                          <div className="space-y-2 max-h-32 overflow-y-auto">
                            {attachedFiles.map((file, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded border">
                                <div className="flex items-center gap-2">
                                  <span className="text-lg">{getFileIcon(file.name)}</span>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">
                                      {file.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      {formatFileSize(file.size)}
                                    </p>
                                  </div>
                                </div>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveFile(index)}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <Button 
                        type="submit" 
                        className="flex-1 bg-blue-600 hover:bg-blue-700" 
                        disabled={!projectName || !institution}
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {editingProjectId ? "บันทึกการแก้ไข" : "สร้างโปรเจค"}
                      </Button>
                      {editingProjectId && (
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={handleCancelEdit}
                        >
                          <X className="h-4 w-4 mr-2" />
                          ยกเลิกการแก้ไข
                        </Button>
                      )}
                      <Button 
                        type="button"
                        variant="outline"
                        onClick={() => setActiveTab("projects")}
                      >
                        <FolderOpen className="h-4 w-4 mr-2" />
                        ดูโปรเจคทั้งหมด
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </form>
          </TabsContent>

          {/* Projects List Tab */}
          <TabsContent value="projects" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FolderOpen className="h-5 w-5 text-blue-600" />
                  รายการโปรเจคที่มีอยู่
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {existingProjects.map((project) => (
                    <div
                      key={project.id}
                      className="border rounded-lg p-4 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-medium text-gray-900">{project.name}</h3>
                            <Badge 
                              variant={project.status === "เสร็จสิ้นแล้ว" ? "default" : "secondary"}
                              className={project.status === "เสร็จสิ้นแล้ว" ? "bg-green-100 text-green-700" : ""}
                            >
                              {project.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{project.description}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Building className="h-3 w-3" />
                              {project.institution}
                            </span>
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {getAssigneeNames(project.assignees)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {project.createdAt}
                            </span>
                            <span className="flex items-center gap-1">
                              <LayoutGrid className="h-3 w-3" />
                              เริ่ม: {getStepName(project.startingStep)}
                            </span>
                            {project.attachedFiles && project.attachedFiles.length > 0 && (
                              <span className="flex items-center gap-1">
                                <Paperclip className="h-3 w-3" />
                                {project.attachedFiles.length} ไฟล์
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditProject(project)}
                          >
                            <Edit2 className="h-3 w-3 mr-1" />
                            แก้ไข
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteProject(project.id)}
                            className="text-red-500 hover:text-red-700 border-red-200 hover:bg-red-50"
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            ลบ
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {existingProjects.length === 0 && (
                    <div className="text-center py-8">
                      <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">ยังไม่มีโปรเจค</h3>
                      <p className="text-sm text-gray-500 mb-4">
                        สร้างโปรเจคแรกเพื่อเริ่มใช้งานจัดการ
                      </p>
                      <Button 
                        onClick={() => setActiveTab("create")}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        สร้างโปรเจคแรก
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Confirmation Dialogs */}
        <Dialog open={showCreateConfirm} onOpenChange={setShowCreateConfirm}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingProjectId ? "ยืนยันการแก้ไขโปรเจค" : "ยืนยันการสร้างโปรเจค"}
              </DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-gray-600">
                {editingProjectId 
                  ? "คุณต้องการแก้ไขข้อมูลโปรเจคนี้จะถู่ลบข้อมูลเดิมอนี้"
                  : "คุณต้องการสร้างโปรเจคใหม่จะริงการเปลี่ยนข้อมูลที่กรอกไว้"
                }
              </p>
              {editingProjectId && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700">ข้อมูลโปรเจค:</p>
                  <p className="text-sm text-gray-600 mt-1">ชื่อ: {existingProjects.find(p => p.id === editingProjectId)?.name}</p>
                  <p className="text-sm text-gray-600">สถาบน: {existingProjects.find(p => p.id === editingProjectId)?.institution}</p>
                </div>
              )}
              {!editingProjectId && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-700">ข้อมูลโปรเจคใหม่:</p>
                  <p className="text-sm text-gray-600 mt-1">ชื่อ: {projectName}</p>
                  <p className="text-sm text-gray-600">สถาบน: {institution}</p>
                  <p className="text-sm text-gray-600">ผู้รับผิดชอบ: {getAssigneeNames(selectedAssignees)}</p>
                  <p className="text-sm text-gray-600">ขั้นตอนที่เริ่ม: {getStepName(startingStep)}</p>
                  <p className="text-sm text-gray-600">ไฟล์แนบ: {attachedFiles.length} ไฟล์</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreateConfirm(false)}>
                ยกเลิก
              </Button>
              <Button onClick={confirmCreateProject} className="bg-blue-600 hover:bg-blue-700">
                {editingProjectId ? "ยืนยันการแก้ไข" : "สร้างโปรเจค"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={showEditConfirm} onOpenChange={setShowEditConfirm}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>ยืนยันการแก้ไขโปรเจค</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-gray-600">
                คุณต้องการแก้ไขข้อมูลโปรเจค "{existingProjects.find(p => p.id === editingProjectId)?.name}" จะถู่ลบข้อมูลเดิมอนี้
              </p>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700">ข้อมูลปัจจุบัน:</p>
                <p className="text-sm text-gray-600 mt-1">ชื่อ: {existingProjects.find(p => p.id === editingProjectId)?.name}</p>
                <p className="text-sm text-gray-600">สถาบน: {existingProjects.find(p => p.id === editingProjectId)?.institution}</p>
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm font-medium text-blue-700">ข้อมูลที่จะแก้ไข:</p>
                <p className="text-sm text-gray-600 mt-1">ชื่อ: {projectName}</p>
                <p className="text-sm text-gray-600">สถาบน: {institution}</p>
                <p className="text-sm text-gray-600">ผู้รับผิดชอบ: {getAssigneeNames(selectedAssignees)}</p>
                <p className="text-sm text-gray-600">ขั้นตอนที่เริ่ม: {getStepName(startingStep)}</p>
                <p className="text-sm text-gray-600">ไฟล์แนบ: {attachedFiles.length} ไฟล์</p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowEditConfirm(false)}>
                ยกเลิกการแก้ไข
              </Button>
              <Button 
                onClick={() => {
                  // Perform the actual edit
                  if (editingProjectId) {
                    const updatedProject = {
                      id: editingProjectId,
                      name: projectName,
                      institution,
                      description,
                      assignees: selectedAssignees,
                      startingStep,
                      attachedFiles,
                      createdAt: existingProjects.find(p => p.id === editingProjectId)?.createdAt || new Date().toISOString().split('T')[0],
                      status: existingProjects.find(p => p.id === editingProjectId)?.status || "กำลังดำเนินการ"
                    }
                    
                    setExistingProjects(projects => 
                      projects.map(p => p.id === editingProjectId ? updatedProject : p)
                    )
                    
                    // Reset form and state
                    setEditingProjectId(null)
                    setProjectName("")
                    setInstitution("")
                    setDescription("")
                    setSelectedAssignees([])
                    setStartingStep("tor-review")
                    setAttachedFiles([])
                    setShowEditConfirm(false)
                    setActiveTab("projects") // Navigate back to projects list
                    
                    console.log('Project updated successfully:', updatedProject)
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700"
              >
                แก้ไขโปรเจค
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                ยืนยันการลบโปรเจค
              </DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-gray-600">
                คุณต้องการลบโปรเจค "{existingProjects.find(p => p.id === projectToDelete)?.name}" จะถู่ลบข้อมูลทั้งหมดถาว่านอย่าง
              </p>
              <p className="text-sm text-red-600 mt-2">
                ⚠️ การกระทำนี้นไม่สามารถกู้นคืนคืน
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                ยกเลิก
              </Button>
              <Button 
                onClick={confirmDeleteProject}
                className="bg-red-600 hover:bg-red-700"
              >
                ลบโปรเจค
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
