import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '채팅 | 무빙',
}

export default function ChatsLayout({ children }: { children: ReactNode }) {
  return children
}
