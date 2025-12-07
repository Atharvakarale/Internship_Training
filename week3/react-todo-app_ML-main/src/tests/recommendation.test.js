import { generateRecommendations } from "../lib/recommender"

describe("generateRecommendations", () => {
  const mockTodos = [
    {
      id: "1",
      title: "Buy groceries",
      category: "shopping",
      priority: "high",
      completed: false,
      dueDate: new Date(Date.now() - 86400000).toISOString(), // 1 day ago (overdue)
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    },
    {
      id: "2",
      title: "Complete project report",
      category: "work",
      priority: "high",
      completed: false,
      dueDate: new Date(Date.now() + 86400000).toISOString(), // 1 day from now
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    },
    {
      id: "3",
      title: "Call dentist",
      category: "personal",
      priority: "medium",
      completed: false,
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString(), // 1 week from now
      createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    },
    {
      id: "4",
      title: "Read a book",
      category: "personal",
      priority: "low",
      completed: false,
      dueDate: null,
      createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
    },
  ]

  it("should return empty array for empty todos", () => {
    const recommendations = generateRecommendations([])
    expect(recommendations).toEqual([])
  })

  it("should prioritize overdue todos", () => {
    const recommendations = generateRecommendations(mockTodos, 3)
    expect(recommendations.length).toBeGreaterThan(0)
    expect(recommendations[0].id).toBe("1") // overdue item should be first
  })

  it("should limit results", () => {
    const recommendations = generateRecommendations(mockTodos, 2)
    expect(recommendations.length).toBeLessThanOrEqual(2)
  })

  it("should not include completed todos", () => {
    const completedTodos = [
      ...mockTodos,
      {
        id: "5",
        title: "Completed task",
        category: "work",
        priority: "high",
        completed: true,
        dueDate: null,
        createdAt: new Date().toISOString(),
      },
    ]

    const recommendations = generateRecommendations(completedTodos)
    const completedInRecommendations = recommendations.some((r) => r.completed === true)
    expect(completedInRecommendations).toBe(false)
  })

  it("should calculate scores between 0 and 1", () => {
    const recommendations = generateRecommendations(mockTodos)
    recommendations.forEach((rec) => {
      expect(rec.score).toBeGreaterThanOrEqual(0)
      expect(rec.score).toBeLessThanOrEqual(1)
    })
  })
})
