import { useInfiniteQuery } from '@tanstack/react-query'
import { getChatRooms } from '@/features/chat/api'
import { queryKeys } from '@/lib/queryKeys'

export function useChatRooms() {
  const {
    data,
    isPending,
    isError,
    isRefetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: queryKeys.chats.list(),
    queryFn: ({ pageParam }) => getChatRooms({ cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) =>
      lastPage.hasNext ? (lastPage.nextCursor ?? undefined) : undefined,
  })

  const rooms = data?.pages.flatMap((page) => page.items) ?? []

  return {
    rooms,
    isPending,
    isError,
    isRefetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  }
}
