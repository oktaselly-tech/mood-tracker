"use client"

import { useEffect, useState } from "react"

type Todo = {
  id: number
  title: string
  description: string | null
  is_completed: boolean
  due_date: string | null
  priority: "low" | "medium" | "high"
  created_at: string
  updated_at: string
}

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [priority, setPriority] = useState("medium")
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    const res = await fetch("/api/todos")
    const data = await res.json()
    setTodos(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (editingTodo) {
      // UPDATE
      await fetch("/api/todos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingTodo.id,
          title,
          description,
          due_date: dueDate,
          priority,
          is_completed: editingTodo.is_completed,
        }),
      })
      setEditingTodo(null)
    } else {
      // CREATE
      await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, due_date: dueDate, priority }),
      })
    }

    setTitle("")
    setDescription("")
    setDueDate("")
    setPriority("medium")
    fetchTodos()
  }

  function startEdit(todo: Todo) {
    setEditingTodo(todo)
    setTitle(todo.title)
    setDescription(todo.description || "")
    setDueDate(todo.due_date ? todo.due_date.slice(0, 16) : "") // format utk datetime-local
    setPriority(todo.priority)
  }

  async function toggleComplete(todo: Todo) {
    await fetch("/api/todos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...todo,
        is_completed: !todo.is_completed,
      }),
    })
    fetchTodos()
  }

  async function deleteTodo(id: number) {
    await fetch("/api/todos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
    if (editingTodo?.id === id) {
      setEditingTodo(null)
      setTitle("")
      setDescription("")
      setDueDate("")
      setPriority("medium")
    }
    fetchTodos()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-mint-50 to-teal-50">
      <div className="max-w-6xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8 text-center text-emerald-800 tracking-wide">
          🌿 Todo List
        </h1>

        {/* Form tambah / edit todo */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 mb-10 shadow-xl border border-emerald-200/50 hover:shadow-2xl transition-all duration-300">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Judul tugas"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="col-span-1 border-2 border-emerald-200 rounded-xl p-3 bg-emerald-50/50 focus:ring-3 focus:ring-emerald-300/50 focus:border-emerald-400 text-emerald-900 placeholder-emerald-500 transition-all duration-200 font-medium"
              required
            />
            <input
              type="text"
              placeholder="Deskripsi"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-1 border-2 border-emerald-200 rounded-xl p-3 bg-emerald-50/50 focus:ring-3 focus:ring-emerald-300/50 focus:border-emerald-400 text-emerald-900 placeholder-emerald-500 transition-all duration-200 font-medium"
            />
            <input
              type="datetime-local"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="col-span-1 border-2 border-emerald-200 rounded-xl p-3 bg-emerald-50/50 focus:ring-3 focus:ring-emerald-300/50 focus:border-emerald-400 text-emerald-900 transition-all duration-200 font-medium"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
              className="col-span-1 border-2 border-emerald-200 rounded-xl p-3 bg-emerald-50/50 focus:ring-3 focus:ring-emerald-300/50 focus:border-emerald-400 text-emerald-900 transition-all duration-200 font-medium"
            >
              <option value="low">Rendah</option>
              <option value="medium">Sedang</option>
              <option value="high">Tinggi</option>
            </select>
            <button
              type="submit"
              className={`col-span-1 md:col-span-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                editingTodo 
                  ? "bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white" 
                  : "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white"
              }`}
            >
              {editingTodo ? "✨ Update Tugas" : "➕ Tambah Tugas"}
            </button>
            {editingTodo && (
              <button
                type="button"
                onClick={() => {
                  setEditingTodo(null)
                  setTitle("")
                  setDescription("")
                  setDueDate("")
                  setPriority("medium")
                }}
                className="col-span-1 md:col-span-2 px-6 py-3 bg-gradient-to-r from-slate-400 to-slate-500 hover:from-slate-500 hover:to-slate-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                ❌ Batal Edit
              </button>
            )}
          </form>
        </div>

        {/* Tabel todos */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-2xl border border-emerald-200/50 overflow-hidden hover:shadow-3xl transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-emerald-900">
              <thead className="bg-gradient-to-r from-emerald-200/80 to-teal-200/80 backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4 text-emerald-800 font-bold text-xs uppercase tracking-wider">No</th>
                  <th className="px-6 py-4 text-emerald-800 font-bold text-xs uppercase tracking-wider">Judul</th>
                  <th className="px-6 py-4 text-emerald-800 font-bold text-xs uppercase tracking-wider">Deskripsi</th>
                  <th className="px-6 py-4 text-emerald-800 font-bold text-xs uppercase tracking-wider">Deadline</th>
                  <th className="px-6 py-4 text-emerald-800 font-bold text-xs uppercase tracking-wider">Prioritas</th>
                  <th className="px-6 py-4 text-emerald-800 font-bold text-xs uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-emerald-800 font-bold text-xs uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-100">
                {todos.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-emerald-600 text-lg font-medium">
                      Belum ada tugas 🌱✨
                    </td>
                  </tr>
                )}
                {todos.map((t, i) => (
                  <tr key={t.id} className="hover:bg-gradient-to-r hover:from-emerald-50/50 hover:to-teal-50/50 transition-all duration-200 group">
                    <td className="px-6 py-4 font-semibold text-emerald-700">{i + 1}</td>
                    <td className="px-6 py-4 font-bold text-emerald-800">{t.title}</td>
                    <td className="px-6 py-4 text-emerald-700">{t.description || "-"}</td>
                    <td className="px-6 py-4 text-xs text-emerald-600 font-medium">
                      {t.due_date && !isNaN(new Date(t.due_date).getTime())
                        ? new Date(t.due_date).toLocaleString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "-"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                          t.priority === "high"
                            ? "bg-gradient-to-r from-rose-200 to-red-200 text-red-800 border border-red-300"
                            : t.priority === "medium"
                            ? "bg-gradient-to-r from-amber-200 to-yellow-200 text-amber-800 border border-amber-300"
                            : "bg-gradient-to-r from-emerald-200 to-green-200 text-green-800 border border-green-300"
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={t.is_completed}
                        onChange={() => toggleComplete(t)}
                        className="h-5 w-5 accent-emerald-600 rounded-md transition-all duration-200 hover:scale-110"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(t)}
                          className="px-3 py-2 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white rounded-lg text-xs font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => deleteTodo(t.id)}
                          className="px-3 py-2 bg-gradient-to-r from-rose-400 to-red-500 hover:from-rose-500 hover:to-red-600 text-white rounded-lg text-xs font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                          🗑️ Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}