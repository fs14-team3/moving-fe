import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '견적 요청 | 무빙',
}

export default function RequestLayout({ children }: { children: ReactNode }) {
  return children
}
