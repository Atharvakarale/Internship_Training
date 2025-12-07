"use client"

import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import TodoList from "@/components/TodoList"
import RecommendationCard from "@/components/RecommendationCard"
import { selectAllTodos, selectTodosError } from "@/app/features/todos/todoSelectors"

export default function Home() {
  const todos = useSelector(selectAllTodos)
  const error = useSelector(selectTodosError)
  const [recommendations, setRecommendations] = useState([])
  const [recLoading, setRecLoading] = useState(false)

  // Fetch recommendations when todos change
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

    // Debounce recommendations fetch
    const timer = setTimeout(fetchRecommendations, 500)
    return () => clearTimeout(timer)
  }, [todos])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900">📝 Todo Manager with ML Recommendations</h1>
          <p className="text-slate-600 mt-2">Smart task management with AI-powered suggestions</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">Error: {error}</p>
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
