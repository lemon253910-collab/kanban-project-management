# Kanban Project Management System

ระบบจัดการโปรเจคแบบ Kanban ที่พัฒนาด้วย Next.js, TypeScript, และ Supabase

## 🚀 Features

- **📊 Kanban Board** - จัดการงานแบบ visual drag-and-drop
- **👥 User Management** - จัดการผู้ใช้และสิทธิ์การใช้งาน
- **📝 Project Management** - สร้างและจัดการโปรเจค
- **⚙️ Customizable Settings** - ตั้งค่าขั้นตอนและสถานะการทำงาน
- **🔔 Real-time Updates** - อัพเดตข้อมูลแบบ real-time
- **📱 Responsive Design** - รองรับทุกขนาดหน้าจอ

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **UI Components**: Shadcn/ui, Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Real-time**: Supabase Realtime
- **Authentication**: Supabase Auth

## 📋 ข้อกำหนดระบบ

- Node.js 18+ 
- npm หรือ pnpm
- Git

## 🚀 การติดตั้ง

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/kanban-project-management.git
cd kanban-project-management
```

### 2. ติดตั้ง Dependencies
```bash
npm install
# หรือ
pnpm install
```

### 3. ตั้งค่า Environment Variables
```bash
cp .env.example .env.local
```

แก้ไขไฟล์ `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. ตั้งค่า Database
1. ไปที่ [Supabase Dashboard](https://supabase.com/dashboard)
2. สร้าง project ใหม่
3. ไปที่ SQL Editor
4. รันคำสั่งจากไฟล์ `database/schema.sql`

### 5. เริ่มต้น Development Server
```bash
npm run dev
# หรือ
pnpm dev
```

เปิด [http://localhost:3000](http://localhost:3000) ใน browser

## 📂 โครงสร้าง Project

```
├── app/                    # Next.js App Router
│   ├── calendar/          # หน้าปฏิทิน
│   ├── create/             # หน้าสร้างโปรเจค
│   ├── settings/          # หน้าตั้งค่า
│   ├── stats/              # หน้าสถิติ
│   └── tasks/              # หน้าจัดการงาน
├── components/             # React Components
│   ├── ui/                 # Shadcn/ui Components
│   ├── kanban-board.tsx   # Kanban Board Component
│   ├── navbar.tsx          # Navigation Bar
│   └── task-table.tsx     # Task Table
├── lib/                   # Utility Functions
│   ├── supabase.ts        # Supabase Client
│   └── database.ts        # Database Functions
├── database/              # Database Schema
│   └── schema.sql          # SQL Schema
└── public/                # Static Files
```

## 🗄️ Database Schema

### Users Table
- `id` - UUID Primary Key
- `name` - ชื่อผู้ใช้
- `email` - อีเมล (Unique)
- `role` - ตำแหน่ง (Admin, Technical, Sales, etc.)
- `avatar_url` - URL รูปโปรไฟล์
- `enabled` - สถานะการใช้งาน

### Projects Table
- `id` - UUID Primary Key
- `name` - ชื่อโปรเจค
- `institution` - ชื่อหน่วยงาน
- `description` - รายละเอียดโปรเจค
- `status` - สถานะโปรเจค
- `assignee_id` - ผู้รับผิดชอบ (FK to users)

### Kanban Columns Table
- `id` - UUID Primary Key
- `title` - ชื่อขั้นตอน
- `bg_color` - สีพื้นหลัง
- `responsible_role` - ผู้รับผิดชอบ
- `order_number` - ลำดับการแสดง
- `status_options` - ตัวเลือกสถานะ (Array)
- `notification_settings` - การตั้งค่าแจ้งเตือน (JSON)

### Tasks Table
- `id` - UUID Primary Key
- `project_id` - ID โปรเจค (FK)
- `column_id` - ID คอลัมน์ Kanban (FK)
- `assignee_id` - ID ผู้รับผิดชอบ (FK)
- `title` - ชื่องาน
- `description` - รายละเอียดงาน
- `priority` - ระดับความสำคัญ
- `due_date` - วันที่ครบกำหนด
- `meta` - ข้อมูลเพิ่มเติม (JSON)

## 🎯 การใช้งาน

### 1. จัดการผู้ใช้
- ไปที่ Settings > รายชื่อผู้ใช้งาน
- เพิ่ม, แก้ไข, ลบผู้ใช้
- ตั้งค่าสิทธิ์และสถานะ

### 2. จัดการโปรเจค
- ไปที่ Create Project
- กรอกข้อมูลโปรเจค
- กำหนดผู้รับผิดชอบ

### 3. จัดการ Kanban Board
- ไปที่หน้าหลัก
- ดูงานในรูปแบบ Kanban
- ลากและวางการ์ดเพื่อเปลี่ยนสถานะ

### 4. ตั้งค่า Kanban
- ไปที่ Settings > กระดานติดตามสถานะ
- แก้ไขชื่อขั้นตอน
- จัดลำดับขั้นตอน
- ตั้งค่าการแจ้งเตือน

## 🔧 การพัฒนา

### เพิ่ม Feature ใหม่
1. สร้าง component ใหม่ใน `components/`
2. เพิ่ม API function ใน `lib/database.ts`
3. อัพเดต database schema ถ้าจำเป็น
4. เพิ่ม UI ใน `app/`

### การทำงานกับ Database
```typescript
import { supabase } from '@/lib/supabase'
import { getUsers, createProject } from '@/lib/database'

// ดึงข้อมูลผู้ใช้
const users = await getUsers()

// สร้างโปรเจคใหม่
const project = await createProject({
  name: 'โครงการใหม่',
  institution: 'หน่วยงาน',
  description: 'รายละเอียด',
  assignee_id: 'user-uuid'
})
```

### Real-time Updates
```typescript
import { subscribeToTasks } from '@/lib/database'

// Subscribe การเปลี่ยนแปลงของ tasks
const subscription = subscribeToTasks((payload) => {
  console.log('Task updated:', payload)
  // อัพเดต UI
})

// Cleanup
return () => subscription.unsubscribe()
```

## 🧪 การทดสอบ

### รัน Tests
```bash
npm run test
```

### รัน Linting
```bash
npm run lint
```

### รัน Build
```bash
npm run build
```

## 📚 API Documentation

### Database Functions
- `getUsers()` - ดึงข้อมูลผู้ใช้ทั้งหมด
- `createProject()` - สร้างโปรเจคใหม่
- `getKanbanColumns()` - ดึงข้อมูลคอลัมน์ Kanban
- `createTask()` - สร้างงานใหม่
- `updateTask()` - อัพเดตงาน
- `moveTask()` - ย้ายงานระหว่างคอลัมน์

### Real-time Subscriptions
- `subscribeToTasks()` - Subscribe การเปลี่ยนแปลงของงาน
- `subscribeToKanbanColumns()` - Subscribe การเปลี่ยนแปลงของคอลัมน์
- `subscribeToUsers()` - Subscribe การเปลี่ยนแปลงของผู้ใช้

## 🚀 การ Deploy

### Vercel
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t kanban-app .
docker run -p 3000:3000 kanban-app
```

### Manual Deploy
```bash
npm run build
npm start
```

## 🤝 การมีส่วนร่วม

1. Fork repository
2. สร้าง feature branch (`git checkout -b feature/amazing-feature`)
3. Commit การเปลี่ยนแปลง (`git commit -m 'Add amazing feature'`)
4. Push ไปที่ branch (`git push origin feature/amazing-feature`)
5. เปิด Pull Request

## 📄 License

MIT License - ดูที่ [LICENSE](LICENSE) สำหรับรายละเอียด

## 🆘 การช่วยเหลือ

ถ้ามีปัญหาหรือข้อสงสัย:
- ตรวจสอบ [Issues](https://github.com/yourusername/kanban-project-management/issues)
- อ่าน [Documentation](https://github.com/yourusername/kanban-project-management/wiki)
- ติดต่อ: your-email@example.com

## 🙏 ขอบคุณ

- [Next.js](https://nextjs.org/) - React Framework
- [Supabase](https://supabase.com/) - Backend as a Service
- [Shadcn/ui](https://ui.shadcn.com/) - UI Components
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
