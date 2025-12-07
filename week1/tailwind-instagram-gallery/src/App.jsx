import { useState } from 'react'
import InstagramPost from './InstagramPost'

export default function App() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-black text-black dark:text-white">
        <button
          onClick={() => setDark(!dark)}
          className="mb-6 px-4 py-2 rounded bg-blue-500 text-white"
        >
          Toggle Dark Mode
        </button>

        <h1 className="text-2xl font-bold mb-6">Instagram Post Clone</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <InstagramPost />
          <InstagramPost />
          <InstagramPost />
        </div>
      </div>
    </div>
  )
}