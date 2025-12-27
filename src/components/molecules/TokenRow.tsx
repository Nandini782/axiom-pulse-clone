'use client'

import { Token } from '@/types/token'
import clsx from 'clsx'
import { usePriceFlash } from '@/hooks/usePriceFlash'

export default function TokenRow({ token }: { token: Token }) {
  const flash = usePriceFlash(token.price)

  return (
    <div className="grid grid-cols-6 px-4 h-12 items-center border-b border-zinc-800 text-sm">
      {/* Name */}
      <div>{token.name}</div>

      {/* Symbol */}
      <div className="hidden sm:block text-zinc-400">
        {token.symbol}
      </div>

      {/* Price */}
      <div>
        <span
          className={clsx(
            'inline-block px-2 py-0.5 rounded transition-colors duration-300',
            flash === 'up' && 'bg-green-900/40',
            flash === 'down' && 'bg-red-900/40'
          )}
        >
          ${token.price.toFixed(2)}
        </span>
      </div>

      {/* 24h % */}
      <div
        className={clsx(
          'hidden sm:block',
          token.change24h >= 0 ? 'text-green-400' : 'text-red-400'
        )}
      >
        {token.change24h.toFixed(2)}%
      </div>

      {/* Volume */}
      <div className="hidden md:block">
        ${token.volume.toLocaleString()}
      </div>

      {/* Market Cap */}
      <div className="hidden md:block">
        ${token.marketCap.toLocaleString()}
      </div>
    </div>
  )
}
