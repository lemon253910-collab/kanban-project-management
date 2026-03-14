import { supabase, User, Project, KanbanColumn, Task } from './supabase'

// User functions
export const getUsers = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as User[]
}

export const createUser = async (user: Omit<User, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('users')
    .insert(user)
    .select()
    .single()
  
  if (error) throw error
  return data as User
}

export const updateUser = async (id: string, updates: Partial<User>) => {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as User
}

export const deleteUser = async (id: string) => {
  const { error } = await supabase
    .from('users')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// Project functions
export const getProjects = async () => {
  const { data, error } = await supabase
    .from('projects')
    .select(`
      *,
      assignee:users(id, name, email, role)
    `)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as (Project & { assignee: User })[]
}

export const createProject = async (project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('projects')
    .insert(project)
    .select()
    .single()
  
  if (error) throw error
  return data as Project
}

export const updateProject = async (id: string, updates: Partial<Project>) => {
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Project
}

export const deleteProject = async (id: string) => {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// Kanban Column functions
export const getKanbanColumns = async () => {
  const { data, error } = await supabase
    .from('kanban_columns')
    .select('*')
    .order('order_number', { ascending: true })
  
  if (error) throw error
  return data as KanbanColumn[]
}

export const createKanbanColumn = async (column: Omit<KanbanColumn, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('kanban_columns')
    .insert(column)
    .select()
    .single()
  
  if (error) throw error
  return data as KanbanColumn
}

export const updateKanbanColumn = async (id: string, updates: Partial<KanbanColumn>) => {
  const { data, error } = await supabase
    .from('kanban_columns')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as KanbanColumn
}

export const deleteKanbanColumn = async (id: string) => {
  const { error } = await supabase
    .from('kanban_columns')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export const reorderKanbanColumns = async (columns: { id: string; order_number: number }[]) => {
  const promises = columns.map(({ id, order_number }) =>
    supabase
      .from('kanban_columns')
      .update({ order_number })
      .eq('id', id)
  )
  
  const results = await Promise.all(promises)
  const errors = results.filter(({ error }) => error)
  
  if (errors.length > 0) throw new Error('Failed to reorder columns')
}

// Task functions
export const getTasks = async (projectId?: string, columnId?: string) => {
  let query = supabase
    .from('tasks')
    .select(`
      *,
      project:projects(id, name, institution),
      column:kanban_columns(id, title, bg_color),
      assignee:users(id, name, email, role)
    `)
    .order('created_at', { ascending: false })
  
  if (projectId) {
    query = query.eq('project_id', projectId)
  }
  
  if (columnId) {
    query = query.eq('column_id', columnId)
  }
  
  const { data, error } = await query
  
  if (error) throw error
  return data as (Task & { 
    project: Project
    column: KanbanColumn
    assignee: User
  })[]
}

export const createTask = async (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('tasks')
    .insert(task)
    .select()
    .single()
  
  if (error) throw error
  return data as Task
}

export const updateTask = async (id: string, updates: Partial<Task>) => {
  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data as Task
}

export const deleteTask = async (id: string) => {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export const moveTask = async (taskId: string, newColumnId: string) => {
  const { data, error } = await supabase
    .from('tasks')
    .update({ column_id: newColumnId })
    .eq('id', taskId)
    .select()
    .single()
  
  if (error) throw error
  return data as Task
}

// Real-time subscriptions
export const subscribeToTasks = (callback: (payload: any) => void) => {
  return supabase
    .channel('tasks-changes')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'tasks' 
      }, 
      callback
    )
    .subscribe()
}

export const subscribeToKanbanColumns = (callback: (payload: any) => void) => {
  return supabase
    .channel('kanban-columns-changes')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'kanban_columns' 
      }, 
      callback
    )
    .subscribe()
}

export const subscribeToUsers = (callback: (payload: any) => void) => {
  return supabase
    .channel('users-changes')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'users' 
      }, 
      callback
    )
    .subscribe()
}
