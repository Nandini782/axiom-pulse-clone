'use client'

import * as Dialog from '@radix-ui/react-dialog'

export default function Modal({
  trigger,
  title,
  children
}: {
  trigger: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        {trigger}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60" />

        <Dialog.Content className="fixed top-1/2 left-1/2 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-zinc-900 p-4 text-white shadow">
          <Dialog.Title className="text-lg mb-4">
            {title}
          </Dialog.Title>

          {children}

          <Dialog.Close className="absolute top-2 right-3 text-zinc-400 hover:text-white">
            ✕
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
