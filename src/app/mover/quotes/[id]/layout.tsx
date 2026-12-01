import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '견적 상세 | 무빙',
}

export default function MoverQuoteDetailLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
