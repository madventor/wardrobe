import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, COLOURS } from './categories'
import { loadData, getPhoto, saveOutfit } from './store'

let draft = [] // keeps the unsaved outfit when you switch tabs
let draftName = ''
const find = (id) => CATEGORIES.find((c) => c.id === id)
const ORDER = ['outerwear', 'tops', 'dresses', 'bottoms', 'shoes', 'bags', 'accessories', 'essentials']

function Row({ slot, items, onChange, onRemove }) {
    const ref = useRef()
    const [open, setOpen] = useState(false)
    const cat = find(slot.category)
    const mine = items.filter((i) => i.category === cat.id)
    const shown = mine.filter((i) =>
        Object.entries(slot.filters).every(([k, v]) => !v || i.tags[k] === v))
    const cards = [null, ...shown] // null = empty
    const active = Object.values(slot.filters).some(Boolean)

    useEffect(() => {
        const index = cards.findIndex((c) => (c?.id ?? null) === slot.itemId)
        if (index < 0) onChange({ itemId: null })
        ref.current.scrollLeft = Math.max(index, 0) * ref.current.firstChild.offsetWidth
    }, [JSON.stringify(slot.filters)])

    const scroll = () => {
        const el = ref.current
        const card = cards[Math.round(el.scrollLeft / el.firstChild.offsetWidth)]
        const itemId = card?.id ?? null
        if (itemId !== slot.itemId) onChange({ itemId })
    }

    const toggle = (key, value) =>
        onChange({ filters: { ...slot.filters, [key]: slot.filters[key] === value ? '' : value } })

    return (
        <section>
            <div className="row-head">
                <button className="name" onClick={() => setOpen(true)}>
                    {cat.name} ⌄ {active && '•'}
                </button>
                <button onClick={onRemove}>✕</button>
            </div>

            <div className="swipe" ref={ref} onScroll={scroll}>
                {cards.map((c) => (
                    <div key={c?.id ?? 'none'}>
                        <img className={c ? '' : 'none'} src={c ? c.url : cat.icon} alt={cat.name} />
                    </div>
                ))}
            </div>

            {open && (
                <div className="sheet">
                    <h2>{cat.name}</h2>
                    {['type', 'colour', 'brand', ...Object.keys(cat.filters)].map((key) => {
                        const options = [...new Set(mine.map((i) => i.tags[key]).filter(Boolean))]
                        if (key === 'colour') options.sort((a, b) =>
                            Object.keys(COLOURS).indexOf(a) - Object.keys(COLOURS).indexOf(b))
                        return (
                            <div className="chips" key={key}>
                                <p>{key}</p>
                                {options.map((o) => (
                                    <button key={o} className={slot.filters[key] === o ? 'on' : ''}
                                        onClick={() => toggle(key, o)}>
                                        {key === 'colour' && <i style={{ background: COLOURS[o] }} />}
                                        {o}
                                    </button>
                                ))}
                            </div>
                        )
                    })}
                    <p>{shown.length} items</p>
                    <button className="add" onClick={() => onChange({ filters: {} })}>Clear</button>
                    <button className="add" onClick={() => setOpen(false)}>Done</button>
                </div>
            )}
        </section>
    )
}

export default function DressMe() {
    const [items, setItems] = useState(null)
    const [slots, setSlots] = useState(draft)
    const [chosen, setChosen] = useState([])
    const [adding, setAdding] = useState(false)
    const [status, setStatus] = useState('')
    const [name, setName] = useState(draftName)
    useEffect(() => { draftName = name }, [name])

    useEffect(() => {
        loadData().then(async (d) => setItems(await Promise.all(
            d.items.filter((i) => i.category).map(async (i) => (
                { ...i, url: URL.createObjectURL(await getPhoto(i.id)) })))))
    }, [])

    useEffect(() => { draft = slots }, [slots])

    if (!items) return <p>Loading...</p>

    const start = () => {
        const added = chosen.map((category) => (
            { key: category + Date.now(), category, itemId: null, filters: {} }))
        setSlots([...slots, ...added].sort(
            (a, b) => ORDER.indexOf(a.category) - ORDER.indexOf(b.category)))
        setChosen([])
        setAdding(false)
        setStatus('')
    }

    if (!slots.length || adding) {
        return (
            <>
                <div className="chips">
                    <p>What are you wearing?</p>
                    {ORDER.map(find).map((c) => (
                        <button key={c.id} className={chosen.includes(c.id) ? 'on' : ''}
                            onClick={() => setChosen(chosen.includes(c.id)
                                ? chosen.filter((x) => x !== c.id) : [...chosen, c.id])}>
                            {c.name}
                        </button>
                    ))}
                </div>
                <button className="add" disabled={!chosen.length} onClick={start}>
                    {adding ? 'Add' : 'Start'}
                </button>
                {adding && <button className="add" onClick={() => setAdding(false)}>Cancel</button>}
                <p>{status}</p>
            </>
        )
    }

    const save = async () => {
        await saveOutfit(slots.map(({ category, itemId }) => ({ category, itemId })), name)
        setName('')
        setSlots([])
        setStatus('Outfit saved')
    }

    return (
        <>
            {slots.map((slot) => (
                <Row key={slot.key} slot={slot} items={items}
                    onChange={(patch) => setSlots((all) =>
                        all.map((s) => (s.key === slot.key ? { ...s, ...patch } : s)))}
                    onRemove={() => setSlots((all) => all.filter((s) => s.key !== slot.key))} />
            ))}
            <button className="add" onClick={() => setAdding(true)}>+ Add</button>
            <div className="tag" style={{ marginBottom: 12 }}>
                <input placeholder="Name this outfit" value={name}
                    onChange={(e) => setName(e.target.value)} />
            </div>
            <button className="add" disabled={!name.trim() || !slots.some((s) => s.itemId)}
                onClick={save}>Save outfit</button>
            <button className="add" onClick={() => { setSlots([]); setName('') }}>Reset</button>
        </>
    )
}