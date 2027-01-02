import { useEffect, useState } from 'react'
import { CATEGORIES, COLOURS } from './categories'
import { loadData, getPhoto } from './store'

export default function Search() {
    const [items, setItems] = useState([])
    const [picked, setPicked] = useState({})
    const [open, setOpen] = useState(null)

    useEffect(() => {
        loadData().then(async (d) => {
            const tagged = d.items.filter((i) => i.category)
            setItems(
                await Promise.all(
                    tagged.map(async (i) => ({
                        id: i.id,
                        values: { ...i.tags, category: CATEGORIES.find((c) => c.id === i.category).name },
                        url: URL.createObjectURL(await getPhoto(i.id)),
                    }))
                )
            )
        })
    }, [])

    const cat = CATEGORIES.find((c) => c.name === picked.category)
    const keys = ['category', 'type', 'colour', 'brand', ...Object.keys(cat?.filters || {})]

    const toggle = (key, value) => {
        const next = key === 'category' ? {} : { ...picked }
        if (picked[key] === value) delete next[key]
        else next[key] = value
        setPicked(next)
    }

    const results = items.filter((i) =>
        Object.entries(picked).every(([key, value]) => i.values[key] === value)
    )

    return (
        <>
            {keys.map((key) => {
                const options = [...new Set(items
                    .filter((i) => key === 'category' || !cat || i.values.category === cat.name)
                    .map((i) => i.values[key])
                    .filter(Boolean))]
                if (key === 'colour') options.sort((a, b) =>
                    Object.keys(COLOURS).indexOf(a) - Object.keys(COLOURS).indexOf(b))
                return (
                    <div className="chips" key={key}>
                        <p>{key}</p>
                        {options.map((o) => (
                            <button key={o} className={picked[key] === o ? 'on' : ''} onClick={() => toggle(key, o)}>
                                {key === 'colour' && <i style={{ background: COLOURS[o] }} />}
                                {o}
                            </button>
                        ))}
                    </div>
                )
            })}
            <p>{results.length} items</p>
            <div className="grid">
                {results.map((i) => (
                    <img key={i.id} src={i.url} alt={i.id} onClick={() => setOpen(i)} />
                ))}
            </div>
            {open && (
                <div className="sheet tag">
                    <div className="top">
                        <button onClick={() => setOpen(null)}>‹ Back</button>
                    </div>
                    <img src={open.url} alt={open.id} />
                    {Object.entries(open.values)
                        .filter(([, value]) => value)
                        .map(([key, value]) => (
                            <p key={key}>{key}: {value}</p>
                        ))}
                </div>
            )}
        </>
    )
}