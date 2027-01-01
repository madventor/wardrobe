import { useEffect, useState } from 'react'
import { loadData, addPhoto, getPhoto, deleteItem } from './store'
import Tag from './Tag'
import { unzipSync } from 'fflate'

export default function Cabinet() {
    const [items, setItems] = useState([])
    const [busy, setBusy] = useState('')
    const [tagging, setTagging] = useState(null)
    const [menu, setMenu] = useState(false)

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

    const importZip = async (e) => {
        const input = e.target
        const zip = input.files[0]
        input.value = ''
        if (!zip) return
        setBusy('Opening ZIP...')
        try {
            const files = unzipSync(new Uint8Array(await zip.arrayBuffer()), {
                filter: (f) => /\.(jpe?g|png)$/i.test(f.name) &&
                    !f.name.includes('__MACOSX') && !f.name.split('/').pop().startsWith('._'),
            })
            const names = Object.keys(files).sort()
            let failed = 0
            for (const [n, name] of names.entries()) {
                setBusy(`Adding ${n + 1} of ${names.length}`)
                try {
                    await addPhoto(new Blob([files[name]]))
                } catch {
                    failed++
                }
            }
            await refresh()
            window.alert(`Added ${names.length - failed}, failed ${failed}`)
        } catch {
            window.alert('Could not open this ZIP')
        }
        setBusy('')
    }

    const next = async () => {
        const list = await refresh()
        setTagging(list[0]?.id || null)
    }

    const remove = async () => {
        if (!window.confirm('Delete this photo?')) return
        await deleteItem(tagging)
        setMenu(false)
        await next()
    }

    if (tagging) {
        return (
            <>
                <div className="top">
                    <button onClick={() => { setTagging(null); setMenu(false) }}>Cancel</button>
                    <button onClick={() => setMenu(!menu)}>⋯</button>
                </div>
                {menu && <button className="add" onClick={remove}>Delete</button>}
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
            <label className="add">
                Import ZIP
                <input type="file" accept=".zip" hidden onChange={importZip} disabled={!!busy} />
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