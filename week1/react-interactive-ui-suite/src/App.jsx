import Quiz from './Quiz'
import Accordion from './Accordion'
import Carousel from './Carousel'
import Search from './Search'

export default function App() {
  return (
    <div className="app">
      <h1>Interactive UI Components</h1>

      <div className="section">
        <h2>Quiz App</h2>
        <Quiz />
      </div>

      <div className="section">
        <h2>Accordion</h2>
        <Accordion />
      </div>

      <div className="section">
        <h2>Image Carousel</h2>
        <Carousel />
      </div>

      <div className="section">
        <h2>Real-time Search</h2>
        <Search />
      </div>
    </div>
  )
}
