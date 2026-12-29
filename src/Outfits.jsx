import { useEffect, useState } from 'react'
import { CATEGORIES } from './categories'
import { loadData, getPhoto, deleteOutfit } from './store'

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
            list.push({ id: o.id, pieces })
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

    if (open) {
        return (
            <>
                <div className="top">
                    <button onClick={close}>‹ All outfits</button>
                    <button onClick={() => setMenu(!menu)}>⋯</button>
                </div>
                {menu && <button className="add" onClick={remove}>Delete outfit</button>}
                <div className="grid">{open.pieces.map(image)}</div>
            </>
        )
    }

    return (
        <div className="grid">
            {outfits.map((o) => (
                <button key={o.id} className="collage" onClick={() => setOpenId(o.id)}>
                    {o.pieces.map(image)}
                </button>
            ))}
        </div>
    )
}