"use client"

import { useState } from "react"
import { Bell, Upload, Check, Square, Mail, Send, Clock, Paperclip, Plus, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"

type Phase = "pre-bidding" | "post-bidding"

interface KanbanTask {
  id: string
  projectName: string
  institution: string
  assignee: {
    name: string
    role: string
    avatar: string
  }
  dueDate: string
  isUrgent: boolean
  priority: "ด่วนมาก" | "สำคัญ" | "ปกติ"
}

interface KanbanColumn {
  id: string
  title: string
  bgColor: string
  responsibleRole: string
  tasks: KanbanTaskWithMeta[]
}

interface KanbanTaskWithMeta extends KanbanTask {
  meta?: {
    type: string
    data: Record<string, unknown>
  }
}

// Pre-bidding columns (6 columns - removed รอผลประมูล)
const preBiddingColumns: KanbanColumn[] = [
  {
    id: "tor-review",
    title: "ตรวจ TOR",
    bgColor: "bg-slate-600",
    responsibleRole: "Technical",
    tasks: [
      {
        id: "EDU-001",
        projectName: "โครงการจัดซื้อคอมพิวเตอร์",
        institution: "มหาวิทยาลัย A",
        assignee: { name: "สมชาย", role: "Technical", avatar: "" },
        dueDate: "14/03/2026",
        isUrgent: true,
        priority: "ด่วนมาก",
        meta: {
          type: "tor-review",
          data: { reviewDate: "15/03/2026" }
        }
      },
    ],
  },
  {
    id: "waiting-announcement",
    title: "ประกาศเชิญชวน",
    bgColor: "bg-yellow-500",
    responsibleRole: "Admin / Sales",
    tasks: [
      {
        id: "EDU-003",
        projectName: "โครงการจัดซื้อซอฟต์แวร์",
        institution: "โรงเรียน C",
        assignee: { name: "สมหญิง", role: "Admin", avatar: "" },
        dueDate: "20/03/2026",
        isUrgent: false,
        priority: "ปกติ",
        meta: {
          type: "waiting-announcement",
          data: {}
        }
      },
    ],
  },
  {
    id: "prepare-docs",
    title: "เตรียมเอกสารประมูล",
    bgColor: "bg-blue-500",
    responsibleRole: "Sales",
    tasks: [
      {
        id: "EDU-004",
        projectName: "โครงการจัดซื้อเซิร์ฟเวอร์",
        institution: "สถาบัน D",
        assignee: { name: "นิภา", role: "Sales", avatar: "" },
        dueDate: "22/03/2026",
        isUrgent: false,
        priority: "ด่วนมาก",
        meta: {
          type: "prepare-docs",
          data: {
            documents: [
              { label: "แคตตาล็อก", checked: true },
              { label: "สเปกสินค้า", checked: true },
              { label: "หนังสือแต่งตั้งตัวแทน", checked: false },
              { label: "ใบเสนอราคา", checked: false },
              { label: "หนังสือรับรองผลงาน", checked: false },
            ],
            salesPermission: {
              attached: true,
              file: "ใบขออนุญาตขาย_EDU004.pdf"
            }
          }
        }
      },
    ],
  },
  {
    id: "sales-approval",
    title: "อนุมัติใบขอขาย",
    bgColor: "bg-purple-500",
    responsibleRole: "Technical / Tech Manager",
    tasks: [
      {
        id: "EDU-005",
        projectName: "โครงการจัดซื้อระบบเสียง",
        institution: "มหาวิทยาลัย E",
        assignee: { name: "ประยุทธ์", role: "Sales", avatar: "" },
        dueDate: "25/03/2026",
        isUrgent: false,
        priority: "สำคัญ",
        meta: {
          type: "e-signature",
          data: { 
            signatures: [
              { role: "Technical", name: "สมชาย", signed: true, date: "20/03/2026" },
              { role: "Technical Manager", name: "วิชัย", signed: false, date: "" },
            ],
            notifyEmails: ["sales@company.com", "manager@company.com"]
          }
        }
      },
    ],
  },
  {
    id: "final-approval",
    title: "อนุมัติขั้นสุดท้าย",
    bgColor: "bg-green-600",
    responsibleRole: "Admin",
    tasks: [
      {
        id: "EDU-006",
        projectName: "โครงการจัดซื้อโปรเจกเตอร์",
        institution: "วิทยาลัย F",
        assignee: { name: "สมหญิง", role: "Admin", avatar: "" },
        dueDate: "28/03/2026",
        isUrgent: false,
        priority: "ปกติ",
        meta: {
          type: "final-approval",
          data: {}
        }
      },
    ],
  },
]

// Post-bidding columns (5 columns - removed รอผลประมูล and ติดตามสัญญาซื้อขาย)
const postBiddingColumns: KanbanColumn[] = [
  {
    id: "prepare-contract",
    title: "เตรียมทำสัญญา",
    bgColor: "bg-blue-500",
    responsibleRole: "Sales (อัปเดต) / Admin (จัดทำเอกสาร)",
    tasks: [
      {
        id: "EDU-101",
        projectName: "โครงการจัดซื้อคอมพิวเตอร์",
        institution: "มหาวิทยาลัย G",
        assignee: { name: "นิภา", role: "Sales", avatar: "" },
        dueDate: "18/03/2026",
        isUrgent: false,
        priority: "ด่วนมาก",
        meta: {
          type: "prepare-contract",
          data: {
            documents: [
              { 
                label: "หนังสือรับรองบริษัท", 
                quantity: 3,
                note: ""
              },
              { 
                label: "หนังสือมอบอำนาจ", 
                quantity: 1,
                date: "20/03/2026"
              },
              { 
                label: "หนังสือค้ำประกันธนาคาร", 
                required: false,
                estimatedDays: "4-5 วัน",
                note: "อาจได้ก่อนระยะเวลาดังกล่าว"
              },
            ],
            adminAssignee: "สมหญิง"
          }
        }
      },
    ],
  },
  {
    id: "confirm-order",
    title: "ยืนยันข้อมูลสั่งของ",
    bgColor: "bg-yellow-500",
    responsibleRole: "Sales / Admin",
    tasks: [
      {
        id: "EDU-102",
        projectName: "โครงการจัดซื้อเครื่องพิมพ์",
        institution: "สถาบัน H",
        assignee: { name: "ประยุทธ์", role: "Sales", avatar: "" },
        dueDate: "20/03/2026",
        isUrgent: false,
        priority: "สำคัญ",
        meta: {
          type: "confirm-order",
          data: {
            deliveryLocation: "กรุงเทพฯ",
            items: [
              { name: "เครื่องพิมพ์ A", quantity: 10 },
              { name: "หมึกพิมพ์", quantity: 20 },
            ],
            readyToInstall: true
          }
        }
      },
    ],
  },
  {
    id: "order-approval",
    title: "อนุมัติสั่งสินค้า",
    bgColor: "bg-purple-500",
    responsibleRole: "Manager",
    tasks: [
      {
        id: "EDU-103",
        projectName: "โครงการจัดซื้อจอภาพ",
        institution: "มหาวิทยาลัย I",
        assignee: { name: "สมศักดิ์", role: "Manager", avatar: "" },
        dueDate: "22/03/2026",
        isUrgent: false,
        priority: "ปกติ",
        meta: {
          type: "order-approval",
          data: {}
        }
      },
    ],
  },
  {
    id: "order-processing",
    title: "ดำเนินการสั่งสินค้า",
    bgColor: "bg-indigo-500",
    responsibleRole: "Purchasing",
    tasks: [
      {
        id: "EDU-104",
        projectName: "โครงการจัดซื้อแท็บเล็ต",
        institution: "วิทยาลัย J",
        assignee: { name: "วิชัย", role: "Purchasing", avatar: "" },
        dueDate: "28/03/2026",
        isUrgent: false,
        priority: "สำคัญ",
        meta: {
          type: "order-processing",
          data: { status: "รอของเข้า", expectedDate: "25/03/2026" }
        }
      },
    ],
  },
  {
    id: "delivery-install",
    title: "ส่งมอบและติดตั้ง",
    bgColor: "bg-green-600",
    responsibleRole: "Support / Technical",
    tasks: [
      {
        id: "EDU-105",
        projectName: "โครงการจัดซื้อกล้องวงจรปิด",
        institution: "โรงเรียน K",
        assignee: { name: "สมชาย", role: "Technical", avatar: "" },
        dueDate: "30/03/2026",
        isUrgent: false,
        priority: "ด่วนมาก",
        meta: {
          type: "delivery",
          data: {}
        }
      },
    ],
  },
]

function getPriorityBadge(priority: KanbanTask["priority"]) {
  const styles = {
    "ด่วนมาก": "bg-pink-100 text-pink-700 hover:bg-pink-100",
    "สำคัญ": "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
    "ปกติ": "bg-purple-100 text-purple-700 hover:bg-purple-100",
  }
  return (
    <Badge variant="secondary" className={styles[priority]}>
      {priority}
    </Badge>
  )
}

// Notification Dialog Component
function NotificationDialog({ 
  open, 
  onOpenChange,
  nextStep 
}: { 
  open: boolean
  onOpenChange: (open: boolean) => void
  nextStep: string
}) {
  const [emails, setEmails] = useState<string[]>([""])
  const [notifyLine, setNotifyLine] = useState(false)
  const [notifyEmail, setNotifyEmail] = useState(true)
  const [deadline, setDeadline] = useState("")
  const [deadlineDays, setDeadlineDays] = useState("")

  const addEmail = () => {
    setEmails([...emails, ""])
  }

  const removeEmail = (index: number) => {
    setEmails(emails.filter((_, i) => i !== index))
  }

  const updateEmail = (index: number, value: string) => {
    const newEmails = [...emails]
    newEmails[index] = value
    setEmails(newEmails)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>แจ้งเตือนผู้ที่เกี่ยวข้อง</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-700">
              ขั้นตอนถัดไป: <span className="font-semibold">{nextStep}</span>
            </p>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">ช่องทางแจ้งเตือน</Label>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={notifyEmail} 
                  onCheckedChange={(checked) => setNotifyEmail(checked as boolean)}
                />
                <Mail className="h-4 w-4 text-gray-500" />
                <span className="text-sm">Email</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={notifyLine} 
                  onCheckedChange={(checked) => setNotifyLine(checked as boolean)}
                />
                <Send className="h-4 w-4 text-green-500" />
                <span className="text-sm">Line</span>
              </div>
            </div>
          </div>

          {notifyEmail && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Email ผู้รับ</Label>
              {emails.map((email, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => updateEmail(index, e.target.value)}
                    className="flex-1"
                  />
                  {emails.length > 1 && (
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => removeEmail(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addEmail}>
                <Plus className="h-4 w-4 mr-1" />
                เพิ่ม Email
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              กำหนดระยะเวลาขั้นตอนถัดไป
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-gray-500">กำหนดวันที่</Label>
                <Input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-xs text-gray-500">หรือจำนวนวัน</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="จำนวน"
                    value={deadlineDays}
                    onChange={(e) => setDeadlineDays(e.target.value)}
                    className="flex-1"
                  />
                  <span className="text-sm text-gray-500">วัน</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ยกเลิก
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Send className="h-4 w-4 mr-2" />
            ส่งแจ้งเตือน
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Update Status Dialog for TOR Review
function TORReviewDialog({ 
  open, 
  onOpenChange,
  task
}: { 
  open: boolean
  onOpenChange: (open: boolean) => void
  task: KanbanTaskWithMeta
}) {
  const [showNotify, setShowNotify] = useState(false)
  const [selectedAction, setSelectedAction] = useState<"pass" | "fail" | null>(null)

  const handleAction = (action: "pass" | "fail") => {
    setSelectedAction(action)
    setShowNotify(true)
    onOpenChange(false)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>อัปเดตสถานะ - ตรวจ TOR</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="font-medium">{task.projectName}</p>
              <p className="text-sm text-gray-500">{task.institution}</p>
            </div>
            <div className="space-y-2">
              <Label>ผลการตรวจ TOR</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline"
                  className="border-green-300 hover:bg-green-50 hover:border-green-500"
                  onClick={() => handleAction("pass")}
                >
                  <Check className="h-4 w-4 mr-2 text-green-600" />
                  ผ่าน
                </Button>
                <Button 
                  variant="outline"
                  className="border-orange-300 hover:bg-orange-50 hover:border-orange-500"
                  onClick={() => handleAction("fail")}
                >
                  <X className="h-4 w-4 mr-2 text-orange-600" />
                  ไม่ผ่าน
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                ผ่าน → ย้ายไป "ประกาศเชิญชวน" | ไม่ผ่าน → ย้ายไป "ตรวจ TOR" (ตรวจใหม่)
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <NotificationDialog 
        open={showNotify} 
        onOpenChange={setShowNotify}
        nextStep={selectedAction === "pass" ? "ประกาศเชิญชวน" : "ตรวจ TOR"}
      />
    </>
  )
}

// Prepare Docs Dialog
function PrepareDocsDialog({ 
  open, 
  onOpenChange,
  task
}: { 
  open: boolean
  onOpenChange: (open: boolean) => void
  task: KanbanTaskWithMeta
}) {
  const [showNotify, setShowNotify] = useState(false)
  const [hasSalesPermission, setHasSalesPermission] = useState(
    (task.meta?.data?.salesPermission as { attached: boolean })?.attached || false
  )
  const [documents, setDocuments] = useState(
    (task.meta?.data?.documents as Array<{ label: string; checked: boolean }>) || []
  )
  const [customDoc, setCustomDoc] = useState("")

  const toggleDocument = (index: number) => {
    const newDocs = [...documents]
    newDocs[index].checked = !newDocs[index].checked
    setDocuments(newDocs)
  }

  const addCustomDoc = () => {
    if (customDoc.trim()) {
      setDocuments([...documents, { label: customDoc, checked: true }])
      setCustomDoc("")
    }
  }

  const handleComplete = () => {
    setShowNotify(true)
    onOpenChange(false)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>เตรียมเอกสารประมูล</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="font-medium">{task.projectName}</p>
              <p className="text-sm text-gray-500">{task.institution}</p>
            </div>

            <div className="space-y-2">
              <Label>เอกสารที่ใช้ในการประมูล</Label>
              <div className="space-y-2 bg-white border rounded-lg p-3">
                {documents.map((doc, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Checkbox 
                      checked={doc.checked}
                      onCheckedChange={() => toggleDocument(index)}
                    />
                    <span className="text-sm">{doc.label}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-2 border-t">
                  <Input
                    placeholder="เพิ่มเอกสารอื่นๆ..."
                    value={customDoc}
                    onChange={(e) => setCustomDoc(e.target.value)}
                    className="flex-1"
                  />
                  <Button variant="outline" size="sm" onClick={addCustomDoc}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-2 bg-purple-50 border border-purple-200 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <Paperclip className="h-4 w-4 text-purple-600" />
                  ใบขออนุญาตขาย
                </Label>
                <Switch 
                  checked={hasSalesPermission}
                  onCheckedChange={setHasSalesPermission}
                />
              </div>
              {hasSalesPermission && (
                <div className="pt-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    แนบไฟล์ใบขออนุญาตขาย
                  </Button>
                  <p className="text-xs text-purple-600 mt-2">
                    * หากแนบใบขออนุญาตขาย จะส่งไปให้ Technical และ Technical Manager เซ็น E-Signature
                  </p>
                </div>
              )}
            </div>

            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={handleComplete}
            >
              <Check className="h-4 w-4 mr-2" />
              {hasSalesPermission ? "เรียบร้อย → ส่งไปอนุมัติใบขอขาย" : "เรียบร้อย → ส่งไปขั้นตอนถัดไป"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <NotificationDialog 
        open={showNotify} 
        onOpenChange={setShowNotify}
        nextStep={hasSalesPermission ? "อนุมัติใบขอขาย" : "อนุมัติขั้นสุดท้าย"}
      />
    </>
  )
}

// E-Signature Dialog
function ESignatureDialog({ 
  open, 
  onOpenChange,
  task
}: { 
  open: boolean
  onOpenChange: (open: boolean) => void
  task: KanbanTaskWithMeta
}) {
  const [additionalEmails, setAdditionalEmails] = useState<string[]>([])
  const signatures = (task.meta?.data?.signatures as Array<{ role: string; name: string; signed: boolean; date: string }>) || []

  const allSigned = signatures.every(s => s.signed)

  const addEmail = () => {
    setAdditionalEmails([...additionalEmails, ""])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>อนุมัติใบขอขาย - E-Signature</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="font-medium">{task.projectName}</p>
            <p className="text-sm text-gray-500">{task.institution}</p>
          </div>

          <div className="space-y-2">
            <Label>สถานะการเซ็น E-Signature</Label>
            <div className="space-y-2">
              {signatures.map((sig, index) => (
                <div key={index} className="flex items-center justify-between bg-white border rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gray-200 text-xs">
                        {sig.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{sig.name}</p>
                      <p className="text-xs text-gray-500">{sig.role}</p>
                    </div>
                  </div>
                  {sig.signed ? (
                    <Badge className="bg-green-100 text-green-700">
                      <Check className="h-3 w-3 mr-1" />
                      เซ็นแล้ว {sig.date}
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                      รอเซ็น
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>

          {allSigned && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
              <Check className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-green-700 font-medium">เซ็นครบถ้วนแล้ว</p>
              <p className="text-xs text-green-600">ระบบจะส่ง Email แจ้งเตือนผู้ที่เกี่ยวข้อง</p>
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-sm">เพิ่ม Email ผู้รับแจ้งเตือน</Label>
            {additionalEmails.map((email, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => {
                    const newEmails = [...additionalEmails]
                    newEmails[index] = e.target.value
                    setAdditionalEmails(newEmails)
                  }}
                />
                <Button variant="ghost" size="icon" onClick={() => setAdditionalEmails(additionalEmails.filter((_, i) => i !== index))}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addEmail}>
              <Plus className="h-4 w-4 mr-1" />
              เพิ่ม Email
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ปิด
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Prepare Contract Dialog
function PrepareContractDialog({ 
  open, 
  onOpenChange,
  task
}: { 
  open: boolean
  onOpenChange: (open: boolean) => void
  task: KanbanTaskWithMeta
}) {
  const [showNotify, setShowNotify] = useState(false)
  const [certQuantity, setCertQuantity] = useState("1")
  const [powerOfAttorneyDate, setPowerOfAttorneyDate] = useState("")
  const [hasBankGuarantee, setHasBankGuarantee] = useState(false)

  const handleComplete = () => {
    setShowNotify(true)
    onOpenChange(false)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>เตรียมทำสัญญา</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="font-medium">{task.projectName}</p>
              <p className="text-sm text-gray-500">{task.institution}</p>
              <p className="text-xs text-blue-600 mt-1">
                Admin ผู้จัดทำเอกสาร: {(task.meta?.data?.adminAssignee as string) || "ยังไม่ระบุ"}
              </p>
            </div>

            <div className="space-y-3">
              <Label>เอกสารสัญญาซื้อขาย</Label>
              
              <div className="bg-white border rounded-lg p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">1. หนังสือรับรองบริษัท</span>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="1"
                      value={certQuantity}
                      onChange={(e) => setCertQuantity(e.target.value)}
                      className="w-20 h-8 text-center"
                    />
                    <span className="text-sm text-gray-500">ชุด</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">2. หนังสือมอบอำนาจ</span>
                  <div className="flex items-center gap-2">
                    <Label className="text-xs text-gray-500">วันที่มอบอำนาจ:</Label>
                    <Input
                      type="date"
                      value={powerOfAttorneyDate}
                      onChange={(e) => setPowerOfAttorneyDate(e.target.value)}
                      className="w-36 h-8"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <div>
                    <span className="text-sm">3. หนังสือค้ำประกันธนาคาร</span>
                    <p className="text-xs text-gray-500">(ถ้ามี - ใช้เวลา 4-5 วัน หรืออาจได้ก่อน)</p>
                  </div>
                  <Switch 
                    checked={hasBankGuarantee}
                    onCheckedChange={setHasBankGuarantee}
                  />
                </div>
              </div>
            </div>

            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={handleComplete}
            >
              <Check className="h-4 w-4 mr-2" />
              เรียบร้อย → ส่งไปขั้นตอนถัดไป
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <NotificationDialog 
        open={showNotify} 
        onOpenChange={setShowNotify}
        nextStep="ยืนยันข้อมูลเตรียมสั่งของ"
      />
    </>
  )
}

function CardMeta({ task }: { task: KanbanTaskWithMeta }) {
  if (!task.meta) return null

  switch (task.meta.type) {
    case "tor-review":
      return (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-2 text-sm">
          <span className="text-blue-700">กำหนดวันตรวจ: </span>
          <span className="font-medium text-blue-900">{task.meta.data.reviewDate as string}</span>
        </div>
      )
    case "tor-revision":
      return (
        <div className="bg-orange-50 border border-orange-200 rounded-md p-2 text-sm">
          <span className="text-orange-700">กำหนดส่งแก้ไข: </span>
          <span className="font-medium text-orange-900">{task.meta.data.submitDate as string}</span>
        </div>
      )
    case "waiting-announcement":
      return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-2 text-sm text-center">
          <span className="text-yellow-800">รอประกาศจากหน่วยงาน</span>
        </div>
      )
    case "prepare-docs":
      const documents = task.meta.data.documents as Array<{ label: string; checked: boolean }>
      const salesPermission = task.meta.data.salesPermission as { attached: boolean; file?: string }
      return (
        <div className="space-y-2">
          <div className="bg-gray-50 border border-gray-200 rounded-md p-2 space-y-1">
            {documents.slice(0, 3).map((doc, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs">
                {doc.checked ? (
                  <Check className="h-3 w-3 text-green-500" />
                ) : (
                  <Square className="h-3 w-3 text-gray-400" />
                )}
                <span className={doc.checked ? "text-gray-500 line-through" : "text-gray-700"}>
                  {doc.label}
                </span>
              </div>
            ))}
            {documents.length > 3 && (
              <p className="text-xs text-gray-400">+{documents.length - 3} เอกสารเพิ่มเติม</p>
            )}
          </div>
          {salesPermission?.attached && (
            <div className="bg-purple-50 border border-purple-200 rounded-md p-2">
              <div className="flex items-center gap-1 text-xs text-purple-700">
                <Paperclip className="h-3 w-3" />
                <span>มีใบขออนุญาตขายแนบ</span>
              </div>
            </div>
          )}
        </div>
      )
    case "e-signature":
      const signatures = task.meta.data.signatures as Array<{ role: string; name: string; signed: boolean }>
      const signedCount = signatures.filter(s => s.signed).length
      return (
        <div className="bg-purple-50 border border-purple-200 rounded-md p-2">
          <div className="text-xs text-purple-700 font-medium mb-1">E-Signature</div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-purple-200 rounded-full h-2">
              <div 
                className="bg-purple-600 rounded-full h-2" 
                style={{ width: `${(signedCount / signatures.length) * 100}%` }}
              />
            </div>
            <span className="text-xs text-purple-700">{signedCount}/{signatures.length}</span>
          </div>
        </div>
      )
    case "final-approval":
      return (
        <div className="bg-green-50 border border-green-200 rounded-md p-2 text-sm text-center">
          <span className="text-green-700">รอ Admin อนุมัติขั้นสุดท้าย</span>
        </div>
      )
    case "prepare-contract":
      const docs = task.meta.data.documents as Array<{ label: string; quantity?: number; date?: string; required?: boolean }>
      return (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-2 text-xs space-y-1">
          <p className="text-blue-700 font-medium">เอกสารสัญญา:</p>
          {docs.map((doc, idx) => (
            <div key={idx} className="text-blue-600">
              • {doc.label} {doc.quantity && `(${doc.quantity} ชุด)`}
            </div>
          ))}
        </div>
      )
    case "confirm-order":
      return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-2 text-sm">
          <div className="text-yellow-700">สถานที่ส่ง:</div>
          <div className="font-medium text-yellow-900">{task.meta.data.deliveryLocation as string}</div>
        </div>
      )
    case "order-approval":
      return (
        <div className="bg-purple-50 border border-purple-200 rounded-md p-2 text-sm text-center">
          <span className="text-purple-700">รอ Manager อนุมัติ</span>
        </div>
      )
    case "order-processing":
      return (
        <div className="bg-indigo-50 border border-indigo-200 rounded-md p-2 text-sm">
          <span className="text-indigo-700">สถานะ: </span>
          <span className="font-medium text-indigo-900">{task.meta.data.status as string}</span>
        </div>
      )
    case "delivery":
      return (
        <div className="space-y-2">
          <Button variant="outline" size="sm" className="w-full text-gray-600">
            <Upload className="h-4 w-4 mr-2" />
            แนบเอกสารส่งมอบ
          </Button>
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
            ปิดจ๊อบ
          </Button>
        </div>
      )
    default:
      return null
  }
}

function KanbanCard({ task, columnId }: { task: KanbanTaskWithMeta; columnId: string }) {
  const isDeliveryCard = task.meta?.type === "delivery"
  const [showUpdateDialog, setShowUpdateDialog] = useState(false)
  const [showNotify, setShowNotify] = useState(false)

  const getDialogComponent = () => {
    switch (columnId) {
      case "tor-review":
        return <TORReviewDialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog} task={task} />
      case "prepare-docs":
        return <PrepareDocsDialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog} task={task} />
      case "sales-approval":
        return <ESignatureDialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog} task={task} />
      case "prepare-contract":
        return <PrepareContractDialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog} task={task} />
      default:
        return (
          <NotificationDialog 
            open={showNotify} 
            onOpenChange={setShowNotify}
            nextStep="ขั้นตอนถัดไป"
          />
        )
    }
  }

  const handleUpdateStatus = () => {
    if (["tor-review", "prepare-docs", "sales-approval", "prepare-contract"].includes(columnId)) {
      setShowUpdateDialog(true)
    } else {
      setShowNotify(true)
    }
  }
  
  return (
    <>
      <Card className="bg-white border border-gray-200 shadow-sm">
        <CardContent className="p-3 space-y-2">
          {/* Project Name & Institution */}
          <div>
            <h4 className="font-semibold text-gray-900 text-sm leading-tight">
              {task.projectName}
            </h4>
            <p className="text-xs text-gray-500">{task.institution}</p>
          </div>

          {/* Assignee */}
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
              <AvatarFallback className="bg-gray-200 text-gray-700 text-xs">
                {task.assignee.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <span className="text-xs text-gray-600 truncate block">{task.assignee.name}</span>
            </div>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0.5">
              {task.assignee.role}
            </Badge>
          </div>

          {/* Due Date & Priority */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {task.isUrgent && (
                <Bell className="h-3 w-3 text-red-500 fill-red-500" />
              )}
              <span className={`text-xs ${task.isUrgent ? "text-red-600 font-medium" : "text-gray-500"}`}>
                {task.dueDate}
              </span>
            </div>
            {getPriorityBadge(task.priority)}
          </div>

          {/* Card Meta Content */}
          <CardMeta task={task} />

          {/* Action Buttons */}
          {!isDeliveryCard && (
            <div className="flex flex-col gap-1.5 pt-1">
              <Button 
                size="sm"
                className="w-full bg-green-500 hover:bg-green-600 text-white h-8 text-xs"
                onClick={handleUpdateStatus}
              >
                อัปเดตสถานะ
              </Button>
              <Button 
                size="sm"
                className="w-full bg-pink-600 hover:bg-pink-700 text-white h-8 text-xs"
              >
                เพิ่มบันทึกย่อ
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      {getDialogComponent()}
      <NotificationDialog 
        open={showNotify} 
        onOpenChange={setShowNotify}
        nextStep="ขั้นตอนถัดไป"
      />
    </>
  )
}

export function KanbanBoard() {
  const [activePhase, setActivePhase] = useState<Phase>("pre-bidding")

  const columns = activePhase === "pre-bidding" ? preBiddingColumns : postBiddingColumns

  return (
    <div className="space-y-4">
      {/* Phase Tab Switcher */}
      <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200 w-fit">
        <button
          onClick={() => setActivePhase("pre-bidding")}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            activePhase === "pre-bidding"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          ก่อนประมูล (Pre-Bidding)
        </button>
        <button
          onClick={() => setActivePhase("post-bidding")}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            activePhase === "post-bidding"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          หลังประมูล (Post-Bidding)
        </button>
      </div>

      {/* Kanban Columns - Full Width */}
      <div className="overflow-x-auto pb-4">
        <div 
          className="grid gap-2" 
          style={{ 
            gridTemplateColumns: `repeat(${columns.length}, minmax(200px, 1fr))`,
          }}
        >
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col min-w-0">
              {/* Column Header */}
              <div className={`${column.bgColor} text-white px-2 py-2 rounded-t-lg`}>
                <p className="font-semibold text-xs text-center leading-tight">{column.title}</p>
                <p className="text-[10px] text-center opacity-80 mt-0.5">{column.responsibleRole}</p>
              </div>

              {/* Column Content */}
              <div className="bg-gray-100 rounded-b-lg p-2 flex-1 min-h-[450px]">
                <div className="flex flex-col gap-2">
                  {column.tasks.map((task) => (
                    <KanbanCard key={task.id} task={task} columnId={column.id} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
