// Mock API storing everything in localStorage

const STORAGE_KEY = 'SPACE_TRAVEL_DB_V1'

function loadDB() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) return JSON.parse(raw)

  // seed data
  const planets = [
    { id: 1, name: 'Earth', currentPopulation: 8_000_000_000, pictureUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1400&auto=format&fit=crop' },
    { id: 2, name: 'Mars', currentPopulation: 10_000, pictureUrl: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=1400&auto=format&fit=crop' },
    { id: 3, name: 'Europa', currentPopulation: 0, pictureUrl: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?q=80&w=1400&auto=format&fit=crop' },
    { id: 4, name: 'Titan', currentPopulation: 0, pictureUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1400&auto=format&fit=crop' }
  ]
  const spacecrafts = [
    { id: crypto.randomUUID(), name: 'Odyssey', capacity: 1000000, description: 'Massive interplanetary ark.', currentLocation: 1, pictureUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1400&auto=format&fit=crop' },
    { id: crypto.randomUUID(), name: 'Hermes', capacity: 20000, description: 'Fast shuttle for urgent transfers.', currentLocation: 1 },
  ]

  const db = { planets, spacecrafts }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  return db
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
}

function delay(ms = 500) {
  return new Promise(r => setTimeout(r, ms))
}

export async function getPlanets() {
  await delay()
  const db = loadDB()
  return { isError: false, data: db.planets }
}

export async function getSpacecrafts() {
  await delay()
  const db = loadDB()
  return { isError: false, data: db.spacecrafts }
}

export async function getSpacecraftById({ id }) {
  await delay()
  const db = loadDB()
  const s = db.spacecrafts.find(x => x.id === id)
  if (!s) return { isError: true, data: null }
  return { isError: false, data: s }
}

export async function createSpacecraft({ name, capacity, description, pictureUrl }) {
  await delay()
  const db = loadDB()
  const sc = {
    id: crypto.randomUUID(),
    name, capacity, description,
    pictureUrl: pictureUrl || null,
    currentLocation: 1 // Earth
  }
  db.spacecrafts.push(sc)
  saveDB(db)
  return { isError: false, data: sc }
}

export async function destroySpacecraftById({ id }) {
  await delay()
  const db = loadDB()
  const idx = db.spacecrafts.findIndex(x => x.id === id)
  if (idx === -1) return { isError: true, data: null }
  db.spacecrafts.splice(idx, 1)
  saveDB(db)
  return { isError: false, data: true }
}

export async function sendSpacecraftToPlanet({ spacecraftId, targetPlanetId }) {
  await delay()
  const db = loadDB()
  const s = db.spacecrafts.find(x => x.id === spacecraftId)
  if (!s) return { isError: true, data: { message: 'Spacecraft not found' } }
  const src = db.planets.find(p => p.id === s.currentLocation)
  const tgt = db.planets.find(p => p.id === targetPlanetId)
  if (!src || !tgt) return { isError: true, data: { message: 'Planet not found' } }
  if (src.id === tgt.id) return { isError: true, data: { message: 'Target must differ from current location' } }

  const moved = Math.min(s.capacity, src.currentPopulation)
  src.currentPopulation = Math.max(0, src.currentPopulation - moved)
  tgt.currentPopulation = tgt.currentPopulation + moved
  s.currentLocation = tgt.id

  saveDB(db)
  return { isError: false, data: { moved } }
}
