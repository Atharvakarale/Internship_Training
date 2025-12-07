    import Navbar from './components/Navbar'
import Blog from './components/Blog'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Blog />
        <Pricing />
      </main>
      <Footer />
    </>
  )
}
