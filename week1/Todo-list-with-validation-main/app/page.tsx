"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RegistrationForm } from "@/components/registration-form"
import { TodoList } from "@/components/todo-list"
import { CheckCircle2 } from "lucide-react"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleRegistrationSuccess = () => {
    setIsAuthenticated(true)
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-center mb-8">
            <CheckCircle2 className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">TaskFlow</h1>
          </div>
          <RegistrationForm onSuccess={handleRegistrationSuccess} />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <CheckCircle2 className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">TaskFlow</h1>
          </div>
          <Button
            variant="outline"
            onClick={() => setIsAuthenticated(false)}
            className="text-slate-600 dark:text-slate-300"
          >
            Sign Out
          </Button>
        </div>
        <TodoList />
      </div>
    </main>
  )
}
