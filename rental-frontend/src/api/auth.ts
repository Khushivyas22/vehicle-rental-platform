// MOCK LOGIN. The backend has no authentication, so this protects nothing.
// Replace these functions when a real auth service exists. The password is never stored.
export type User = { email: string }

const KEY = 'demo-user'

export async function login(email: string, password: string): Promise<User> {
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Enter a valid email address.')
  if (password.length < 4) throw new Error('Password must be at least 4 characters.')
  const user = { email }
  sessionStorage.setItem(KEY, JSON.stringify(user))
  return user
}

export function currentUser(): User | null {
  try {
    const user = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
    return typeof user?.email === 'string' ? user : null
  } catch {
    return null
  }
}

export function logout() {
  sessionStorage.removeItem(KEY)
}
