import { Navbar } from "@/components/navbar"
import { TaskTable } from "@/components/task-table"
import { KanbanBoard } from "@/components/kanban-board"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {/* Data Table Section */}
        <section className="mb-10">
          <h2 className="text-lg font-medium text-slate-700 mb-4">
            มุมมองตารางรวมงาน
          </h2>
          <TaskTable />
        </section>

        {/* Kanban Board Section */}
        <section>
          <h2 className="text-lg font-medium text-slate-600 mb-4">
            กระดานติดตามสถานะ
          </h2>
          <KanbanBoard />
        </section>
      </main>
    </div>
  )
}
