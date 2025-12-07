import { useState } from 'react'

const ITEMS = [
  { title: 'What is React?', content: 'A JavaScript UI library' },
  { title: 'Why React?', content: 'Component-based architecture' },
  { title: 'Hooks?', content: 'Functions for state & lifecycle' }
]

export default function Accordion() {
  const [open, setOpen] = useState(null)

  return (
    <div className="card">
      {ITEMS.map((item, i) => (
        <div key={i}>
          <h4 onClick={() => setOpen(open === i ? null : i)}>
            {item.title}
          </h4>
          {open === i && <p>{item.content}</p>}
        </div>
      ))}
    </div>
  )
}
