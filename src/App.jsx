import { useEffect, useState } from 'react'
import { get, set } from 'idb-keyval'

export default function App() {
  const [url, setUrl] = useState(null)

  const show = (file) => file && setUrl(URL.createObjectURL(file))

  useEffect(() => {
    get('test-photo').then(show)
  }, [])

  const pick = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    await set('test-photo', file)
    show(file)
  }

  return (
    <main>
      <h1>Photo test</h1>
      <input type="file" accept="image/*" onChange={pick} />
      {url && <img src={url} alt="saved" style={{ width: '100%' }} />}
    </main>
  )
}