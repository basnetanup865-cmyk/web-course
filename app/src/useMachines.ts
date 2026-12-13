import { useQuery } from '@tanstack/react-query'
import { fetchMachines, CUSTOMER } from './api'

export function useMachines() {
  return useQuery({
    queryKey: ['items', CUSTOMER],
    queryFn: ({ signal }) => fetchMachines(signal),
  })
}