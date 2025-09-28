export default function PlanetCard({ p, children }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', gap: 16 }}>
        {p.pictureUrl && (
          <img
            alt=""
            src={p.pictureUrl}
            width={120}
            style={{ borderRadius: 12, objectFit: 'cover', aspectRatio: '1/1' }}
            onError={(e)=>{ e.currentTarget.style.display='none' }}
          />
        )}
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 8px' }}>{p.name}</h3>
          <div className="kv"><span className="k">Population</span><span className="v">{p.currentPopulation.toLocaleString()}</span></div>
          {children}
        </div>
      </div>
    </div>
  )
}
