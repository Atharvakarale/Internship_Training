/**
 * Hybrid Recommendation Engine
 * Combines rule-based logic with lightweight ML-like scoring
 */

// Simple TF-IDF based text similarity
function calculateTextSimilarity(text1, text2) {
  const words1 = text1.toLowerCase().split(/\s+/)
  const words2 = text2.toLowerCase().split(/\s+/)

  const commonWords = words1.filter((word) => words2.includes(word))
  const similarity = commonWords.length / Math.max(words1.length, words2.length)

  return similarity
}

// Calculate priority score
function getPriorityScore(priority) {
  const scores = { high: 0.8, medium: 0.5, low: 0.2 }
  return scores[priority] || 0.5
}

// Calculate recency score (newer todos score higher)
function getRecencyScore(createdAt) {
  const daysSinceCreation = (Date.now() - new Date(createdAt)) / (1000 * 60 * 60 * 24)
  return Math.max(0.1, 1 - daysSinceCreation / 30) // Decay over 30 days
}

// Check if todo is overdue
function isOverdue(dueDate) {
  if (!dueDate) return false
  return new Date(dueDate) < new Date()
}

// Check if todo is due soon (within 3 days)
function isDueSoon(dueDate) {
  if (!dueDate) return false
  const now = new Date()
  const due = new Date(dueDate)
  const daysUntilDue = (due - now) / (1000 * 60 * 60 * 24)
  return daysUntilDue > 0 && daysUntilDue <= 3
}

// Generate recommendations
export function generateRecommendations(todos, limit = 5) {
  if (!todos || todos.length === 0) {
    return []
  }

  const incomplete = todos.filter((t) => !t.completed)

  // Calculate scores for all incomplete todos
  const scored = incomplete.map((todo) => {
    let score = 0
    const reason = []

    // Rule-based scoring
    const priorityScore = getPriorityScore(todo.priority)
    score += priorityScore * 0.3

    if (isOverdue(todo.dueDate)) {
      score += 0.4
      reason.push("Overdue")
    } else if (isDueSoon(todo.dueDate)) {
      score += 0.25
      reason.push("Due soon")
    }

    const recencyScore = getRecencyScore(todo.createdAt)
    score += recencyScore * 0.15

    // Boost incomplete items
    score += 0.15

    return {
      ...todo,
      score: Math.min(1, score),
      reason: reason.length > 0 ? reason.join(", ") : "Recommended task",
    }
  })

  // Sort by score and return top recommendations
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((rec) => ({
      id: rec.id,
      title: rec.title,
      category: rec.category,
      priority: rec.priority,
      dueDate: rec.dueDate,
      score: rec.score,
      reason: rec.reason,
    }))
}
