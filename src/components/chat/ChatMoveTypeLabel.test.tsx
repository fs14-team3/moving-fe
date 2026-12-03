import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ChatRoom } from '@/features/chat/types'
import ChatHeader from './ChatHeader'
import ChatRoomItem from './ChatRoomItem'

const moveTypes = [
  { moveType: 'OFFICE', label: '사무실이사' },
  { moveType: 'HOME', label: '가정이사' },
  { moveType: 'SMALL', label: '소형이사' },
] as const

function createRoom(moveType: (typeof moveTypes)[number]['moveType']) {
  return {
    id: 'room-1',
    otherParticipant: {
      id: 'mover-1',
      role: 'MOVER',
      name: '상대방',
      imageUrl: null,
    },
    quote: {
      status: 'CONFIRMED',
      moveRequest: {
        moveType,
        moveDate: '2026-12-01',
      },
    },
    lastMessageAt: null,
    lastMessage: null,
    unreadCount: 0,
  } as ChatRoom
}

describe('채팅 이사 종류 표시', () => {
  it.each(moveTypes)(
    '채팅 목록에서 $moveType을 $label(으)로 표시한다',
    ({ moveType, label }) => {
      render(<ChatRoomItem room={createRoom(moveType)} />)

      expect(screen.getByText(label)).toBeInTheDocument()
      expect(screen.queryByText(moveType)).not.toBeInTheDocument()
    },
  )

  it.each(moveTypes)(
    '채팅방 헤더에서 $moveType을 $label(으)로 표시한다',
    ({ moveType, label }) => {
      render(<ChatHeader room={createRoom(moveType)} />)

      expect(screen.getByText(label)).toBeInTheDocument()
      expect(screen.queryByText(moveType)).not.toBeInTheDocument()
    },
  )
})
