/**
 * Vite API handler for todo recommendations
 * This file will be served as /api/recommend in development via Vite proxy
 * For production, convert to serverless function or Express route
 */

import { generateRecommendations } from "../lib/recommender.js"

export default async function handler(req, res) {
  // Handle CORS
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")

  // Only accept POST requests
  if (req.method !== "POST" && req.method !== "OPTIONS") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  if (req.method === "OPTIONS") {
    return res.status(200).end()
  }

  try {
    const { todos } = req.body

    if (!todos || !Array.isArray(todos)) {
      return res.status(400).json({ error: "Invalid todos array" })
    }

    // Generate recommendations using hybrid engine
    const recommendations = generateRecommendations(todos, 6)

    return res.status(200).json({
      success: true,
      recommendations,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Recommendation error:", error)
    return res.status(500).json({
      error: "Failed to generate recommendations",
      message: error.message,
    })
  }
}
