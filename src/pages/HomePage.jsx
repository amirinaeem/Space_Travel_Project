export default function HomePage() {
  return (
    <div className="panel">
      <h1>Welcome, Commander</h1>
      <p style={{ color: 'var(--muted)' }}>
        Your mission is to manage spacecraft and evacuate people across habitable planets.
      </p>
      <ul>
        <li>View all <strong>spacecrafts</strong>, inspect details, construct new ones, decommission old ones.</li>
        <li>Explore <strong>planets</strong>, see stationed spacecraft, and dispatch transfers.</li>
        <li>All data is stored in your browser’s <em>localStorage</em> via a mock API.</li>
      </ul>
      <div className="tag">Tip: Clear localStorage to start fresh.</div>
    </div>
  )
}
