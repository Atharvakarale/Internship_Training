"use client"

import { useDispatch } from "react-redux"
import { addTodo } from "@/app/features/todos/todoSlice"

export default function RecommendationCard({ recommendations, loading }) {
  const dispatch = useDispatch()

  const handleAddRecommendation = (rec) => {
    dispatch(
      addTodo({
        title: rec.title,
        category: rec.category || "general",
        priority: rec.priority || "medium",
        dueDate: rec.dueDate || null,
      }),
    )
  }

  const handleDismiss = (index) => {
    console.log("Dismissed recommendation:", index)
  }

  return (
    <div className="sticky top-8">
      <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-4 text-white">
          <h2 className="text-lg font-bold">💡 AI Recommendations</h2>
          <p className="text-purple-100 text-sm mt-1">Smart suggestions based on your todos</p>
        </div>

        <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
          {loading ? (
            <div className="py-8 text-center">
              <div className="inline-block animate-spin">⏳</div>
              <p className="text-slate-500 text-sm mt-2">Analyzing your todos...</p>
            </div>
          ) : recommendations.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-slate-500 text-sm">No recommendations yet. Add more todos to get suggestions!</p>
            </div>
          ) : (
            recommendations.map((rec, index) => (
              <div
                key={index}
                className="p-3 bg-slate-50 rounded-lg border border-slate-200 hover:shadow-md transition-shadow"
              >
                <p className="font-semibold text-slate-900 mb-1 text-sm">{rec.title}</p>

                <p className="text-xs text-slate-600 mb-2">{rec.reason}</p>

                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-medium text-slate-700">Confidence</span>
                    <span className="text-xs font-bold text-slate-900">{Math.round(rec.score * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full"
                      style={{ width: `${rec.score * 100}%` }}
                    />
                  </div>
                </div>

                {(rec.category || rec.priority) && (
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {rec.priority && (
                      <span className="text-xs px-2 py-1 bg-orange-100 text-orange-800 rounded">{rec.priority}</span>
                    )}
                    {rec.category && (
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">{rec.category}</span>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => handleAddRecommendation(rec)}
                    className="flex-1 px-2 py-1 text-xs font-semibold bg-primary text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    Add to Todo
                  </button>
                  <button
                    onClick={() => handleDismiss(index)}
                    className="flex-1 px-2 py-1 text-xs font-semibold bg-slate-200 text-slate-700 rounded hover:bg-slate-300 transition-colors"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
