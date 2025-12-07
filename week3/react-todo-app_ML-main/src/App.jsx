"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import TodoList from "./components/TodoList"
import RecommendationCard from "./components/RecommendationCard"
import { selectAllTodos, selectTodosError } from "./features/todos/todoSelectors"

export default function App() {
  const dispatch = useDispatch()
  const todos = useSelector(selectAllTodos)
  const error = useSelector(selectTodosError)
  const [recommendations, setRecommendations] = useState([])
  const [recLoading, setRecLoading] = useState(false)

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (todos.length === 0) {
        setRecommendations([])
        return
      }

      setRecLoading(true)
      try {
        const response = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ todos }),
        })
        const data = await response.json()
        setRecommendations(data.recommendations || [])
      } catch (err) {
        console.error("Failed to fetch recommendations:", err)
      } finally {
        setRecLoading(false)
      }
    }

    const timer = setTimeout(fetchRecommendations, 500)
    return () => clearTimeout(timer)
  }, [todos])

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-300 rounded-full flex items-center justify-center font-bold text-emerald-700 shadow-lg">
              ✓
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white tracking-tight">Todo Manager</h1>
              <p className="text-emerald-50 mt-1 font-medium">Smart task management with AI-powered insights</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-4 p-4 bg-red-100 border-2 border-red-400 rounded-xl shadow-md">
            <p className="text-red-800 font-semibold">Error: {error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TodoList />
          </div>
          <div>
            <RecommendationCard recommendations={recommendations} loading={recLoading} />
          </div>
        </div>
      </main>
    </div>
  )
}
