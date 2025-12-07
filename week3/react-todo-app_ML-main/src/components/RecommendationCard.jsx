"use client"

import { useDispatch } from "react-redux"
import { addTodo } from "../features/todos/todoSlice"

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

  return (
    <div className="sticky top-8">
      <div className="bg-white rounded-2xl shadow-xl border-2 border-emerald-200 overflow-hidden">
        <div className="bg-gradient-to-r from-teal-500 to-emerald-600 p-5 text-white shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <div>
              <h2 className="text-xl font-bold">Smart Suggestions</h2>
              <p className="text-teal-100 text-xs mt-0.5 font-medium">AI-powered task recommendations</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
          {loading ? (
            <div className="py-8 text-center">
              <div className="inline-block animate-spin text-2xl mb-2">⏳</div>
              <p className="text-gray-700 text-sm font-bold">Analyzing your tasks...</p>
            </div>
          ) : recommendations.length === 0 ? (
            <div className="py-8 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <p className="text-gray-700 text-sm font-bold">Add more tasks to get personalized suggestions!</p>
            </div>
          ) : (
            recommendations.map((rec, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl border-2 border-emerald-300 hover:shadow-lg hover:border-emerald-400 transition-all duration-200"
              >
                {/* Title */}
                <p className="font-bold text-emerald-900 mb-2 text-sm">{rec.title}</p>

                {/* Reason */}
                <p className="text-xs text-emerald-800 mb-3 leading-relaxed font-medium">{rec.reason}</p>

                {/* Confidence Score */}
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-emerald-900">Confidence</span>
                    <span className="text-xs font-bold bg-amber-300 text-amber-900 px-2 py-0.5 rounded-full border border-amber-500">
                      {Math.round(rec.score * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-emerald-300 rounded-full h-2.5 shadow-sm">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-amber-400 h-2.5 rounded-full transition-all duration-300 shadow-md"
                      style={{ width: `${rec.score * 100}%` }}
                    />
                  </div>
                </div>

                {/* Meta Tags */}
                {(rec.category || rec.priority) && (
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {rec.priority && (
                      <span className="text-xs px-2 py-1 bg-orange-200 text-orange-800 rounded-full font-bold border border-orange-400">
                        {rec.priority}
                      </span>
                    )}
                    {rec.category && (
                      <span className="text-xs px-2 py-1 bg-teal-200 text-teal-800 rounded-full font-bold border border-teal-400">
                        {rec.category}
                      </span>
                    )}
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAddRecommendation(rec)}
                    className="flex-1 px-3 py-2 text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-lg transition-all duration-150 shadow-md hover:shadow-lg"
                  >
                    + Add Task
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
