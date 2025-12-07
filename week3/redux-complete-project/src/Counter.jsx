
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from './store'

export default function Counter() {
  const value = useSelector(s => s.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <h2>Counter: {value}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  )
}
