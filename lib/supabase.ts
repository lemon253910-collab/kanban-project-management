import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          name: string
          email: string
          role: string
          avatar_url: string
          enabled: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          role: string
          avatar_url?: string
          enabled?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          role?: string
          avatar_url?: string
          enabled?: boolean
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          name: string
          institution: string
          description: string
          status: string
          assignee_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          institution: string
          description?: string
          status?: string
          assignee_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          institution?: string
          description?: string
          status?: string
          assignee_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      kanban_columns: {
        Row: {
          id: string
          title: string
          bg_color: string
          responsible_role: string
          order: number
          status_options: string[]
          custom_status_label: string
          allow_status_update: boolean
          required_approval: boolean
          notification_settings: {
            email: boolean
            line: boolean
            auto_reminder: boolean
            reminder_days: number
          }
          card_fields: {
            field_id: string
            visible: boolean
            order: number
          }[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          bg_color: string
          responsible_role: string
          order: number
          status_options?: string[]
          custom_status_label?: string
          allow_status_update?: boolean
          required_approval?: boolean
          notification_settings?: {
            email: boolean
            line: boolean
            auto_reminder: boolean
            reminder_days: number
          }
          card_fields?: {
            field_id: string
            visible: boolean
            order: number
          }[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          bg_color?: string
          responsible_role?: string
          order?: number
          status_options?: string[]
          custom_status_label?: string
          allow_status_update?: boolean
          required_approval?: boolean
          notification_settings?: {
            email: boolean
            line: boolean
            auto_reminder: boolean
            reminder_days: number
          }
          card_fields?: {
            field_id: string
            visible: boolean
            order: number
          }[]
          created_at?: string
          updated_at?: string
        }
      }
      tasks: {
        Row: {
          id: string
          project_id: string
          column_id: string
          assignee_id: string
          title: string
          description: string
          priority: 'ด่วนมาก' | 'สำคัญ' | 'ปกติ'
          due_date: string
          is_urgent: boolean
          status: string
          meta: {
            type: string
            data: Record<string, unknown>
          }
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          column_id: string
          assignee_id: string
          title: string
          description?: string
          priority?: 'ด่วนมาก' | 'สำคัญ' | 'ปกติ'
          due_date?: string
          is_urgent?: boolean
          status?: string
          meta?: {
            type: string
            data: Record<string, unknown>
          }
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          column_id?: string
          assignee_id?: string
          title?: string
          description?: string
          priority?: 'ด่วนมาก' | 'สำคัญ' | 'ปกติ'
          due_date?: string
          is_urgent?: boolean
          status?: string
          meta?: {
            type: string
            data: Record<string, unknown>
          }
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

export type User = Database['public']['Tables']['users']['Row']
export type Project = Database['public']['Tables']['projects']['Row']
export type KanbanColumn = Database['public']['Tables']['kanban_columns']['Row']
export type Task = Database['public']['Tables']['tasks']['Row']
