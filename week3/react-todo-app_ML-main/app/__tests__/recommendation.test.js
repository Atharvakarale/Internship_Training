import { generateRecommendations } from "@/app/lib/recommender"

describe("generateRecommendations", () => {
  const mockTodos = [
    {
      id: "1",
      title: "Buy groceries",
      category: "shopping",
      priority: "high",
      completed: false,
      dueDate: new Date(Date.now() - 86400000).toISOString(),
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    },
    {
      id: "2",
      title: "Complete project report",
      category: "work",
      priority: "high",
      completed: false,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    },
  ]

  it("should return empty array for empty todos", () => {
    const recommendations = generateRecommendations([])
    expect(recommendations).toEqual([])
  })

  it("should prioritize overdue todos", () => {
    const recommendations = generateRecommendations(mockTodos, 3)
    expect(recommendations.length).toBeGreaterThan(0)
    expect(recommendations[0].id).toBe("1")
  })

  it("should limit results", () => {
    const recommendations = generateRecommendations(mockTodos, 1)
    expect(recommendations.length).toBeLessThanOrEqual(1)
  })
})
