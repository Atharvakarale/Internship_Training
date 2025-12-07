import Counter from './Counter'
import Tabs from './Tabs'
import CustomMethods from './CustomMethods'

export default function App() {
  return (
    <div className="app">
      <h1>JavaScript Basics – Mini Projects</h1>

      <section>
        <h2>1. Custom map() & reduce()</h2>
        <CustomMethods />
      </section>

      <section>
        <h2>2. Counter App</h2>
        <Counter />
      </section>

      <section>
        <h2>3. Tab Switcher</h2>
        <Tabs />
      </section>
    </div>
  )
}
