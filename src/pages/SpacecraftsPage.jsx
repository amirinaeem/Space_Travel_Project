import { useNavigate } from 'react-router-dom'
import { useSpaceTravel } from '../context/SpaceTravelContext.jsx'
import Loader from '../components/Loader.jsx'
import ErrorBanner from '../components/ErrorBanner.jsx'
import SpacecraftCard from '../components/SpacecraftCard.jsx'
import * as api from '../services/SpaceTravelApi.js'

export default function SpacecraftsPage() {
  const nav = useNavigate()
  const { spacecrafts, loading, error, refreshAll } = useSpaceTravel()

  const onDestroy = async (id) => {
    if (!confirm('Decommission this spacecraft?')) return
    const res = await api.destroySpacecraftById({ id })
    if (!res.isError) refreshAll()
  }

  if (loading) return <Loader />
  return (
    <div className="grid" style={{ gap: 20 }}>
      <ErrorBanner message={error} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h2>Spacecrafts</h2>
        <button className="btn primary" onClick={()=>nav('/build')}>Construct New</button>
      </div>
      <div className="grid cols-3">
        {spacecrafts.map(sc => (
          <SpacecraftCard key={sc.id} sc={sc} onDestroy={onDestroy} />
        ))}
        {spacecrafts.length === 0 && <div className="panel">No spacecraft yet. Build your first one.</div>}
      </div>
    </div>
  )
}
