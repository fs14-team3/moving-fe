import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryKeys'
import { getMoverReviewKeywords } from '../api'
import type { MoverId } from '../types'

export function useMoverReviewKeywords(moverId: MoverId, enabled = true) {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: queryKeys.movers.reviewKeywords(moverId),
    queryFn: () => getMoverReviewKeywords(moverId),
    enabled,
  })

  return {
    keywords: data?.items ?? [],
    isPending,
    isError,
    refetch,
  }
}
