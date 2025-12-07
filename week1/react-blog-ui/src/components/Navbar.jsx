import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <h2 className="logo">MyBlog</h2>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <nav className={`nav-links ${open ? 'show' : ''}`}>
        <a href="#">Home</a>
        <a href="#">Blogs</a>
        <a href="#">Pricing</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  )
}
