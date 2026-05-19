import { createContext, useContext, useState, useEffect } from 'react'
import { KEYS, getFromStorage, saveToStorage, seedAdminUser } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    seedAdminUser()
    const session = getFromStorage(KEYS.session)
    if (session) setUser(session)
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const users = getFromStorage(KEYS.users) || []
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (!found) {
      return { ok: false, message: 'Invalid email or password' }
    }

    const { password: _, ...safeUser } = found
    setUser(safeUser)
    saveToStorage(KEYS.session, safeUser)
    return { ok: true, user: safeUser }
  }

  const register = (data) => {
    const users = getFromStorage(KEYS.users) || []
    const exists = users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())

    if (exists) {
      return { ok: false, message: 'Email already registered' }
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password,
      role: 'user',
      createdAt: new Date().toISOString(),
    }

    saveToStorage(KEYS.users, [...users, newUser])

    const { password: _, ...safeUser } = newUser
    setUser(safeUser)
    saveToStorage(KEYS.session, safeUser)
    return { ok: true, user: safeUser }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(KEYS.session)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
