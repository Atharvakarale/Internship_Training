import { configureStore } from "@reduxjs/toolkit"
import todoReducer from "../features/todos/todoSlice"
import counterReducer from "../features/counter/counterSlice"
import { loadFromLocalStorage, saveToLocalStorage } from "./persistence"

const preloadedState = loadFromLocalStorage()

const store = configureStore({
  reducer: {
    todos: todoReducer,
    counter: counterReducer,
  },
  preloadedState,
})

store.subscribe(() => {
  saveToLocalStorage(store.getState())
})

export default store
