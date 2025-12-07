import React, { useState, useMemo } from 'react'
import './App.css'

const IMAGES = [
  {
    id: 1,
    title: 'Forest Path',
    category: 'Nature',
    src: 'https://images.pexels.com/photos/4827/nature-forest-trees-fog.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 2,
    title: 'Mountain Lake',
    category: 'Nature',
    src: 'https://images.pexels.com/photos/355241/pexels-photo-355241.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 3,
    title: 'City Skyline',
    category: 'City',
    src: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 4,
    title: 'Night Street',
    category: 'City',
    src: 'https://images.pexels.com/photos/220067/pexels-photo-220067.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 5,
    title: 'Beach Sunrise',
    category: 'Travel',
    src: 'https://images.pexels.com/photos/189349/pexels-photo-189349.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 6,
    title: 'Desert Dunes',
    category: 'Travel',
    src: 'https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 7,
    title: 'Snowy Mountain',
    category: 'Nature',
    src: 'https://images.pexels.com/photos/547114/pexels-photo-547114.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 8,
    title: 'Old Town',
    category: 'City',
    src: 'https://images.pexels.com/photos/672532/pexels-photo-672532.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 9,
    title: 'Island Cliff',
    category: 'Travel',
    src: 'https://images.pexels.com/photos/2440078/pexels-photo-2440078.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
]

const FILTERS = ['All', 'Nature', 'City', 'Travel']

export default function App() {
  const [theme, setTheme] = useState('light')
  const [activeFilter, setActiveFilter] = useState('All')

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  const filteredImages = useMemo(() => {
    if (activeFilter === 'All') return IMAGES
    return IMAGES.filter(img => img.category === activeFilter)
  }, [activeFilter])

  return (
    <div className={`app ${theme === 'dark' ? 'app--dark' : ''}`}>
      <header className="app__header">
        <div>
          <h1 className="app__title">Image Grid Gallery</h1>
          <p className="app__subtitle">
            Responsive 3-column layout with light/dark theme
          </p>
        </div>

        <button className="btn btn--primary" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
        </button>
      </header>

      <section className="controls">
        <h2 className="controls__title">Filter by category</h2>
        <div className="controls__buttons">
          {FILTERS.map(filter => (
            <button
              key={filter}
              className={`btn btn--ghost ${
                activeFilter === filter ? 'btn--active' : ''
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <main className="gallery">
        {filteredImages.map(image => (
          <article key={image.id} className="card">
            <div className="card__image-wrapper">
              <img
                src={image.src}
                alt={image.title}
                className="card__image"
              />
            </div>
            <div className="card__body">
              <span className="card__badge">{image.category}</span>
              <h3 className="card__title">{image.title}</h3>
              <button className="btn btn--outline">View details</button>
            </div>
          </article>
        ))}
      </main>

      <footer className="app__footer">
        <small>
          Built with React + Vite · Resize window to test responsiveness
        </small>
      </footer>
    </div>
  )
}
