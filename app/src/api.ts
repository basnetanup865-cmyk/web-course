import type { Machine } from './types'

const API_URL = 'https://vectorsigma.org/briefer/api/v1'

export const CUSTOMER = 8

interface MachineResponse {
  items: Machine[]
  total: number
  next?: string | null
}

export class ApiError extends Error {
  status: number
  retryAfter: number | null

  constructor(status: number, wait: number | null) {
    super(`HTTP ${status}`)
    this.status = status
    this.retryAfter = wait
  }
}

export async function fetchMachines(
  signal?: AbortSignal
): Promise<MachineResponse> {
  const items: Machine[] = []
  let cursor: string | undefined
  let total: number

  do {
    const url = new URL(`${API_URL}/items`)

    url.searchParams.set('customer', String(CUSTOMER))
   
    if (cursor) {
      url.searchParams.set('cursor', cursor)
    }

    const response = await fetch(url, { signal })

    if (!response.ok) {
      const header = response.headers.get('Retry-After')
      const seconds = Number(header)

      const wait = header === null
        ? null
        : Number.isFinite(seconds)
          ? Math.max(0, seconds)
          : Math.max(0, (Date.parse(header) - Date.now()) / 1000)

      throw new ApiError(
        response.status,
        wait !== null && Number.isFinite(wait) ? wait : null
      )
    }

    const data: MachineResponse = await response.json()

    items.push(...data.items)
    total = data.total
    cursor = data.next ?? undefined
  } while (cursor)

  return { items, total }
}