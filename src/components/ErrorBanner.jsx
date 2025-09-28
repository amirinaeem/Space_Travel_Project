export default function ErrorBanner({ message }) {
  if (!message) return null
  return (
    <div className="panel" style={{ borderColor: 'var(--danger)' }}>
      <div className="error">⚠️ {message}</div>
    </div>
  )
}
