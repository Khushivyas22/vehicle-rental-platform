import { createContext, useContext, useState, type ReactNode } from 'react'
import * as api from '../api/auth'

type Auth = {
  user: api.User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const Context = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(api.currentUser)
  const value: Auth = {
    user,
    login: async (email, password) => setUser(await api.login(email, password)),
    logout: () => {
      api.logout()
      setUser(null)
    },
  }
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export function useAuth() {
  const auth = useContext(Context)
  if (!auth) throw new Error('useAuth needs AuthProvider')
  return auth
}
