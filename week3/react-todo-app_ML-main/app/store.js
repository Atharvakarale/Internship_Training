import { configureStore } from "@reduxjs/toolkit"
import todoReducer from "@/app/features/todos/todoSlice"
import counterReducer from "@/app/features/counter/counterSlice"
import { loadFromLocalStorage, saveToLocalStorage } from "@/app/store/persistence"

const preloadedState = loadFromLocalStorage()

const store = configureStore({
  reducer: {
    todos: todoReducer,
    counter: counterReducer,
  },
  preloadedState,
})

if (typeof window !== "undefined") {
  store.subscribe(() => {
    saveToLocalStorage(store.getState())
  })
}

export default store
