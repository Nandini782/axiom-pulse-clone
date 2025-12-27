'use client'

import * as Tooltip from '@radix-ui/react-tooltip'

export default function AppTooltip({
  content,
  children
}: {
  content: string
  children: React.ReactNode
}) {
  return (
    <Tooltip.Provider delayDuration={200}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          {children}
        </Tooltip.Trigger>
        <Tooltip.Content
          className="bg-zinc-900 text-white text-xs px-2 py-1 rounded shadow"
          sideOffset={5}
        >
          {content}
        </Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}
