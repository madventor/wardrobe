import { useEffect, useState } from 'react'
import { CATEGORIES } from './categories'
import { loadData } from './store'
import homeImage from './assets/home.jpg'

export default function Home({ onJustIn, onOpen }) {
    const [waiting, setWaiting] = useState(0)

    useEffect(() => {
        loadData().then((data) =>
            setWaiting(data.items.filter((i) => !i.category).length))
    }, [])

    return (
        <>
            <header className="top home-top">
                <h1>My Closet</h1>
                <button className="plus" onClick={onJustIn}>+</button>
            </header>

            <img className="hero" src={homeImage} alt="" />

            {waiting > 0 && (
                <button className="justin" onClick={onJustIn}>
                    Just In: {waiting} to tag ›
                </button>
            )}

            <div className="tiles">
                {CATEGORIES.map((c) => (
                    <button key={c.id} className="tile" onClick={() => onOpen(c.id)}>
                        <img src={c.icon} alt={c.name} />
                        {c.name}
                    </button>
                ))}
            </div>
        </>
    )
}