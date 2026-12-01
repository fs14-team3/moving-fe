import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '기사님 찾기 | 무빙',
}

export default function MoversLayout({ children }: { children: ReactNode }) {
  return children
}
