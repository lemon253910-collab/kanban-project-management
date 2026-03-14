"use client"

import Link from "next/link"
import { Home, ClipboardList, PlusCircle, Calendar, BarChart3, Settings } from "lucide-react"

const navLinks = [
  { href: "/", label: "หน้าแรก", icon: Home },
  { href: "/tasks", label: "งานที่ต้องทำ", icon: ClipboardList },
  { href: "/create", label: "สร้างโปรเจค/แก้ไข", icon: PlusCircle },
  { href: "/calendar", label: "ปฏิทิน", icon: Calendar },
  { href: "/stats", label: "สถิติ", icon: BarChart3 },
  { href: "/settings", label: "การตั้งค่า", icon: Settings },
]

export function Navbar() {
  return (
    <nav className="bg-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left side navigation */}
          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-700 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              )
            })}
          </div>

        </div>
      </div>
    </nav>
  )
}
