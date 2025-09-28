export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="panel" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 28, marginBottom: 8 }}>⏳</div>
      <div className="tag">{label}</div>
    </div>
  )
}
