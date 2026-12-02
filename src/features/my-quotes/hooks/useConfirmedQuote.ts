import { useQuery } from '@tanstack/react-query'
import { getRequestQuotes } from '@/features/my-quotes/api'
import { queryKeys } from '@/lib/queryKeys'

const CONFIRMED_QUERY = { status: 'CONFIRMED' } as const

// 견적을 확정한 진행 중인 요청의 확정 견적. 받은 견적 중 확정한 것만 받는다.
export function useConfirmedQuote(requestId: string) {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: queryKeys.moveRequests.quotes(requestId, CONFIRMED_QUERY),
    queryFn: () => getRequestQuotes(requestId, CONFIRMED_QUERY),
  })

  return {
    confirmedQuote: data?.items[0],
    hasData: data !== undefined,
    isPending,
    isError,
    refetch,
  }
}
