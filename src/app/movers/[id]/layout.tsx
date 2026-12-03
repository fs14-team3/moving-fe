import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '기사님 상세 | 무빙',
}

export default function MoverDetailLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
