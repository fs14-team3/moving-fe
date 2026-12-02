import { useInfiniteQuery } from '@tanstack/react-query'
import { getChatMessages } from '@/features/chat/api'
import { queryKeys } from '@/lib/queryKeys'

export function useChatMessages(chatRoomId: string, enabled = true) {
  return useInfiniteQuery({
    queryKey: queryKeys.chats.messages(chatRoomId),
    queryFn: ({ pageParam }) =>
      getChatMessages(chatRoomId, { cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) =>
      lastPage.hasNext ? (lastPage.nextCursor ?? undefined) : undefined,
    enabled: enabled && Boolean(chatRoomId),
  })
}
