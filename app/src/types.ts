export interface Machine {
  id: string | number
  name: string
  type: string
  weight_kg: number
  price_day: number
  available_from: string
  accessories: string[]
}

export interface MachineResponse {
  items: Machine[]
  total: number
}