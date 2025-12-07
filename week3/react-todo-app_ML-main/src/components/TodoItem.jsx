"use client"

import { useDispatch } from "react-redux"
import { toggleTodo, deleteTodo } from "../features/todos/todoSlice"

const priorityColors = {
  low: "bg-emerald-200 text-emerald-800 border-emerald-400 font-bold",
  medium: "bg-amber-200 text-amber-800 border-amber-400 font-bold",
  high: "bg-red-200 text-red-800 border-red-400 font-bold",
}

const categoryColors = {
  general: "bg-teal-200 text-teal-800 border-teal-400 font-bold",
  work: "bg-blue-200 text-blue-800 border-blue-400 font-bold",
  personal: "bg-purple-200 text-purple-800 border-purple-400 font-bold",
  shopping: "bg-pink-200 text-pink-800 border-pink-400 font-bold",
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
    <li className="p-5 hover:bg-emerald-50 transition-colors duration-150">
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="mt-1.5 w-6 h-6 text-emerald-500 rounded-lg focus:ring-2 focus:ring-emerald-300 cursor-pointer accent-emerald-500"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <p
              className={`text-lg font-bold break-words transition-all ${
                todo.completed ? "line-through text-gray-400" : "text-gray-900"
              }`}
            >
              {todo.title}
            </p>
            {isOverdue && (
              <span className="px-3 py-1 bg-red-200 text-red-800 text-xs font-bold rounded-full whitespace-nowrap border-2 border-red-400 shadow-sm">
                ⚠ Overdue
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full border-2 ${priorityColors[todo.priority]}`}>
              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
            </span>
            <span className={`px-3 py-1 text-xs font-semibold rounded-full border-2 ${categoryColors[todo.category]}`}>
              {todo.category.charAt(0).toUpperCase() + todo.category.slice(1)}
            </span>
            {todo.dueDate && (
              <span className="px-3 py-1 text-xs font-semibold text-teal-800 bg-teal-200 rounded-full border-2 border-teal-400 shadow-sm">
                📅 {new Date(todo.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-150 hover:text-red-800 border-2 border-transparent hover:border-red-400"
        >
          ✕
        </button>
      </div>
    </li>
  )
}
