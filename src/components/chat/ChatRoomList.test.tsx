import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ChatRoom } from '@/features/chat/types'
import ChatRoomList from './ChatRoomList'

vi.mock('@/components/chat/ChatRoomItem', () => ({
  default: ({ room }: { room: ChatRoom }) => (
    <div data-testid="chat-room">{room.id}</div>
  ),
}))

let observerCallback:
  ((entries: IntersectionObserverEntry[]) => void) | undefined

const observe = vi.fn()
const disconnect = vi.fn()

const room = {
  id: 'room-1',
  lastMessageAt: '2026-11-30T10:00:00.000Z',
} as ChatRoom

describe('ChatRoomList 무한 스크롤', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    observerCallback = undefined

    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          observerCallback = (entries) =>
            callback(entries, {} as IntersectionObserver)
        }

        observe = observe
        disconnect = disconnect
      },
    )
  })

  it('스크롤 영역이 보이면 다음 페이지를 조회한다', () => {
    const fetchNextPage = vi.fn().mockResolvedValue(undefined)

    render(
      <ChatRoomList
        rooms={[room]}
        hasNextPage
        isFetchingNextPage={false}
        isFetchNextPageError={false}
        fetchNextPage={fetchNextPage}
      />,
    )

    expect(observe).toHaveBeenCalledTimes(1)

    act(() => {
      observerCallback?.([
        { isIntersecting: true } as IntersectionObserverEntry,
      ])
    })

    expect(fetchNextPage).toHaveBeenCalledTimes(1)
  })

  it('다음 페이지를 조회 중이면 관찰자를 등록하지 않는다', () => {
    render(
      <ChatRoomList
        rooms={[room]}
        hasNextPage
        isFetchingNextPage
        isFetchNextPageError={false}
        fetchNextPage={vi.fn().mockResolvedValue(undefined)}
      />,
    )

    expect(observe).not.toHaveBeenCalled()
  })

  it('다음 페이지 조회에 실패하면 재시도 버튼을 표시한다', () => {
    const fetchNextPage = vi.fn().mockResolvedValue(undefined)

    render(
      <ChatRoomList
        rooms={[room]}
        hasNextPage
        isFetchingNextPage={false}
        isFetchNextPageError
        fetchNextPage={fetchNextPage}
      />,
    )

    expect(observe).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button'))

    expect(fetchNextPage).toHaveBeenCalledTimes(1)
  })
})
