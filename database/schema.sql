-- Create tables for Kanban Project Management System

-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  avatar_url TEXT,
  enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  institution TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'active',
  assignee_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Kanban columns table
CREATE TABLE kanban_columns (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  bg_color TEXT NOT NULL DEFAULT 'bg-gray-500',
  responsible_role TEXT NOT NULL,
  order_number INTEGER NOT NULL,
  status_options TEXT[] DEFAULT ARRAY['รอดำเนินการ', 'กำลังดำเนินการ', 'เสร็จสิ้น'],
  custom_status_label TEXT DEFAULT 'สถานะ',
  allow_status_update BOOLEAN DEFAULT true,
  required_approval BOOLEAN DEFAULT false,
  notification_settings JSONB DEFAULT '{"email": false, "line": false, "auto_reminder": false, "reminder_days": 1}',
  card_fields JSONB DEFAULT '[{"field_id": "assignee", "visible": true, "order": 1}, {"field_id": "due_date", "visible": true, "order": 2}]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  column_id UUID REFERENCES kanban_columns(id) ON DELETE SET NULL,
  assignee_id UUID REFERENCES users(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT CHECK (priority IN ('ด่วนมาก', 'สำคัญ', 'ปกติ')) DEFAULT 'ปกติ',
  due_date DATE,
  is_urgent BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'pending',
  meta JSONB DEFAULT '{"type": "default", "data": {}}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_projects_assignee ON projects(assignee_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_kanban_columns_order ON kanban_columns(order_number);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_column ON tasks(column_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_kanban_columns_updated_at BEFORE UPDATE ON kanban_columns FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE kanban_columns ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
CREATE POLICY "Users can view all users" ON users FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update their own profile" ON users FOR UPDATE USING (true);

-- Create policies for projects table
CREATE POLICY "Projects are viewable by everyone" ON projects FOR SELECT USING (true);
CREATE POLICY "Anyone can create projects" ON projects FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update projects" ON projects FOR UPDATE USING (true);

-- Create policies for kanban_columns table
CREATE POLICY "Kanban columns are viewable by everyone" ON kanban_columns FOR SELECT USING (true);
CREATE POLICY "Anyone can create kanban columns" ON kanban_columns FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update kanban columns" ON kanban_columns FOR UPDATE USING (true);

-- Create policies for tasks table
CREATE POLICY "Tasks are viewable by everyone" ON tasks FOR SELECT USING (true);
CREATE POLICY "Anyone can create tasks" ON tasks FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update tasks" ON tasks FOR UPDATE USING (true);

-- Insert default kanban columns
INSERT INTO kanban_columns (title, bg_color, responsible_role, order_number, status_options, custom_status_label) VALUES
('ตรวจ TOR', 'bg-slate-600', 'Technical', 1, ARRAY['รอตรวจ', 'กำลังตรวจ', 'ตรวจเสร็จ', 'ต้องแก้ไข', 'ไม่ผ่าน'], 'สถานะการตรวจ'),
('ประกาศเชิญชวน', 'bg-yellow-500', 'Admin / Sales', 2, ARRAY['รอประกาศ', 'ประกาศแล้ว', 'รอดรับแล้ว', 'ยกเลิก'], 'สถานะการประกาศ'),
('เตรียมเอกสารประมูล', 'bg-blue-500', 'Sales', 3, ARRAY['รอเอกสาร', 'กำลังเตรียม', 'เตรียมเสร็จ', 'ส่งมอบแล้ว'], 'สถานะเอกสาร'),
('อนุมัติใบขอขาย', 'bg-purple-500', 'Technical / Tech Manager', 4, ARRAY['รออนุมัติ', 'อนุมัติแล้ว', 'ไม่อนุมัติ', 'ต้องแก้ไข'], 'สถานะการอนุมัติ'),
('อนุมัติขั้นสุดท้าย', 'bg-green-600', 'Admin', 5, ARRAY['รออนุมัติสุดท้าย', 'อนุมัติสุดท้ายแล้ว', 'ไม่อนุมัติ'], 'สถานะอนุมัติสุดท้าย');

-- Insert default users
INSERT INTO users (name, email, role, avatar_url, enabled) VALUES
('สมชาย', 'somchai@company.com', 'Technical', '', true),
('สมหญิง', 'somying@company.com', 'Admin', '', true),
('วิชัย', 'vichai@company.com', 'Technical Manager', '', true),
('นิภา', 'nipa@company.com', 'Sales', '', true),
('ประยุทธ์', 'prayut@company.com', 'Admin', '', true),
('สมศักดิ์', 'somsak@company.com', 'Support', '', true),
('มานี', 'manee@company.com', 'Manager', '', true),
('ปิติ', 'piti@company.com', 'Purchasing', '', true);

-- Insert sample projects
INSERT INTO projects (name, institution, description, assignee_id) VALUES
('โครงการจัดซื้อคอมพิวเตอร์', 'มหาวิทยาลัย A', 'จัดซื้อคอมพิวเตอร์ 50 เครื่องสำหรับห้องคอมพิวเตอร์', (SELECT id FROM users WHERE email = 'somchai@company.com')),
('โครงการจัดซื้อซอฟต์แวร์', 'โรงเรียน C', 'จัดซื้อซอฟต์แวร์การจัดการเรียน', (SELECT id FROM users WHERE email = 'somying@company.com')),
('โครงการจัดซื้อเซิร์ฟเวอร์', 'สถาบัน D', 'จัดซื้อเซิร์ฟเวอร์สำหรับระบบ network', (SELECT id FROM users WHERE email = 'nipa@company.com')),
('โครงการจัดซื้อระบบเสียง', 'มหาวิทยาลัย E', 'จัดซื้อระบบเสียงสำหรับห้องประชุม', (SELECT id FROM users WHERE email = 'prayut@company.com')),
('โครงการจัดซื้อโปรเจกเตอร์', 'วิทยาลัย F', 'จัดซื้อโปรเจกเตอร์ 10 เครื่องสำหรับห้องเรียน', (SELECT id FROM users WHERE email = 'somying@company.com'));

-- Insert sample tasks
INSERT INTO tasks (project_id, column_id, assignee_id, title, description, priority, due_date, is_urgent, status, meta) VALUES
-- ตรวจ TOR tasks
((SELECT id FROM projects WHERE name = 'โครงการจัดซื้อคอมพิวเตอร์'), (SELECT id FROM kanban_columns WHERE title = 'ตรวจ TOR'), (SELECT id FROM users WHERE email = 'somchai@company.com'), 'ตรวจสอบ TOR', 'ตรวจสอบ Terms of Reference', 'ด่วนมาก', '2026-03-15', true, 'รอตรวจ', '{"type": "tor-review", "data": {"review_date": "2026-03-15"}}'),

-- ประกาศเชิญชวน tasks
((SELECT id FROM projects WHERE name = 'โครงการจัดซื้อซอฟต์แวร์'), (SELECT id FROM kanban_columns WHERE title = 'ประกาศเชิญชวน'), (SELECT id FROM users WHERE email = 'somying@company.com'), 'ประกาศประกวด', 'ประกาศประกวดราคาจัดซื้อซอฟต์แวร์', 'ปกติ', '2026-03-20', false, 'รอประกาศ', '{"type": "announcement", "data": {}}'),

-- เตรียมเอกสารประมูล tasks
((SELECT id FROM projects WHERE name = 'โครงการจัดซื้อเซิร์ฟเวอร์'), (SELECT id FROM kanban_columns WHERE title = 'เตรียมเอกสารประมูล'), (SELECT id FROM users WHERE email = 'nipa@company.com'), 'เตรียมเอกสาร', 'เตรียมเอกสารประกวดราคา', 'ด่วนมาก', '2026-03-22', false, 'รอเอกสาร', '{"type": "documents", "data": {"documents": [{"label": "แคตตาล็อก", "checked": true}, {"label": "สเปกสินค้า", "checked": true}]}}'),

-- อนุมัติใบขอขาย tasks
((SELECT id FROM projects WHERE name = 'โครงการจัดซื้อระบบเสียง'), (SELECT id FROM kanban_columns WHERE title = 'อนุมัติใบขอขาย'), (SELECT id FROM users WHERE email = 'prayut@company.com'), 'อนุมัติใบขอขาย', 'อนุมัติใบขอขายระบบเสียง', 'สำคัญ', '2026-03-25', false, 'รออนุมัติ', '{"type": "approval", "data": {"signatures": [{"role": "Technical", "name": "สมชาย", "signed": true}]}}'),

-- อนุมัติขั้นสุดท้าย tasks
((SELECT id FROM projects WHERE name = 'โครงการจัดซื้อโปรเจกเตอร์'), (SELECT id FROM kanban_columns WHERE title = 'อนุมัติขั้นสุดท้าย'), (SELECT id FROM users WHERE email = 'somying@company.com'), 'อนุมัติสุดท้าย', 'อนุมัติขั้นสุดท้ายโครงการโปรเจกเตอร์', 'ปกติ', '2026-03-28', false, 'รออนุมัติสุดท้าย', '{"type": "final-approval", "data": {}}');
