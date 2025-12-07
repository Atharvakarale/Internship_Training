"use client"

import { useDispatch } from "react-redux"
import { toggleTodo, deleteTodo } from "@/app/features/todos/todoSlice"

const priorityColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
}

const categoryColors = {
  general: "bg-slate-100 text-slate-800",
  work: "bg-blue-100 text-blue-800",
  personal: "bg-purple-100 text-purple-800",
  shopping: "bg-pink-100 text-pink-800",
}

export default function TodoItem({ todo }) {
  const dispatch = useDispatch()

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id))
  }

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id))
  }

  return (
    <li className="p-4 hover:bg-slate-50 transition-colors">
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="mt-1 w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary cursor-pointer"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <p
              className={`text-lg font-medium break-words ${
                todo.completed ? "line-through text-slate-400" : "text-slate-900"
              }`}
            >
              {todo.title}
            </p>
            {isOverdue && (
              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded">Overdue</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <span className={`px-2 py-1 text-xs font-medium rounded ${priorityColors[todo.priority]}`}>
              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)} Priority
            </span>
            <span className={`px-2 py-1 text-xs font-medium rounded ${categoryColors[todo.category]}`}>
              {todo.category.charAt(0).toUpperCase() + todo.category.slice(1)}
            </span>
            {todo.dueDate && (
              <span className="px-2 py-1 text-xs font-medium text-slate-600 bg-slate-100 rounded">
                Due: {new Date(todo.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 rounded transition-colors"
        >
          Delete
        </button>
      </div>
    </li>
  )
}
