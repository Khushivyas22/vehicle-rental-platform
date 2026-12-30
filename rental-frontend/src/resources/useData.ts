import { useCallback, useEffect, useState } from 'react'
import { api, type Resource, type Row } from '../api/resources'
import { configs } from './config'

export const message = (e: unknown) =>
  e && typeof e === 'object' && 'status' in e && (e.status === 0 || Number(e.status) >= 500)
    ? 'This service is not available. Check that it is running.'
    : e instanceof Error ? e.message : 'Something went wrong.'

/** Loads async data; `key` decides when to reload. Stale responses are ignored. */
export function useLoad<T>(load: () => Promise<T>, key: string) {
  const [state, setState] = useState<{ key?: string; data?: T; error?: string }>({})
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    let live = true
    load().then(
      (data) => live && setState({ key, data }),
      (e) => live && setState({ key, error: message(e) }),
    )
    return () => { live = false }
  }, [key, turn])
  const current = state.key === key ? state : {}
  return { data: current.data, error: current.error, reload: useCallback(() => setTurn((t) => t + 1), []) }
}

export type Refs = Partial<Record<Resource, Row[]>>

/** Lists referenced records. A service that is down leaves its entry empty. */
export async function loadRefs(resources: Resource[]): Promise<Refs> {
  const unique = [...new Set(resources)]
  const results = await Promise.allSettled(unique.map((r) => api.list(r)))
  return Object.fromEntries(unique.map((r, i) => [r, results[i].status === 'fulfilled' ? results[i].value : undefined]))
}

export function refLabel(refs: Refs | undefined, resource: Resource, id: unknown) {
  const row = refs?.[resource]?.find((x) => x.id === Number(id))
  return row ? configs[resource].label(row) : `${configs[resource].singular} #${id}`
}
