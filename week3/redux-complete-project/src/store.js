
import { configureStore, createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value++ },
    decrement: (state) => { state.value-- },
    reset: (state) => { state.value = 0 }
  }
});

const loadTodos = () => {
  try {
    const x = localStorage.getItem('todos');
    return x ? JSON.parse(x) : [];
  } catch { return []; }
}

const todoSlice = createSlice({
  name: 'todos',
  initialState: loadTodos(),
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, done: false });
      localStorage.setItem('todos', JSON.stringify(state));
    },
    toggleTodo: (state, action) => {
      const t = state.find(x => x.id === action.payload);
      if (t) t.done = !t.done;
      localStorage.setItem('todos', JSON.stringify(state));
    },
    deleteTodo: (state, action) => {
      const ns = state.filter(x => x.id !== action.payload);
      localStorage.setItem('todos', JSON.stringify(ns));
      return ns;
    }
  }
});

export const { increment, decrement, reset } = counterSlice.actions;
export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    todos: todoSlice.reducer
  }
});
