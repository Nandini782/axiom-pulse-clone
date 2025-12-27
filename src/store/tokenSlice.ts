import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Token } from '@/types/token'

type SortKey = 'price' | 'volume' | 'marketCap'
type SortOrder = 'asc' | 'desc'

interface TokenState {
  tokens: Token[]
  sortKey: SortKey | null
  sortOrder: SortOrder
}

const initialState: TokenState = {
  tokens: [
    {
      id: '1',
      name: 'Ethereum',
      symbol: 'ETH',
      price: 2400,
      change24h: 2.1,
      volume: 12000000,
      marketCap: 300000000,
      status: 'new'
    },
    {
      id: '2',
      name: 'Solana',
      symbol: 'SOL',
      price: 110,
      change24h: -1.4,
      volume: 8000000,
      marketCap: 90000000,
      status: 'final'
    },
    {
      id: '3',
      name: 'Polygon',
      symbol: 'MATIC',
      price: 0.72,
      change24h: 0.8,
      volume: 5000000,
      marketCap: 70000000,
      status: 'migrated'
    }
  ],
  sortKey: null,
  sortOrder: 'asc'
}

const tokenSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    updatePrice(
      state,
      action: PayloadAction<{ id: string; price: number; change24h: number }>
    ) {
      const token = state.tokens.find(t => t.id === action.payload.id)
      if (token) {
        token.price = action.payload.price
        token.change24h = action.payload.change24h
      }
    },
    setSort(state, action: PayloadAction<SortKey>) {
      if (state.sortKey === action.payload) {
        state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc'
      } else {
        state.sortKey = action.payload
        state.sortOrder = 'asc'
      }
    }
  }
})

export const { updatePrice, setSort } = tokenSlice.actions
export default tokenSlice.reducer
