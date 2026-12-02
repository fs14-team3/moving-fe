import { fireEvent, render, screen } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import type { ChatMessage } from '@/features/chat/types'
import ChatMessageList from './ChatMessageList'

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()

  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }

  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
  }
})

vi.mock('next/image', () => ({
  default: ({
    fill,
    unoptimized,
    ...props
  }: React.ComponentProps<'img'> & {
    fill?: boolean
    unoptimized?: boolean
  }) => {
    void fill
    void unoptimized

    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt ?? ''} />
  },
}))

const messages: ChatMessage[] = [
  {
    id: 'message-1',
    chatRoomId: 'chat-room-1',
    senderId: 'user-1',
    senderName: '나',
    content: '사진을 확인해 주세요.',
    createdAt: '2026-11-27T09:00:00.000Z',
    images: [
      {
        id: 'image-1',
        url: 'https://example.com/image-1.jpg',
        contentType: 'image/jpeg',
        createdAt: '2026-11-27T09:00:00.000Z',
      },
      {
        id: 'image-2',
        url: 'https://example.com/image-2.jpg',
        contentType: 'image/jpeg',
        createdAt: '2026-11-27T09:00:00.000Z',
      },
    ],
  },
]

describe('ChatMessageList', () => {
  it('메시지 내용과 첨부 이미지 썸네일을 표시한다', () => {
    render(
      <ChatMessageList
        messages={messages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
      />,
    )

    expect(screen.getByText('사진을 확인해 주세요.')).toBeInTheDocument()
    expect(screen.getByAltText('첨부 이미지 1')).toBeInTheDocument()
    expect(screen.getByAltText('첨부 이미지 2')).toBeInTheDocument()
  })

  it('이미지 전용 메시지는 빈 텍스트 대신 이미지를 표시한다', () => {
    const imageOnlyMessages = [{ ...messages[0], content: '' }]

    render(
      <ChatMessageList
        messages={imageOnlyMessages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
      />,
    )

    expect(
      screen.getByRole('button', { name: '첨부 이미지 1 크게 보기' }),
    ).toBeInTheDocument()
    expect(screen.queryByText('사진을 확인해 주세요.')).not.toBeInTheDocument()
  })

  it('이미지를 누르면 확대 모달을 열고 다음 이미지로 이동한다', () => {
    render(
      <ChatMessageList
        messages={messages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
      />,
    )

    fireEvent.click(
      screen.getByRole('button', { name: '첨부 이미지 1 크게 보기' }),
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('1 / 2')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '다음 이미지' }))

    expect(screen.getByText('2 / 2')).toBeInTheDocument()
    expect(
      screen.getAllByRole('img', { name: '첨부 이미지 2' })[1],
    ).toBeInTheDocument()
  })

  it('첫 이미지에서는 이전 버튼을 표시하지 않는다', () => {
    render(
      <ChatMessageList
        messages={messages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
      />,
    )

    fireEvent.click(
      screen.getByRole('button', { name: '첨부 이미지 1 크게 보기' }),
    )

    expect(
      screen.queryByRole('button', { name: '이전 이미지' }),
    ).not.toBeInTheDocument()
  })
  it('일반 채팅방에 대화가 없으면 첫 메시지 안내를 표시한다', () => {
    render(
      <ChatMessageList
        messages={[]}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
      />,
    )

    expect(
      screen.getByText('아직 대화가 없습니다. 첫 메시지를 보내 보세요.'),
    ).toBeInTheDocument()
  })

  it('읽기 전용 채팅방에 대화가 없으면 중립 안내를 표시한다', () => {
    render(
      <ChatMessageList
        messages={[]}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
        isReadOnly
      />,
    )

    expect(screen.getByText('주고받은 대화가 없습니다.')).toBeInTheDocument()

    expect(
      screen.queryByText('아직 대화가 없습니다. 첫 메시지를 보내 보세요.'),
    ).not.toBeInTheDocument()
  })

  it('상대방 메시지에는 메시지 작성자 이름 대신 채팅방 상대방 이름을 표시한다', () => {
    const incomingMessages = [
      {
        ...messages[0],
        senderId: 'user-2',
        senderName: 'Real Name',
      },
    ]

    render(
      <ChatMessageList
        messages={incomingMessages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
      />,
    )

    expect(screen.getByText('Mover Nickname')).toBeInTheDocument()
    expect(screen.queryByText('Real Name')).not.toBeInTheDocument()
  })

  it('위로 스크롤하면 이전 메시지를 요청한다', () => {
    const fetchPreviousPage = vi.fn().mockResolvedValue(undefined)

    const { container } = render(
      <ChatMessageList
        messages={messages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
        hasPreviousPage
        fetchPreviousPage={fetchPreviousPage}
      />,
    )

    const scrollContainer = container.querySelector('.overflow-y-auto')

    expect(scrollContainer).not.toBeNull()

    Object.defineProperty(scrollContainer, 'scrollHeight', {
      configurable: true,
      value: 300,
    })
    Object.defineProperty(scrollContainer, 'clientHeight', {
      configurable: true,
      value: 100,
    })

    Object.defineProperty(scrollContainer, 'scrollTop', {
      configurable: true,
      writable: true,
      value: 0,
    })

    fireEvent.scroll(scrollContainer!)

    expect(fetchPreviousPage).toHaveBeenCalledTimes(1)
  })

  it('이전 메시지가 추가되면 기존 스크롤 위치를 유지한다', () => {
    const fetchPreviousPage = vi.fn().mockResolvedValue(undefined)

    const { container, rerender } = render(
      <ChatMessageList
        messages={messages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
        hasPreviousPage
        fetchPreviousPage={fetchPreviousPage}
      />,
    )

    const scrollContainer = container.querySelector('.overflow-y-auto')

    expect(scrollContainer).not.toBeNull()

    let scrollHeight = 300

    Object.defineProperty(scrollContainer, 'scrollHeight', {
      configurable: true,
      get: () => scrollHeight,
    })
    Object.defineProperty(scrollContainer, 'clientHeight', {
      configurable: true,
      value: 100,
    })
    Object.defineProperty(scrollContainer, 'scrollTop', {
      configurable: true,
      writable: true,
      value: 0,
    })

    fireEvent.scroll(scrollContainer!)

    expect(fetchPreviousPage).toHaveBeenCalledTimes(1)

    scrollHeight = 500

    rerender(
      <ChatMessageList
        messages={[
          {
            ...messages[0],
            id: 'older-message',
            createdAt: '2026-11-27T08:00:00.000Z',
          },
          ...messages,
        ]}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
        hasPreviousPage
        fetchPreviousPage={fetchPreviousPage}
      />,
    )

    expect(scrollContainer?.scrollTop).toBe(200)
  })

  it('loads previous messages when scrolling near the top', () => {
    const fetchPreviousPage = vi.fn().mockResolvedValue(undefined)

    const { container } = render(
      <ChatMessageList
        messages={messages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
        hasPreviousPage
        fetchPreviousPage={fetchPreviousPage}
      />,
    )

    const scrollContainer = container.querySelector(
      '.overflow-y-auto',
    ) as HTMLDivElement

    Object.defineProperties(scrollContainer, {
      scrollHeight: { configurable: true, value: 500 },
      clientHeight: { configurable: true, value: 300 },
      scrollTop: { configurable: true, writable: true, value: 0 },
    })

    fireEvent.scroll(scrollContainer)

    expect(fetchPreviousPage).toHaveBeenCalledTimes(1)
  })

  it('preserves scroll position when previous messages are prepended', () => {
    const fetchPreviousPage = vi.fn().mockResolvedValue(undefined)

    const { container, rerender } = render(
      <ChatMessageList
        messages={messages}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
        hasPreviousPage
        fetchPreviousPage={fetchPreviousPage}
      />,
    )

    const scrollContainer = container.querySelector(
      '.overflow-y-auto',
    ) as HTMLDivElement

    Object.defineProperties(scrollContainer, {
      scrollHeight: { configurable: true, writable: true, value: 500 },
      clientHeight: { configurable: true, value: 300 },
      scrollTop: { configurable: true, writable: true, value: 50 },
    })

    fireEvent.scroll(scrollContainer)

    const olderMessage: ChatMessage = {
      ...messages[0],
      id: 'older-message',
      createdAt: '2026-11-27T08:00:00.000Z',
    }

    Object.defineProperty(scrollContainer, 'scrollHeight', {
      configurable: true,
      writable: true,
      value: 800,
    })

    rerender(
      <ChatMessageList
        messages={[olderMessage, ...messages]}
        currentUserId="user-1"
        otherParticipantName="Mover Nickname"
        hasPreviousPage
        fetchPreviousPage={fetchPreviousPage}
      />,
    )

    expect(scrollContainer.scrollTop).toBe(350)
  })
})
