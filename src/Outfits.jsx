import { useEffect, useState } from 'react'
import { CATEGORIES } from './categories'
import { loadData, getPhoto, deleteOutfit, renameOutfit } from './store'

export default function Outfits() {
    const [outfits, setOutfits] = useState(null)
    const [openId, setOpenId] = useState(null)
    const [menu, setMenu] = useState(false)

    const refresh = async () => {
        const data = await loadData()
        const urls = {}
        const toPiece = async (slot, n) => {
            const { itemId, category } = slot
            if (itemId && !urls[itemId]) urls[itemId] = URL.createObjectURL(await getPhoto(itemId))
            const icon = CATEGORIES.find((c) => c.id === category).icon
            return { key: n, url: itemId ? urls[itemId] : icon, empty: !itemId }
        }
        const list = []
        for (const o of data.outfits || []) {
            const pieces = []
            for (const [n, slot] of o.slots.entries()) pieces.push(await toPiece(slot, n))
            list.push({ id: o.id, name: o.name || 'Untitled', pieces })
        }
        setOutfits(list.reverse()) // newest first
    }

    useEffect(() => {
        refresh()
    }, [])

    if (!outfits) return <p>Loading...</p>
    if (!outfits.length) return <p>No outfits yet. Make one in Dress Me.</p>

    const open = outfits.find((o) => o.id === openId)
    const image = (p) => <img key={p.key} className={p.empty ? 'none' : ''} src={p.url} alt="" />

    const close = () => {
        setOpenId(null)
        setMenu(false)
    }

    const remove = async () => {
        if (!window.confirm('Delete this outfit? The clothes stay.')) return
        await deleteOutfit(open.id)
        close()
        refresh()
    }

    const rename = async () => {
        const name = window.prompt('Outfit name', open.name)
        if (!name) return
        await renameOutfit(open.id, name)
        setMenu(false)
        refresh()
    }

    if (open) {
        return (
            <>
                <div className="top">
                    <button onClick={close}>‹ All outfits</button>
                    <button onClick={() => setMenu(!menu)}>⋯</button>
                </div>
                {menu && (
                    <>
                        <button className="add" onClick={rename}>Rename</button>
                        <button className="add" onClick={remove}>Delete outfit</button>
                    </>
                )}
                <h2>{open.name}</h2>
                <div className="grid">{open.pieces.map(image)}</div>
            </>
        )
    }

    return (
        <div className="grid">
            {outfits.map((o) => (
                <div key={o.id} style={{ textAlign: 'center' }}>
                    <button className="collage" style={{ width: '100%' }} onClick={() => setOpenId(o.id)}>
                        {[0, 1, 2, 3].map((n) => {
                            const p = [...o.pieces].sort((a, b) => a.empty - b.empty)[n]
                            return <span key={n} className="cell">{p && image(p)}</span>
                        })}
                    </button>
                    <p>{o.name}</p>
                </div>
            ))}
        </div>
    )
}