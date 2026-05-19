const KEYS = {
  users: 'ems_users',
  events: 'ems_events',
  registrations: 'ems_registrations',
  session: 'ems_session',
}

export function getFromStorage(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

export function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function seedAdminUser() {
  const users = getFromStorage(KEYS.users) || []

  const adminExists = users.some((u) => u.email === 'admin@events.com')
  if (adminExists) return users

  const admin = {
    id: crypto.randomUUID(),
    name: 'Admin',
    email: 'admin@events.com',
    password: 'admin123',
    role: 'admin',
    createdAt: new Date().toISOString(),
  }

  const updated = [...users, admin]
  saveToStorage(KEYS.users, updated)
  return updated
}

export { KEYS }
