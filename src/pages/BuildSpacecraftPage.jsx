import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as api from '../services/SpaceTravelApi.js'
import { useSpaceTravel } from '../context/SpaceTravelContext.jsx'

export default function BuildSpacecraftPage() {
  const nav = useNavigate()
  const { refreshAll } = useSpaceTravel()
  const [name, setName] = useState('')
  const [capacity, setCapacity] = useState('')
  const [description, setDescription] = useState('')
  const [pictureUrl, setPictureUrl] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function validate() {
    if (!name.trim()) return 'Name is required'
    if (!description.trim()) return 'Description is required'
    const cap = Number(capacity)
    if (!Number.isFinite(cap) || cap <= 0) return 'Capacity must be a positive number'
    return ''
  }

  async function submit(e) {
    e.preventDefault()
    const v = validate()
    if (v) { setError(v); return }
    setBusy(true); setError('')
    const res = await api.buildSpacecraft({
      name, capacity: Number(capacity), description, pictureUrl: pictureUrl || undefined
    })
    setBusy(false)
    if (res.isError) { setError('Failed to build'); return }
    await refreshAll()
    nav('/spacecrafts')
  }

  return (
    <div className="panel">
      <button className="btn" onClick={()=>nav(-1)}>← Back</button>
      <h2 style={{ marginTop: 12 }}>Construct Spacecraft</h2>

      <form onSubmit={submit} className="grid" style={{ gap: 12, maxWidth: 560 }}>
        <label>
          <div>Name *</div>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        </label>
        <label>
          <div>Capacity *</div>
          <input className="input" value={capacity} onChange={e=>setCapacity(e.target.value)} />
        </label>
        <label>
          <div>Description *</div>
          <textarea className="textarea" value={description} onChange={e=>setDescription(e.target.value)} />
        </label>
        <label>
          <div>Picture URL (optional)</div>
          <input className="input" value={pictureUrl} onChange={e=>setPictureUrl(e.target.value)} />
        </label>

        {error && <div className="error">⚠️ {error}</div>}
        <div>
          <button className="btn primary" disabled={busy}>{busy ? 'Building...' : 'Build'}</button>
        </div>
      </form>
    </div>
  )
}
