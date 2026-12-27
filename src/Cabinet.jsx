import { useEffect, useState } from 'react'
import { loadData, addPhoto, getPhoto } from './store'
import Tag from './Tag'

export default function Cabinet() {
    const [items, setItems] = useState([])
    const [busy, setBusy] = useState('')
    const [tagging, setTagging] = useState(null)

    const refresh = async () => {
        const data = await loadData()
        const untagged = data.items.filter((i) => !i.category)
        const list = await Promise.all(
            untagged.map(async (i) => ({
                id: i.id,
                url: URL.createObjectURL(await getPhoto(i.id)),
            }))
        )
        setItems(list)
        return list
    }

    useEffect(() => {
        refresh()
    }, [])

    const pick = async (e) => {
        const input = e.target
        const files = [...input.files]
        for (const [n, file] of files.entries()) {
            setBusy(`Adding ${n + 1} of ${files.length}`)
            await addPhoto(file)
        }
        input.value = ''
        setBusy('')
        refresh()
    }

    const next = async () => {
        const list = await refresh()
        setTagging(list[0]?.id || null)
    }

    if (tagging) {
        return (
            <>
                <button onClick={() => setTagging(null)}>Cancel</button>
                <Tag key={tagging} id={tagging} onDone={next} />
            </>
        )
    }

    return (
        <>
            <label className="add">
                {busy || 'Add photos'}
                <input type="file" accept="image/*" multiple hidden onChange={pick} disabled={!!busy} />
            </label>
            <p>{items.length} to tag</p>
            <div className="grid">
                {items.map((i) => (
                    <img key={i.id} src={i.url} alt={i.id} onClick={() => setTagging(i.id)} />
                ))}
            </div>
        </>
    )
}