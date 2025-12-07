"use client"

import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo } from "../features/todos/todoSlice"
import { selectAllTodos, selectCategories } from "../features/todos/todoSelectors"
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
      <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-emerald-200 hover:shadow-xl hover:border-emerald-300 transition-all duration-300">
        <h2 className="text-2xl font-bold text-emerald-600 mb-4 flex items-center gap-2">
          <span className="text-2xl">✨</span> Add New Task
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-bold text-emerald-900 mb-2">
              Task Title <span className="text-red-600">*</span>
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                setErrors({})
              }}
              placeholder="What needs to be done?"
              className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all font-medium ${
                errors.title
                  ? "border-red-400 focus:ring-2 focus:ring-red-300 bg-red-100"
                  : "border-emerald-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 bg-white"
              }`}
            />
            {errors.title && <p className="text-red-700 text-sm mt-1 font-semibold">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="category" className="block text-sm font-bold text-emerald-900 mb-2">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border-2 border-emerald-300 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 bg-white font-semibold text-emerald-900"
              >
                <option value="general">General</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="shopping">Shopping</option>
              </select>
            </div>

            <div>
              <label htmlFor="priority" className="block text-sm font-bold text-emerald-900 mb-2">
                Priority
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 border-2 border-emerald-300 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 bg-white font-semibold text-emerald-900"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="dueDate" className="block text-sm font-bold text-emerald-900 mb-2">
                Due Date
              </label>
              <input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 border-2 border-emerald-300 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 bg-white font-semibold text-emerald-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 active:shadow-md"
          >
            + Add Task
          </button>
        </form>
      </div>

      {todos.length > 0 && (
        <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 rounded-2xl shadow-xl p-6 text-white border-2 border-emerald-400">
          <div className="flex justify-between items-center">
            <div className="text-center">
              <p className="text-emerald-100 text-sm font-bold">Total Tasks</p>
              <p className="text-4xl font-bold mt-1">{todos.length}</p>
            </div>
            <div className="h-12 w-1 bg-white opacity-60 rounded-full"></div>
            <div className="text-center">
              <p className="text-emerald-100 text-sm font-bold">Completed</p>
              <p className="text-4xl font-bold mt-1">{completedCount}</p>
            </div>
            <div className="h-12 w-1 bg-white opacity-60 rounded-full"></div>
            <div className="text-center">
              <p className="text-emerald-100 text-sm font-bold">Progress</p>
              <p className="text-4xl font-bold mt-1">{Math.round((completedCount / todos.length) * 100)}%</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-emerald-200 hover:border-emerald-300 transition-all duration-300">
        {todos.length === 0 ? (
          <div className="p-16 text-center">
            <div className="text-6xl mb-4">📋</div>
            <p className="text-gray-600 text-lg font-bold">No tasks yet. Create one to get started!</p>
          </div>
        ) : (
          <ul className="divide-y divide-emerald-200">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
