import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '찜한 기사님 | 무빙',
}

export default function FavoritesLayout({ children }: { children: ReactNode }) {
  return children
}
