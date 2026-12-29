import { get, set, del } from 'idb-keyval'

export async function loadData() {
    return (await get('data')) || { version: 1, lastId: 0, items: [] }
}

async function shrink(file, max = 1000) {
    const img = await createImageBitmap(file)
    const long = Math.max(img.width, img.height)
    const size = Math.min(max, long)
    const w = Math.round((img.width * size) / long)
    const h = Math.round((img.height * size) / long)
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, size, size)
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
    return new Promise((done) => canvas.toBlob(done, 'image/jpeg', 0.85))
}

export async function addPhoto(file) {
    const data = await loadData()
    const number = data.lastId + 1
    const id = 'item_' + String(number).padStart(3, '0')
    await set(id + '.jpg', await shrink(file))
    data.lastId = number
    data.items.push({ id, category: null, tags: {} })
    await set('data', data)
    return data
}

export const getPhoto = (id) => get(id + '.jpg')

// Empties any outfit slot that used this item
function clearFromOutfits(data, id) {
    for (const outfit of data.outfits || []) {
        for (const slot of outfit.slots) {
            if (slot.itemId === id) slot.itemId = null
        }
    }
}

export async function tagItem(id, category, tags) {
    const data = await loadData()
    const item = data.items.find((i) => i.id === id)
    if (!item) return
    if (item.category && item.category !== category) clearFromOutfits(data, id)
    item.category = category
    item.tags = tags
    await set('data', data)
}

export async function deleteItem(id) {
    const data = await loadData()
    data.items = data.items.filter((i) => i.id !== id)
    clearFromOutfits(data, id)
    await set('data', data)
    await del(id + '.jpg')
}

export async function saveOutfit(slots, name) {
    const data = await loadData()
    data.outfits = data.outfits || []
    const label = name?.trim() || 'Look ' + (data.outfits.length + 1)
    data.outfits.push({ id: 'outfit_' + Date.now(), name: label, slots })
    await set('data', data)
}

export async function renameOutfit(id, name) {
    const data = await loadData()
    const outfit = (data.outfits || []).find((o) => o.id === id)
    if (!outfit || !name.trim()) return
    outfit.name = name.trim()
    await set('data', data)
}

export async function deleteOutfit(id) {
    const data = await loadData()
    data.outfits = (data.outfits || []).filter((o) => o.id !== id)
    await set('data', data)
}