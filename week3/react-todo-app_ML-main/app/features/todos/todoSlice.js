import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  items: [],
  loading: false,
  error: null,
}

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        title: action.payload.title,
        category: action.payload.category || "general",
        priority: action.payload.priority || "medium",
        dueDate: action.payload.dueDate || null,
        completed: false,
        createdAt: new Date().toISOString(),
      }
      state.items.push(newTodo)
    },

    updateTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload.id)
      if (todo) {
        Object.assign(todo, action.payload.updates)
      }
    },

    toggleTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },

    deleteTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },

    setLoading: (state, action) => {
      state.loading = action.payload
    },

    setError: (state, action) => {
      state.error = action.payload
    },

    clearError: (state) => {
      state.error = null
    },
  },
})

export const { addTodo, updateTodo, toggleTodo, deleteTodo, setLoading, setError, clearError } = todoSlice.actions

export default todoSlice.reducer
