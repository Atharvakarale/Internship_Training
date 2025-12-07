
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, toggleTodo, deleteTodo } from './store'

export default function Todo() {
  const [text, setText] = useState('')
  const todos = useSelector(s => s.todos)
  const dispatch = useDispatch()

  return (
    <div>
      <h2>Todo App</h2>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => { dispatch(addTodo(text)); setText('') }}>Add</button>

      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <span
              style={{ textDecoration: t.done ? 'line-through' : 'none', cursor:'pointer' }}
              onClick={() => dispatch(toggleTodo(t.id))}
            >
              {t.text}
            </span>
            <button onClick={() => dispatch(deleteTodo(t.id))}>X</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
