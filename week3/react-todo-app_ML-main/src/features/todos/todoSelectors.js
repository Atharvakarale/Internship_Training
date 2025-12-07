// Select all todos
export const selectAllTodos = (state) => state.todos.items

// Select completed todos
export const selectCompletedTodos = (state) => state.todos.items.filter((todo) => todo.completed)

// Select incomplete todos
export const selectIncompleteTodos = (state) => state.todos.items.filter((todo) => !todo.completed)

// Select todos by category
export const selectTodosByCategory = (state, category) => state.todos.items.filter((todo) => todo.category === category)

// Select high priority todos
export const selectHighPriorityTodos = (state) =>
  state.todos.items.filter((todo) => todo.priority === "high" && !todo.completed)

// Select overdue todos
export const selectOverdueTodos = (state) => {
  const now = new Date()
  return state.todos.items.filter((todo) => todo.dueDate && new Date(todo.dueDate) < now && !todo.completed)
}

// Select loading state
export const selectTodosLoading = (state) => state.todos.loading

// Select error state
export const selectTodosError = (state) => state.todos.error

// Select categories from todos
export const selectCategories = (state) => {
  const categories = new Set(state.todos.items.map((todo) => todo.category))
  return Array.from(categories)
}
