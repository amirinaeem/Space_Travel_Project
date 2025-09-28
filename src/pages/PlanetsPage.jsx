import { useEffect, useMemo, useState } from 'react'
import { useSpaceTravel } from '../context/SpaceTravelContext.jsx'
import Loader from '../components/Loader.jsx'
import ErrorBanner from '../components/ErrorBanner.jsx'
import PlanetCard from '../components/PlanetCard.jsx'
import * as api from '../services/SpaceTravelApi.js'

export default function PlanetsPage() {
  const { planets, spacecrafts, loading, error, refreshAll } = useSpaceTravel()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  // spacecraft grouped by location
  const mapByPlanet = useMemo(() => {
    const map = new Map()
    planets.forEach(p => map.set(p.id, []))
    spacecrafts.forEach(s => {
      const arr = map.get(s.currentLocation) || []
      arr.push(s); map.set(s.currentLocation, arr)
    })
    return map
  }, [planets, spacecrafts])

  async function dispatch(spacecraftId, targetPlanetId) {
    setBusy(true); setMessage('')
    const res = await api.sendSpacecraftToPlanet({ spacecraftId, targetPlanetId })
    setBusy(false)
    if (res.isError) { setMessage(res.data?.message || 'Dispatch failed'); return }
    setMessage('Dispatched successfully ✓')
    refreshAll()
  }

  useEffect(() => {
    if (!message) return
    const t = setTimeout(()=>setMessage(''), 1800)
    return () => clearTimeout(t)
  }, [message])

  if (loading) return <Loader />
  return (
    <div className="grid" style={{ gap: 16 }}>
      <ErrorBanner message={error} />
      {message && <div className="panel success">{message}</div>}

      <h2>Planets</h2>
      <div className="grid cols-2">
        {planets.map(p => (
          <PlanetCard key={p.id} p={p}>
            <hr className="sep" />
            <div className="tag">{(mapByPlanet.get(p.id) || []).length} spacecraft here</div>
            <div className="grid" style={{ marginTop: 12 }}>
              {(mapByPlanet.get(p.id) || []).map(sc => (
                <div key={sc.id} className="panel" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{sc.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>Capacity: {sc.capacity}</div>
                    </div>
                    <select
                      className="select"
                      defaultValue=""
                      onChange={e=>{
                        const target = Number(e.target.value)
                        if (!target) return
                        dispatch(sc.id, target)
                        e.target.value = "" // reset
                      }}
                      disabled={busy}
                    >
                      <option value="" disabled>Send to...</option>
                      {planets
                        .filter(pp => pp.id !== sc.currentLocation) // ensure different planet
                        .map(pp => (
                          <option key={pp.id} value={pp.id}>{pp.name}</option>
                        ))
                      }
                    </select>
                  </div>
                </div>
              ))}
              {(mapByPlanet.get(p.id) || []).length === 0 && <div className="tag">No spacecraft stationed</div>}
            </div>
          </PlanetCard>
        ))}
      </div>
    </div>
  )
}
