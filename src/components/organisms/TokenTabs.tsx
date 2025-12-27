'use client'

import * as Tabs from '@radix-ui/react-tabs'
import TokenTable from './TokenTable'

export default function TokenTabs() {
  return (
    <Tabs.Root defaultValue="new">
      <Tabs.List className="flex gap-6 mb-4 text-sm">
        <Tabs.Trigger value="new">New Pairs</Tabs.Trigger>
        <Tabs.Trigger value="final">Final Stretch</Tabs.Trigger>
        <Tabs.Trigger value="migrated">Migrated</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="new">
        <TokenTable status="new" />
      </Tabs.Content>

      <Tabs.Content value="final">
        <TokenTable status="final" />
      </Tabs.Content>

      <Tabs.Content value="migrated">
        <TokenTable status="migrated" />
      </Tabs.Content>
    </Tabs.Root>
  )
}
