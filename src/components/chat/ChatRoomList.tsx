'use client'

import { useEffect, useRef } from 'react'
import ChatRoomItem from '@/components/chat/ChatRoomItem'
import type { ChatRoom } from '@/features/chat/types'

type ChatRoomListProps = {
  rooms: ChatRoom[]
  hasNextPage: boolean
  isFetchingNextPage: boolean
  isFetchNextPageError: boolean
  fetchNextPage: () => Promise<unknown>
}

export default function ChatRoomList({
  rooms,
  hasNextPage,
  isFetchingNextPage,
  isFetchNextPageError,
  fetchNextPage,
}: ChatRoomListProps) {
  const sentinelRef = useRef<HTMLDivElement>(null)

  const sortedRooms = [...rooms].sort((a, b) => {
    if (!a.lastMessageAt) return 1
    if (!b.lastMessageAt) return -1

    return (
      new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
    )
  })

  useEffect(() => {
    const target = sentinelRef.current

    if (!target || !hasNextPage || isFetchingNextPage || isFetchNextPageError) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void fetchNextPage()
        }
      },
      { rootMargin: '200px' },
    )

    observer.observe(target)

    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage])

  if (sortedRooms.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center">
        <p className="font-semibold text-black-300">아직 채팅 내역이 없어요.</p>
        <p className="mt-2 text-sm text-gray-500">
          견적을 주고받으면 이곳에서 대화를 시작할 수 있어요.
        </p>
      </div>
    )
  }

  return (
    <div>
      {sortedRooms.map((room) => (
        <ChatRoomItem key={room.id} room={room} />
      ))}

      {hasNextPage && (
        <div
          ref={sentinelRef}
          className="flex min-h-16 items-center justify-center"
        >
          {isFetchingNextPage ? (
            <p className="text-sm text-gray-500">
              채팅 목록을 불러오는 중입니다.
            </p>
          ) : isFetchNextPageError ? (
            <button
              type="button"
              onClick={() => void fetchNextPage()}
              className="text-sm text-red-500 underline"
            >
              더 불러오기에 실패했습니다. 다시 시도
            </button>
          ) : null}
        </div>
      )}
    </div>
  )
}
