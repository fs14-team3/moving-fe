import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '내 견적 관리 | 무빙',
}

export default function MoverQuotesLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
