import { useEffect, useState } from 'react'
import { loadData, getPhoto, deleteItem } from './store'
import Tag from './Tag'

export default function Category({ category }) {
    const [items, setItems] = useState([])
    const [openId, setOpenId] = useState(null)
    const [editing, setEditing] = useState(false)
    const [menu, setMenu] = useState(false)

    const refresh = async () => {
        const data = await loadData()
        const mine = data.items.filter((i) => i.category === category)
        setItems(
            await Promise.all(
                mine.map(async (i) => ({ ...i, url: URL.createObjectURL(await getPhoto(i.id)) }))
            )
        )
    }

    useEffect(() => {
        refresh()
    }, [category])

    const item = items.find((i) => i.id === openId)

    const remove = async () => {
        if (!window.confirm('Delete this item?')) return
        await deleteItem(item.id)
        setOpenId(null)
        refresh()
    }

    if (item && editing) {
        const done = () => {
            setEditing(false)
            refresh()
        }
        return (
            <>
                <button onClick={() => setEditing(false)}>Cancel</button>
                <Tag id={item.id} onDone={done} />
            </>
        )
    }

    if (item) {
        return (
            <div className="tag">
                <div className="top">
                    <button onClick={() => { setOpenId(null); setMenu(false) }}>‹ All items</button>
                    <button onClick={() => setMenu(!menu)}>⋯</button>
                </div>
                {menu && (
                    <div className="chips" style={{ justifyContent: 'flex-end' }}>
                        <button onClick={() => { setMenu(false); setEditing(true) }}>Edit</button>
                        <button onClick={remove}>Delete</button>
                    </div>
                )}
                <img src={item.url} alt={item.id} />
                {Object.entries(item.tags)
                    .filter(([, value]) => value)
                    .map(([key, value]) => (
                        <p key={key}>{key}: {value}</p>
                    ))}
            </div>
        )
    }
    if (!items.length) return <p>Nothing here yet</p>

    return (
        <div className="grid">
            {items.map((i) => (
                <img key={i.id} src={i.url} alt={i.id} onClick={() => setOpenId(i.id)} />
            ))}
        </div>
    )
}