import { useState } from 'react'
import './App.css'
import Home from './Home'
import Cabinet from './Cabinet'
import Category from './Category'
import { CATEGORIES } from './categories'
import Settings from './Settings'
import Search from './Search'
import DressMe from './DressMe'
import Outfits from './Outfits'

const TABS = [
  { id: 'home', label: 'Home', icon: 'M3 11l9-8 9 8M5 10v11h14V10' },
  { id: 'search', label: 'Search', icon: 'M4 11a7 7 0 1014 0 7 7 0 10-14 0M16 16l5 5' },
  { id: 'dress', label: 'Dress Me', icon: 'M12 9V8a2.5 2.5 0 10-2.5-2.5M12 9L3 17h18z' },
  { id: 'outfits', label: 'Outfits', icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { id: 'settings', label: 'Settings', icon: 'M4 7h16M4 17h16M9 4v6M15 14v6' },
]

export default function App() {
  const [tab, setTab] = useState('home')
  const [page, setPage] = useState(null) // 'justin' or a category id

  const go = (id) => {
    setTab(id)
    setPage(null)
  }

  const title =
    page === 'justin'
      ? 'Just In'
      : CATEGORIES.find((c) => c.id === page)?.name ||
      TABS.find((t) => t.id === tab).label

  return (
    <div className="app">
      {tab === 'home' && !page ? (
        <Home onJustIn={() => setPage('justin')} onOpen={setPage} />
      ) : (
        <>
          <header className="top">
            {page && <button onClick={() => setPage(null)}>‹ Back</button>}
            <h1>{title}</h1>
          </header>
            {page === 'justin' ? (
              <Cabinet />
            ) : page ? (
              <Category category={page} />
            ) : tab === 'search' ? (
              <Search />
            ) : tab === 'dress' ? (
              <DressMe />
            ) : tab === 'outfits' ? (
              <Outfits />
            ) : tab === 'settings' ? (
              <Settings />
            ) : (
              <p>Nothing here yet</p>
            )}
        </>
      )}

      <nav>
        {TABS.map((t) => (
          <button
            key={t.id}
            className={t.id === tab ? 'active' : ''}
            onClick={() => go(t.id)}
          >
            <svg viewBox="0 0 24 24">
              <path d={t.icon} />
            </svg>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}