import {
  addTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
  setLoading,
  setError,
  clearError,
} from "@/app/features/todos/todoSlice"
import todoReducer from "@/app/features/todos/todoSlice"

describe("todoSlice", () => {
  const initialState = {
    items: [],
    loading: false,
    error: null,
  }

  it("should handle addTodo", () => {
    const action = addTodo({
      title: "Test Todo",
      category: "general",
      priority: "medium",
      dueDate: null,
    })

    const state = todoReducer(initialState, action)
    expect(state.items.length).toBe(1)
    expect(state.items[0].title).toBe("Test Todo")
    expect(state.items[0].completed).toBe(false)
  })

  it("should handle toggleTodo", () => {
    const stateWithTodo = todoReducer(
      initialState,
      addTodo({
        title: "Test",
        category: "general",
        priority: "medium",
        dueDate: null,
      }),
    )

    const todoId = stateWithTodo.items[0].id
    const action = toggleTodo(todoId)
    const newState = todoReducer(stateWithTodo, action)

    expect(newState.items[0].completed).toBe(true)
  })

  it("should handle deleteTodo", () => {
    const stateWithTodo = todoReducer(
      initialState,
      addTodo({
        title: "Test",
        category: "general",
        priority: "medium",
        dueDate: null,
      }),
    )

    const todoId = stateWithTodo.items[0].id
    const action = deleteTodo(todoId)
    const newState = todoReducer(stateWithTodo, action)

    expect(newState.items.length).toBe(0)
  })

  it("should handle updateTodo", () => {
    const stateWithTodo = todoReducer(
      initialState,
      addTodo({
        title: "Test",
        category: "general",
        priority: "medium",
        dueDate: null,
      }),
    )

    const todoId = stateWithTodo.items[0].id
    const action = updateTodo({
      id: todoId,
      updates: { title: "Updated", priority: "high" },
    })
    const newState = todoReducer(stateWithTodo, action)

    expect(newState.items[0].title).toBe("Updated")
    expect(newState.items[0].priority).toBe("high")
  })

  it("should handle setLoading", () => {
    const action = setLoading(true)
    const state = todoReducer(initialState, action)

    expect(state.loading).toBe(true)
  })

  it("should handle setError and clearError", () => {
    const errorAction = setError("Test error")
    const state = todoReducer(initialState, errorAction)

    expect(state.error).toBe("Test error")

    const clearAction = clearError()
    const clearedState = todoReducer(state, clearAction)

    expect(clearedState.error).toBeNull()
  })
})
