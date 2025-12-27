'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updatePrice } from '@/store/tokenSlice'
import { RootState } from '@/store'

export default function useWebSocketMock() {
  const dispatch = useDispatch()
  const tokens = useSelector((state: RootState) => state.tokens.tokens)

  useEffect(() => {
    const interval = setInterval(() => {
      tokens.forEach(token => {
        const delta = (Math.random() - 0.5) * 2
        dispatch(
          updatePrice({
            id: token.id,
            price: +(token.price + delta).toFixed(2),
            change24h: +(token.change24h + delta / 10).toFixed(2)
          })
        )
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [dispatch, tokens])
}
