import { Link } from 'react-router-dom'

export default function SpacecraftCard({ sc, onDestroy }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <h3 style={{ margin: '0 0 8px' }}>{sc.name}</h3>
          <div className="kv"><span className="k">Capacity</span><span className="v">{sc.capacity}</span></div>
          <div className="kv"><span className="k">Location</span><span className="v">Planet #{sc.currentLocation}</span></div>
          <p style={{ opacity: .85, marginTop: 8 }}>{sc.description}</p>
        </div>
        {sc.pictureUrl && (
          <img
            alt=""
            src={sc.pictureUrl}
            width={120}
            style={{ borderRadius: 12, objectFit: 'cover', aspectRatio: '3/4' }}
            onError={(e)=>{ e.currentTarget.style.display='none' }}
          />
        )}
      </div>

      <hr className="sep" />

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Link to={`/spacecrafts/${sc.id}`} className="btn primary">View</Link>
        <button className="btn" onClick={() => onDestroy?.(sc.id)}>Decommission</button>
      </div>
    </div>
  )
}
