import type { MachineResponse } from './types'

const API_URL = 'https://vectorsigma.org/briefer/api/v1'
const CUSTOMER = 8

export async function fetchMachines(): Promise<MachineResponse> {
  const response = await fetch(
    `${API_URL}/items?customer=${CUSTOMER}`
  )

  if (!response.ok) {
    throw new Error(`Could not load machines: ${response.status}`)
  }

  return response.json()
}