import { useEffect, useState } from 'react'
import { CATEGORIES } from './categories'
import { loadData, addPhoto } from './store'

export default function Home({ onJustIn, onOpen }) {
    const [waiting, setWaiting] = useState(0)

    const refresh = async () => {
        const data = await loadData()
        setWaiting(data.items.filter((i) => !i.category).length)
    }

    useEffect(() => {
        refresh()
    }, [])

    const pick = async (e) => {
        const input = e.target
        for (const file of [...input.files]) await addPhoto(file)
        input.value = ''
        refresh()
    }

    return (
        <>
            <header className="top">
                <h1>Wardrobe</h1>
                <label className="plus">
                    +
                    <input type="file" accept="image/*" multiple hidden onChange={pick} />
                </label>
            </header>

            {waiting > 0 && (
                <button className="justin" onClick={onJustIn}>
                    Just In: {waiting} to tag ›
                </button>
            )}

            <div className="tiles">
                {CATEGORIES.map((c) => (
                    <button key={c.id} className="tile" onClick={() => onOpen(c.id)}>
                        <svg viewBox="0 0 24 24">
                            <path d={c.icon} />
                        </svg>
                        {c.name}
                    </button>
                ))}
            </div>
        </>
    )
}