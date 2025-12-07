import { useState } from 'react'

const tabs = {
  Home: 'Welcome to Home tab',
  Profile: 'This is Profile content',
  Settings: 'Settings go here'
}

export default function Tabs() {
  const [active, setActive] = useState('Home')

  return (
    <div className="card">
      <div className="tabs">
        {Object.keys(tabs).map(tab => (
          <button
            key={tab}
            className={active === tab ? 'active' : ''}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <p className="tab-content">{tabs[active]}</p>
    </div>
  )
}
