// Every backend call goes through this file (and its siblings in src/api/).
export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api${path}`, init)
  } catch {
    throw new ApiError(0, 'Cannot reach the server.')
  }
  if (!res.ok) throw new ApiError(res.status, `Request failed (${res.status}).`)
  const text = await res.text() // DELETE returns 204 with no body
  return (text ? JSON.parse(text) : undefined) as T
}
