import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '받은 요청 | 무빙',
}

export default function ReceivedRequestsLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
