import { useState } from 'react'

const ITEMS = ['React', 'Angular', 'Vue', 'Svelte', 'Next.js']

export default function Search() {
  const [query, setQuery] = useState('')

  return (
    <div className="card">
      <input
        placeholder="Search framework..."
        onChange={e => setQuery(e.target.value.toLowerCase())}
      />
      <ul>
        {ITEMS.filter(i => i.toLowerCase().includes(query)).map(i => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  )
}
