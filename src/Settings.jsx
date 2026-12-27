import { useState } from 'react'
import { makeBackup, restoreBackup } from './backup'

export default function Settings() {
    const [file, setFile] = useState(null)
    const [status, setStatus] = useState('')
    const [last, setLast] = useState(localStorage.getItem('lastBackup'))

    const prepare = async () => {
        setStatus('Preparing...')
        try {
            setFile(await makeBackup())
            setStatus('')
        } catch (err) {
            setStatus(err.message)
        }
    }

    const download = () => {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(file)
        a.download = file.name
        document.body.appendChild(a)
        a.click()
        a.remove()
    }

    const saveFile = async () => {
        const isPhone = /iPhone|iPad/.test(navigator.userAgent)
        if (isPhone && navigator.canShare?.({ files: [file] })) {
            try {
                await navigator.share({ files: [file] })
            } catch (err) {
                if (err.name !== 'AbortError') setStatus(err.message)
                return
            }
        } else {
            download()
        }
        const today = new Date().toLocaleDateString('en-CA')
        localStorage.setItem('lastBackup', today)
        setLast(today)
        setFile(null)
    }

    const restore = async (e) => {
        const input = e.target
        const picked = input.files[0]
        input.value = ''
        if (!picked) return
        if (!window.confirm('Replace everything here with this backup?')) return
        setStatus('Restoring...')
        try {
            await restoreBackup(picked)
            setStatus('Restored')
        } catch (err) {
            setStatus(err.message)
        }
    }

    return (
        <>
            <p>Last backup: {last || 'never'}</p>
            {file ? (
                <button className="add" onClick={saveFile}>Save {file.name}</button>
            ) : (
                <button className="add" onClick={prepare}>Back up now</button>
            )}
            <label className="add">
                Restore from backup
                <input type="file" accept=".zip" hidden onChange={restore} />
            </label>
            <p>{status}</p>
        </>
    )
}