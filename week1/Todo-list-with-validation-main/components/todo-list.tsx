"use client"

import type React from "react"

import { useEffect, useState, useCallback, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Search, CheckCircle2, Circle } from "lucide-react"

interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

type FilterType = "all" | "pending" | "completed"

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputValue, setInputValue] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<FilterType>("all")
  const [filteredTodos, setFilteredTodos] = useState<Todo[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Debounce timer ref
  const debounceTimer = useRef<NodeJS.Timeout | null>(null)

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem("taskflow_todos")
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos))
      } catch (error) {
        console.error("Failed to parse saved todos:", error)
      }
    }
    setIsLoading(false)
  }, [])

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("taskflow_todos", JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    // Clear previous timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }

    // Set new timer
    debounceTimer.current = setTimeout(() => {
      const query = searchQuery.toLowerCase()
      let filtered = todos.filter((todo) => todo.text.toLowerCase().includes(query))

      // Apply filter type
      if (filter === "pending") {
        filtered = filtered.filter((todo) => !todo.completed)
      } else if (filter === "completed") {
        filtered = filtered.filter((todo) => todo.completed)
      }

      setFilteredTodos(filtered)
    }, 300)

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
    }
  }, [searchQuery, todos, filter])

  const addTodo = useCallback(() => {
    if (!inputValue.trim()) return

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setTodos((prevTodos) => [newTodo, ...prevTodos])
    setInputValue("")
  }, [inputValue])

  const toggleTodo = useCallback((id: string) => {
    setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }, [])

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo()
    }
  }

  const completedCount = todos.filter((t) => t.completed).length
  const pendingCount = todos.filter((t) => !t.completed).length
  const totalCount = todos.length

  if (isLoading) {
    return (
      <Card className="p-8 text-center border-0 shadow-lg">
        <p className="text-muted-foreground">Loading tasks...</p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Card */}
      <Card className="p-4 md:p-6 border-0 shadow-lg bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <div>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium">Total Tasks</p>
            <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-1">{totalCount}</p>
          </div>
          <div>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium">Completed</p>
            <p className="text-2xl md:text-3xl font-bold text-green-600 dark:text-green-400 mt-1">{completedCount}</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium">Completion</p>
            <p className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">
              {totalCount === 0 ? "0" : Math.round((completedCount / totalCount) * 100)}%
            </p>
          </div>
        </div>
      </Card>

      {/* Add Todo Section */}
      <Card className="p-4 md:p-6 border-0 shadow-lg">
        <label htmlFor="todo-input" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
          Add a new task
        </label>
        <div className="flex gap-2">
          <Input
            id="todo-input"
            type="text"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 border-slate-200 dark:border-slate-700"
          />
          <Button
            onClick={addTodo}
            disabled={!inputValue.trim()}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-4 md:px-6"
          >
            <Plus className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Add</span>
          </Button>
        </div>
      </Card>

      {/* Search Section */}
      <Card className="p-4 md:p-6 border-0 shadow-lg">
        <label htmlFor="search-input" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
          Search tasks
        </label>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
          <Input
            id="search-input"
            type="text"
            placeholder="Type to search (debounced)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-slate-200 dark:border-slate-700"
          />
        </div>
        {searchQuery && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Found {filteredTodos.length} {filteredTodos.length === 1 ? "task" : "tasks"}
          </p>
        )}
      </Card>

      <div className="flex gap-2 overflow-x-auto md:gap-3">
        {(["all", "pending", "completed"] as FilterType[]).map((f) => (
          <Button
            key={f}
            onClick={() => setFilter(f)}
            variant={filter === f ? "default" : "outline"}
            className={`whitespace-nowrap capitalize ${
              filter === f
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            }`}
          >
            {f === "all" && "All"}
            {f === "pending" && `Pending (${pendingCount})`}
            {f === "completed" && `Completed (${completedCount})`}
          </Button>
        ))}
      </div>

      {/* Todo Items */}
      <Card className="border-0 shadow-lg overflow-hidden">
        {filteredTodos.length === 0 ? (
          <div className="p-6 md:p-8 text-center">
            <Circle className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-700" />
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
              {searchQuery
                ? "No tasks match your search"
                : filter === "pending"
                  ? "All caught up!"
                  : filter === "completed"
                    ? "No completed tasks yet"
                    : "No tasks yet. Add one to get started!"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
            {filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className="p-4 md:p-5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-3 group"
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className="flex-shrink-0 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  aria-label="Toggle task"
                >
                  {todo.completed ? (
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-green-600 dark:text-green-400" />
                  ) : (
                    <Circle className="w-5 h-5 md:w-6 md:h-6" />
                  )}
                </button>
                <span
                  className={`flex-1 text-sm md:text-base break-words ${
                    todo.completed
                      ? "line-through text-slate-400 dark:text-slate-600"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="flex-shrink-0 text-slate-400 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 opacity-0 group-hover:opacity-100 md:opacity-100"
                  aria-label="Delete task"
                >
                  <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
