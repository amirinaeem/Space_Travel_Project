import { createContext, useContext, useEffect, useState } from 'react'
import * as api from '../services/SpaceTravelApi.js'

const Ctx = createContext(null)

export function SpaceTravelProvider({ children }) {
  const [planets, setPlanets] = useState([])
  const [spacecrafts, setSpacecrafts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function refreshAll() {
    setLoading(true); setError('')
    try {
      const [pRes, sRes] = await Promise.all([api.getPlanets(), api.getSpacecrafts()])
      if (pRes.isError) throw new Error('Failed to load planets')
      if (sRes.isError) throw new Error('Failed to load spacecraft')
      setPlanets(pRes.data)
      setSpacecrafts(sRes.data)
    } catch (e) {
      setError(e.message || 'Load failed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refreshAll() }, [])

  return (
    <Ctx.Provider value={{ planets, spacecrafts, loading, error, refreshAll, setPlanets, setSpacecrafts }}>
      {children}
    </Ctx.Provider>
  )
}

export function useSpaceTravel() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useSpaceTravel must be used within SpaceTravelProvider')
  return ctx
}
