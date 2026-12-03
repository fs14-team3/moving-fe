'use client'

import { useCallback, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useQueryClient, type InfiniteData } from '@tanstack/react-query'
import { queryKeys } from '@/lib/queryKeys'
import ChatHeader from '@/components/chat/ChatHeader'
import ChatMessageInput from '@/components/chat/ChatMessageInput'
import ChatMessageList from '@/components/chat/ChatMessageList'
import { useCurrentUser } from '@/features/auth/hooks/useCurrentUser'
import { useChatRooms } from '@/features/chat/hooks/useChatRooms'
import { useChatMessages } from '@/features/chat/hooks/useChatMessages'
import { useSendChatMessage } from '@/features/chat/hooks/useSendChatMessage'
import { useMarkChatRoomAsRead } from '@/features/chat/hooks/useMarkChatRoomAsRead'
import { useChatRoomSocket } from '@/features/chat/hooks/useChatRoomSocket'
import type { ChatMessageListResponse } from '@/features/chat/types'
import {
  createChatImageUploads,
  uploadChatImage,
  type ChatImageContentType,
} from '@/features/chat/api'

export default function ChatDetailPage() {
  const params = useParams<{ chatRoomId: string }>()
  const queryClient = useQueryClient()
  const chatRoomId = params.chatRoomId

  const { user, isPending: isUserPending } = useCurrentUser()
  const {
    rooms,
    isPending: isRoomsPending,
    isError: isRoomsError,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = useChatRooms()

  const room = rooms.find((item) => item.id === chatRoomId)

  useEffect(() => {
    if (
      !user ||
      isUserPending ||
      isRoomsPending ||
      isRoomsError ||
      room ||
      !hasNextPage ||
      isFetchingNextPage ||
      isFetchNextPageError
    ) {
      return
    }

    void fetchNextPage()
  }, [
    user,
    isUserPending,
    isRoomsPending,
    isRoomsError,
    room,
    rooms.length,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  ])

  const {
    data: messageResponse,
    isPending: isMessagesPending,
    isError: isMessagesError,
    fetchNextPage: fetchPreviousMessages,
    hasNextPage: hasPreviousMessages,
    isFetchingNextPage: isFetchingPreviousMessages,
    isFetchNextPageError: isPreviousMessagesError,
  } = useChatMessages(chatRoomId, Boolean(room && user))

  const sendMessage = useSendChatMessage(chatRoomId)
  const { mutate: markAsRead } = useMarkChatRoomAsRead(chatRoomId)

  const roomId = room?.id
  const userId = user?.id

  const shouldMarkAsReadWhenVisible = useRef(false)
  const initialReadRoomIdRef = useRef<string | null>(null)

  const markAsReadWhenVisible = useCallback(() => {
    if (document.visibilityState !== 'visible') {
      shouldMarkAsReadWhenVisible.current = true
      return
    }

    shouldMarkAsReadWhenVisible.current = false
    markAsRead()
  }, [markAsRead])

  useEffect(() => {
    if (
      !roomId ||
      !userId ||
      isMessagesPending ||
      isMessagesError ||
      !messageResponse
    ) {
      return
    }

    if (initialReadRoomIdRef.current === roomId) {
      return
    }

    initialReadRoomIdRef.current = roomId
    markAsReadWhenVisible()
  }, [
    roomId,
    userId,
    isMessagesPending,
    isMessagesError,
    messageResponse,
    markAsReadWhenVisible,
  ])

  useEffect(() => {
    function handleVisibilityChange() {
      if (
        document.visibilityState === 'visible' &&
        shouldMarkAsReadWhenVisible.current
      ) {
        markAsReadWhenVisible()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [markAsReadWhenVisible])

  useChatRoomSocket({
    chatRoomId,
    enabled: Boolean(
      user &&
      room &&
      !isUserPending &&
      !isRoomsPending &&
      !isMessagesPending &&
      !isMessagesError &&
      messageResponse,
    ),
    onMessage: (message) => {
      let isNewMessage = false

      queryClient.setQueryData<
        InfiniteData<ChatMessageListResponse, string | undefined>
      >(queryKeys.chats.messages(chatRoomId), (previous) => {
        if (!previous) {
          return previous
        }

        const isDuplicate = previous.pages.some((page) =>
          page.items.some((item) => item.id === message.id),
        )

        if (isDuplicate) {
          return previous
        }

        isNewMessage = true

        const newMessage = {
          id: message.id,
          chatRoomId: message.chatRoomId,
          senderId: message.senderId,
          senderName: message.senderName,
          content: message.content,
          createdAt: message.createdAt,
          images: message.images,
        }

        return {
          ...previous,
          pages: previous.pages.map((page, index) =>
            index === 0
              ? { ...page, items: [...page.items, newMessage] }
              : page,
          ),
        }
      })

      if (isNewMessage && message.senderId !== userId) {
        markAsReadWhenVisible()
      }
    },
  })

  if (
    isUserPending ||
    isRoomsPending ||
    (!room && (hasNextPage || isFetchingNextPage) && !isFetchNextPageError)
  ) {
    return (
      <main className="flex min-h-page items-center justify-center text-sm text-gray-500">
        채팅방을 불러오는 중입니다.
      </main>
    )
  }

  if (!room && isFetchNextPageError) {
    return (
      <main className="flex min-h-page flex-col items-center justify-center px-4 text-center">
        <p className="font-semibold text-red-500">
          채팅방을 찾기 위한 목록을 불러오지 못했습니다.
        </p>
        <button
          type="button"
          onClick={() => void fetchNextPage()}
          className="mt-4 text-sm font-semibold text-primary-400 hover:underline"
        >
          다시 시도
        </button>
      </main>
    )
  }

  if (!user || isRoomsError || !room) {
    return (
      <main className="flex min-h-page flex-col items-center justify-center px-4 text-center">
        <p className="font-semibold text-black-300">
          채팅방을 찾을 수 없습니다.
        </p>
        <Link
          href="/chats"
          className="mt-4 text-sm font-semibold text-primary-400 hover:underline"
        >
          채팅 목록으로 돌아가기
        </Link>
      </main>
    )
  }

  const isReadOnly = room.quote.status === 'NOT_SELECTED'
  const messages = messageResponse?.pages.flatMap((page) => page.items) ?? []

  async function handleSend(content: string, files: File[]) {
    const groupedFiles = new Map<ChatImageContentType, File[]>()

    for (const file of files) {
      const contentType = file.type as ChatImageContentType
      const group = groupedFiles.get(contentType) ?? []

      group.push(file)
      groupedFiles.set(contentType, group)
    }

    const uploadIdsByFile = new Map<File, string>()

    for (const [contentType, groupFiles] of groupedFiles) {
      const uploads = await createChatImageUploads(
        chatRoomId,
        groupFiles.length,
        contentType,
      )

      if (uploads.length !== groupFiles.length) {
        throw new Error('이미지 업로드 정보가 올바르지 않습니다.')
      }

      await Promise.all(
        uploads.map(async (upload, index) => {
          const file = groupFiles[index]

          await uploadChatImage(upload, file)
          uploadIdsByFile.set(file, upload.uploadId)
        }),
      )
    }

    const imageUploadIds = files.map((file) => {
      const uploadId = uploadIdsByFile.get(file)

      if (!uploadId) {
        throw new Error('이미지 업로드에 실패했습니다.')
      }

      return uploadId
    })

    await sendMessage.mutateAsync({
      content,
      imageUploadIds,
    })
  }

  return (
    <main className="min-h-page px-3 py-4 md:px-8 md:py-8">
      <div className="mx-auto flex h-[calc(100dvh-150px)] min-h-120 max-w-5xl flex-col overflow-hidden rounded-xl border border-line-200 bg-white md:h-[calc(100dvh-170px)]">
        <ChatHeader room={room} />

        {isMessagesPending ? (
          <div className="flex min-h-0 flex-1 items-center justify-center text-sm text-gray-500">
            메시지를 불러오는 중입니다.
          </div>
        ) : isMessagesError ? (
          <div className="flex min-h-0 flex-1 items-center justify-center text-sm text-red-500">
            메시지를 불러오지 못했습니다.
          </div>
        ) : (
          <ChatMessageList
            messages={messages}
            currentUserId={user.id}
            isReadOnly={isReadOnly}
            otherParticipantName={room.otherParticipant.name}
            hasPreviousPage={Boolean(hasPreviousMessages)}
            isFetchingPreviousPage={isFetchingPreviousMessages}
            isPreviousMessagesError={isPreviousMessagesError}
            fetchPreviousPage={fetchPreviousMessages}
          />
        )}

        {isReadOnly ? (
          <div className="border-t border-line-100 bg-background-200 px-4 py-4 text-center text-sm text-gray-500">
            선택되지 않은 견적의 채팅방입니다. 이전 대화만 확인할 수 있습니다.
          </div>
        ) : (
          <ChatMessageInput
            onSend={handleSend}
            disabled={
              sendMessage.isPending || isMessagesPending || isMessagesError
            }
          />
        )}
      </div>
    </main>
  )
}
