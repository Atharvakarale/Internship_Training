export const selectAllTodos = (state) => state.todos.items

export const selectCompletedTodos = (state) => state.todos.items.filter((todo) => todo.completed)

export const selectIncompleteTodos = (state) => state.todos.items.filter((todo) => !todo.completed)

export const selectTodosByCategory = (state, category) => state.todos.items.filter((todo) => todo.category === category)

export const selectHighPriorityTodos = (state) =>
  state.todos.items.filter((todo) => todo.priority === "high" && !todo.completed)

export const selectOverdueTodos = (state) => {
  const now = new Date()
  return state.todos.items.filter((todo) => todo.dueDate && new Date(todo.dueDate) < now && !todo.completed)
}

export const selectTodosLoading = (state) => state.todos.loading

export const selectTodosError = (state) => state.todos.error

export const selectCategories = (state) => {
  const categories = new Set(state.todos.items.map((todo) => todo.category))
  return Array.from(categories)
}
