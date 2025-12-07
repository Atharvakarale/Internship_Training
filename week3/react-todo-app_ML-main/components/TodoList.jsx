"use client"

import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo } from "@/app/features/todos/todoSlice"
import { selectAllTodos, selectCategories } from "@/app/features/todos/todoSelectors"
import TodoItem from "./TodoItem"

export default function TodoList() {
  const dispatch = useDispatch()
  const todos = useSelector(selectAllTodos)
  const categories = useSelector(selectCategories)

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("general")
  const [priority, setPriority] = useState("medium")
  const [dueDate, setDueDate] = useState("")
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (!title.trim()) {
      newErrors.title = "Title is required"
    }

    if (todos.some((todo) => todo.title.toLowerCase() === title.toLowerCase())) {
      newErrors.title = "This todo already exists"
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    dispatch(
      addTodo({
        title: title.trim(),
        category,
        priority,
        dueDate: dueDate || null,
      }),
    )

    setTitle("")
    setCategory("general")
    setPriority("medium")
    setDueDate("")
    setErrors({})
  }

  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6 border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Add New Todo</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-2">
              Todo Title *
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                setErrors({})
              }}
              placeholder="Enter todo title..."
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                errors.title ? "border-red-500 focus:ring-red-500" : "border-slate-300"
              }`}
            />
            {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-2">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="general">General</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="shopping">Shopping</option>
              </select>
            </div>

            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-slate-700 mb-2">
                Priority
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="dueDate" className="block text-sm font-medium text-slate-700 mb-2">
                Due Date
              </label>
              <input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add Todo
          </button>
        </form>
      </div>

      {todos.length > 0 && (
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-blue-100">Total Todos</p>
              <p className="text-3xl font-bold">{todos.length}</p>
            </div>
            <div>
              <p className="text-blue-100">Completed</p>
              <p className="text-3xl font-bold">{completedCount}</p>
            </div>
            <div>
              <p className="text-blue-100">Progress</p>
              <p className="text-3xl font-bold">{Math.round((completedCount / todos.length) * 100)}%</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200">
        {todos.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-slate-500 text-lg">No todos yet. Create one to get started!</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
