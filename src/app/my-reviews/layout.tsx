import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: '이사 리뷰 | 무빙',
}

export default function MyReviewsLayout({ children }: { children: ReactNode }) {
  return children
}
