
import { Provider } from 'react-redux'
import { store } from './store'
import Counter from './Counter'
import Todo from './Todo'

export default function App() {
  return (
    <Provider store={store}>
      <h1>Redux Toolkit Demo</h1>
      <Counter />
      <Todo />
    </Provider>
  )
}
