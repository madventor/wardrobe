import { get, set, del, keys } from 'idb-keyval'
import { zipSync, unzipSync, strToU8, strFromU8 } from 'fflate'
import { loadData } from './store'

export async function makeBackup() {
    const data = await loadData()
    const files = { 'data.json': strToU8(JSON.stringify(data)) }

    for (const { id } of data.items) {
        const blob = await get(id + '.jpg')
        if (!blob) continue
        files[`photos/${id}.jpg`] = [new Uint8Array(await blob.arrayBuffer()), { level: 0 }]
    }

    const date = new Date().toLocaleDateString('en-CA') // 2026-12-27
    return new File([zipSync(files)], `wardrobe-full-${date}.zip`, {
        type: 'application/zip',
    })
}

export async function restoreBackup(file) {
    const files = unzipSync(new Uint8Array(await file.arrayBuffer()))
    if (!files['data.json']) throw new Error('This is not a wardrobe backup')

    const data = JSON.parse(strFromU8(files['data.json']))
    const missing = data.items.filter((i) => !files[`photos/${i.id}.jpg`])
    if (missing.length) throw new Error(`${missing.length} photos are missing`)

    for (const { id } of data.items) {
        await set(id + '.jpg', new Blob([files[`photos/${id}.jpg`]], { type: 'image/jpeg' }))
    }
    await set('data', data)

    const wanted = new Set(data.items.map((i) => i.id + '.jpg'))
    for (const key of await keys()) {
        if (String(key).endsWith('.jpg') && !wanted.has(key)) await del(key)
    }
}