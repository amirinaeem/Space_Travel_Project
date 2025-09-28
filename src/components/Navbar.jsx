import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-badge">🚀</span>
          <span>Space Travel</span>
        </div>
        <nav className="nav">
          <NavLink to="/" className="btn">Home</NavLink>
          <NavLink to="/spacecrafts" className="btn">Spacecrafts</NavLink>
          <NavLink to="/build" className="btn">Construct</NavLink>
          <NavLink to="/planets" className="btn">Planets</NavLink>
        </nav>
      </div>
    </header>
  )
}
