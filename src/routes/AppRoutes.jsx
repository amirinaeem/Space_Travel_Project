import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import HomePage from '../pages/HomePage.jsx'
import SpacecraftsPage from '../pages/SpacecraftsPage.jsx'
import SpacecraftDetailPage from '../pages/SpacecraftDetailPage.jsx'
import BuildSpacecraftPage from '../pages/BuildSpacecraftPage.jsx'
import PlanetsPage from '../pages/PlanetsPage.jsx'

export default function AppRoutes() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/spacecrafts" element={<SpacecraftsPage />} />
          <Route path="/spacecrafts/:id" element={<SpacecraftDetailPage />} />
          <Route path="/build" element={<BuildSpacecraftPage />} />
          <Route path="/planets" element={<PlanetsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  )
}
