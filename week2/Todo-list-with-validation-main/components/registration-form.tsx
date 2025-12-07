"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, Eye, EyeOff } from "lucide-react"

interface FormErrors {
  email?: string
  password?: string
}

interface PasswordStrength {
  score: number
  level: "weak" | "fair" | "good" | "strong"
  message: string
}

function evaluatePasswordStrength(password: string): PasswordStrength {
  let score = 0

  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[a-z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) score++

  const clampedScore = Math.min(score, 5)
  const levels: Array<"weak" | "fair" | "good" | "strong"> = ["weak", "weak", "fair", "good", "good", "strong"]
  const messages = [
    "Very weak password",
    "Weak password",
    "Fair password",
    "Good password",
    "Strong password",
    "Very strong password",
  ]

  return {
    score: clampedScore,
    level: levels[clampedScore] || "weak",
    message: messages[clampedScore] || "Very weak password",
  }
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

interface RegistrationFormProps {
  onSuccess: () => void
}

export function RegistrationForm({ onSuccess }: RegistrationFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const passwordStrength = evaluatePasswordStrength(password)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!email) {
      newErrors.email = "Email is required"
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!password) {
      newErrors.password = "Password is required"
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long"
    } else if (passwordStrength.score < 3) {
      newErrors.password = "Password is too weak. Use uppercase, lowercase, numbers, and symbols"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      // Save user data to localStorage
      const userData = {
        email,
        registeredAt: new Date().toISOString(),
      }
      localStorage.setItem("taskflow_user", JSON.stringify(userData))

      setIsSubmitting(false)
      onSuccess()
    }, 500)
  }

  const getPasswordStrengthColor = () => {
    switch (passwordStrength.level) {
      case "weak":
        return "bg-red-500"
      case "fair":
        return "bg-orange-500"
      case "good":
        return "bg-yellow-500"
      case "strong":
        return "bg-green-500"
    }
  }

  return (
    <Card className="p-8 border-0 shadow-lg">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Create Account</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6">Sign up to get started with TaskFlow</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Email Address
          </label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => handleBlur("email")}
            className={`w-full ${
              touched.email && errors.email
                ? "border-red-500 dark:border-red-400 focus:ring-red-500"
                : "border-slate-200 dark:border-slate-700"
            }`}
          />
          {touched.email && errors.email && (
            <div className="flex items-center mt-2 text-sm text-red-600 dark:text-red-400">
              <AlertCircle className="w-4 h-4 mr-2" />
              {errors.email}
            </div>
          )}
        </div>

        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => handleBlur("password")}
              className={`w-full pr-10 ${
                touched.password && errors.password
                  ? "border-red-500 dark:border-red-400 focus:ring-red-500"
                  : "border-slate-200 dark:border-slate-700"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Password Strength Indicator */}
          {password && (
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getPasswordStrengthColor()} transition-all duration-300`}
                    style={{ width: `${(passwordStrength.score / 6) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400 min-w-fit">
                  {passwordStrength.level.charAt(0).toUpperCase() + passwordStrength.level.slice(1)}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{passwordStrength.message}</p>
            </div>
          )}

          {touched.password && errors.password && (
            <div className="flex items-center mt-2 text-sm text-red-600 dark:text-red-400">
              <AlertCircle className="w-4 h-4 mr-2" />
              {errors.password}
            </div>
          )}

          {/* Password Requirements */}
          <div className="mt-4 space-y-1">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Password requirements:</p>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <li className="flex items-center">
                <span
                  className={`w-1.5 h-1.5 rounded-full mr-2 ${password.length >= 8 ? "bg-green-500" : "bg-slate-300"}`}
                />
                At least 8 characters
              </li>
              <li className="flex items-center">
                <span
                  className={`w-1.5 h-1.5 rounded-full mr-2 ${/[A-Z]/.test(password) ? "bg-green-500" : "bg-slate-300"}`}
                />
                One uppercase letter
              </li>
              <li className="flex items-center">
                <span
                  className={`w-1.5 h-1.5 rounded-full mr-2 ${/[a-z]/.test(password) ? "bg-green-500" : "bg-slate-300"}`}
                />
                One lowercase letter
              </li>
              <li className="flex items-center">
                <span
                  className={`w-1.5 h-1.5 rounded-full mr-2 ${/[0-9]/.test(password) ? "bg-green-500" : "bg-slate-300"}`}
                />
                One number
              </li>
            </ul>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
        >
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </Button>
      </form>
    </Card>
  )
}
