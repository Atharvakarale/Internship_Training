import { useState } from 'react'

const IMAGES = [
  'https://picsum.photos/400/200?1',
  'https://picsum.photos/400/200?2',
  'https://picsum.photos/400/200?3'
]

export default function Carousel() {
  const [i, setI] = useState(0)

  return (
    <div className="card carousel">
      <button onClick={() => setI((i - 1 + IMAGES.length) % IMAGES.length)}>◀</button>
      <img src={IMAGES[i]} width="400" />
      <button onClick={() => setI((i + 1) % IMAGES.length)}>▶</button>
    </div>
  )
}
