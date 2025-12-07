/**
 * Serverless API endpoint for todo recommendations
 * POST /api/recommend
 */

import { generateRecommendations } from "../src/lib/recommender.js"

export default function handler(req, res) {
  // Only accept POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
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
