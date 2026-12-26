import { useState } from 'react'
import './App.css'
import Cabinet from './Cabinet'

const TABS = ['Wardrobe', 'Cabinet', 'Outfits', 'Settings']

export default function App() {
  const [tab, setTab] = useState('Wardrobe')

  return (
    <div className="app">
      <header>
        <h1>{tab}</h1>
      </header>
      <main>{tab === 'Cabinet' ? <Cabinet /> : 'Nothing here yet'}</main>
      <nav>
        {TABS.map((t) => (
          <button
            key={t}
            className={t === tab ? 'active' : ''}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </nav>
    </div>
  )
}