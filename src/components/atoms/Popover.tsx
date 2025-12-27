'use client'

import * as Popover from '@radix-ui/react-popover'

export default function AppPopover({
  trigger,
  children
}: {
  trigger: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        {trigger}
      </Popover.Trigger>
      <Popover.Content
        side="right"
        sideOffset={8}
        className="bg-zinc-900 text-white text-xs p-3 rounded shadow w-48"
      >
        {children}
      </Popover.Content>
    </Popover.Root>
  )
}
