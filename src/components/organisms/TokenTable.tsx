'use client'

import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store'
import { setSort } from '@/store/tokenSlice'
import TokenRow from '../molecules/TokenRow'
import useWebSocketMock from '@/hooks/useWebSocketMock'
import SkeletonRow from '../atoms/SkeletonRow'

export default function TokenTable({ status }: { status: string }) {
  useWebSocketMock()

  const dispatch = useDispatch()
  const { tokens, sortKey, sortOrder } = useSelector(
    (state: RootState) => state.tokens
  )

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  const filtered = tokens.filter(t => t.status === status)

  const sorted = [...filtered].sort((a, b) => {
    if (!sortKey) return 0
    const valA = a[sortKey]
    const valB = b[sortKey]
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1
    return 0
  })

  return (
    <div>
      {/* Header */}
      <div className="grid grid-cols-6 px-4 h-12 items-center text-xs text-zinc-400 border-b border-zinc-800">
        <div>Name</div>
        <div>Symbol</div>

        <button onClick={() => dispatch(setSort('price'))}>
          Price
        </button>

        <div>24h %</div>

        <button onClick={() => dispatch(setSort('volume'))}>
          Volume
        </button>

        <button onClick={() => dispatch(setSort('marketCap'))}>
          Market Cap
        </button>
      </div>

      {/* Loading */}
      {loading &&
        Array.from({ length: 5 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}

      {/* Data */}
      {!loading &&
        sorted.map(token => (
          <TokenRow key={token.id} token={token} />
        ))}
    </div>
  )
}
