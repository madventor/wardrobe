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
import { HouseHeart, ScanSearch, Shirt, Wardrobe, Settings as SettingsIcon } from 'lucide-react'

const TABS = [
  { id: 'home', label: 'Home', Icon: HouseHeart },
  { id: 'search', label: 'Search', Icon: ScanSearch },
  { id: 'dress', label: 'Dress Me', Icon: Shirt },
  { id: 'outfits', label: 'Outfits', Icon: Wardrobe },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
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
            key={t.id} aria-label={t.label}
            className={t.id === tab ? 'active' : ''}
            onClick={() => go(t.id)}
          >
            <t.Icon />            
          </button>
        ))}
      </nav>
    </div>
  )
}