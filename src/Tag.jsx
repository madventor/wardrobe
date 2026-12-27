import { useEffect, useState } from 'react'
import { CATEGORIES } from './categories'
import { loadData, getPhoto, tagItem } from './store'

// Temporary colours until you send your list
const COLOURS = {
    black: '#111', white: '#fff', neutral: '#d8c8ae', blue: '#3b6ea8',
    green: '#4f7d5a', red: '#b8332f', pink: '#e8a0b4', yellow: '#e6c34a',
    purple: '#7a5a96', metallic: '#b8b8b8',
    multi: 'conic-gradient(red, yellow, green, blue, red)',
}

function Chips({ label, options, value, onChange, dots }) {
    return (
        <div className="chips">
            <p>{label}</p>
            {options.map((o) => (
                <button key={o} className={o === value ? 'on' : ''} onClick={() => onChange(o)}>
                    {dots && <i style={{ background: dots[o] }} />}
                    {o}
                </button>
            ))}
        </div>
    )
}

export default function Tag({ id, onDone }) {
    const [url, setUrl] = useState('')
    const [brands, setBrands] = useState([])
    const [category, setCategory] = useState('')
    const [tags, setTags] = useState({})

    useEffect(() => {
        getPhoto(id).then((blob) => setUrl(URL.createObjectURL(blob)))
        loadData().then((d) => {
            setBrands([...new Set(d.items.map((i) => i.tags.brand).filter(Boolean))])
            const item = d.items.find((i) => i.id === id)
            if (item?.category) {
                setCategory(CATEGORIES.find((c) => c.id === item.category).name)
                setTags(item.tags)
            }
        })
    }, [id])

    const cat = CATEGORIES.find((c) => c.name === category)
    const set = (key) => (value) => setTags({ ...tags, [key]: value })
    const ready = cat && tags.colour && (!cat.types.length || tags.type)

    const save = async () => {
        const brand = tags.brand?.trim()
        await tagItem(id, cat.id, { ...tags, brand })
        onDone()
    }

    return (
        <div className="tag">
            {url && <img src={url} alt={id} />}
            <Chips label="Category" options={CATEGORIES.map((c) => c.name)} value={category}
                onChange={(v) => { setCategory(v); setTags({}) }} />
            {cat && (
                <>
                    {cat.types.length > 0 && (
                        <Chips label="Type" options={cat.types} value={tags.type} onChange={set('type')} />
                    )}
                    <Chips label="Colour" options={Object.keys(COLOURS)} dots={COLOURS}
                        value={tags.colour} onChange={set('colour')} />
                    {Object.entries(cat.filters).map(([key, options]) => (
                        <Chips key={key} label={key} options={options} value={tags[key]} onChange={set(key)} />
                    ))}
                    <Chips label="Brand" options={brands} value={tags.brand} onChange={set('brand')} />
                    <input placeholder="New brand" value={tags.brand || ''}
                        onChange={(e) => set('brand')(e.target.value)} />
                </>
            )}
            <button className="add" disabled={!ready} onClick={save}>Save</button>
        </div>
    )
}