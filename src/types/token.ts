export type TokenStatus = 'new' | 'final' | 'migrated'

export interface Token {
  id: string
  name: string
  symbol: string
  price: number
  change24h: number
  volume: number
  marketCap: number
  status: TokenStatus
}
