import { generateRecommendations } from "@/app/lib/recommender"

export async function POST(request) {
  try {
    const { todos } = await request.json()

    if (!todos || !Array.isArray(todos)) {
      return Response.json({ error: "Invalid todos array" }, { status: 400 })
    }

    const recommendations = generateRecommendations(todos, 6)

    return Response.json({
      success: true,
      recommendations,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Recommendation error:", error)
    return Response.json(
      {
        error: "Failed to generate recommendations",
        message: error.message,
      },
      { status: 500 },
    )
  }
}
