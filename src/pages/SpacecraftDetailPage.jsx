import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Loader from '../components/Loader.jsx'
import ErrorBanner from '../components/ErrorBanner.jsx'
import * as api from '../services/SpaceTravelApi.js'

export default function SpacecraftDetailPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sc, setSc] = useState(null)

  useEffect(() => {
    let running = true
    ;(async () => {
      setLoading(true); setError('')
      const res = await api.getSpacecraftById({ id })
      if (!running) return
      if (res.isError) setError('Not found')
      else setSc(res.data)
      setLoading(false)
    })()
    return () => { running = false }
  }, [id])

  if (loading) return <Loader />
  if (error) return <ErrorBanner message={error} />

  return (
    <div className="panel">
      <button className="btn" onClick={()=>nav(-1)}>← Back</button>
      <h2 style={{ marginTop: 12 }}>{sc.name}</h2>
      {sc.pictureUrl && <img alt="" src={sc.pictureUrl} width={220} style={{ borderRadius: 12 }} />}
      <div className="kv"><span className="k">Capacity</span><span className="v">{sc.capacity}</span></div>
      <div className="kv"><span className="k">Current Location</span><span className="v">Planet #{sc.currentLocation}</span></div>
      <p style={{ marginTop: 12 }}>{sc.description}</p>
    </div>
  )
}
