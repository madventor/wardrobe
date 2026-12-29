import { get, set, del, keys } from 'idb-keyval'
import { zipSync, unzipSync, strToU8, strFromU8 } from 'fflate'
import { loadData } from './store'

export async function makeBackup() {
    const data = await loadData()
    const files = { 'data.json': strToU8(JSON.stringify(data)) }

    for (const { id } of data.items) {
        const blob = await get(id + '.jpg') // internal name only
        if (!blob) continue
        const ext = blob.type === 'image/png' ? 'png' : 'jpg'
        files[`photos/${id}.${ext}`] = [new Uint8Array(await blob.arrayBuffer()), { level: 0 }]
    }

    const date = new Date().toLocaleDateString('en-CA')
    return new File([zipSync(files)], `wardrobe-full-${date}.zip`, {
        type: 'application/zip',
    })
}

export async function restoreBackup(file) {
    const files = unzipSync(new Uint8Array(await file.arrayBuffer()))
    if (!files['data.json']) throw new Error('This is not a wardrobe backup')

    const data = JSON.parse(strFromU8(files['data.json']))
    const png = (id) => files[`photos/${id}.png`]
    const jpg = (id) => files[`photos/${id}.jpg`]
    const missing = data.items.filter((i) => !png(i.id) && !jpg(i.id))
    if (missing.length) throw new Error(`${missing.length} photos are missing`)

    for (const { id } of data.items) {
        const type = png(id) ? 'image/png' : 'image/jpeg'
        await set(id + '.jpg', new Blob([png(id) || jpg(id)], { type }))
    }
    await set('data', data)

    const wanted = new Set(data.items.map((i) => i.id + '.jpg'))
    for (const key of await keys()) {
        if (String(key).endsWith('.jpg') && !wanted.has(key)) await del(key)
    }
}