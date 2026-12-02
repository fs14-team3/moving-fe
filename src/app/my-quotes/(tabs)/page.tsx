'use client'

import Button from '@/components/common/button/Button'
import ConfirmModal from '@/components/common/modal/ConfirmModal'
import ConfirmQuoteModal from '@/components/common/modal/ConfirmQuoteModal'
import ActiveRequestSummary from '@/components/my-quotes/ActiveRequestSummary'
import ConfirmedQuoteCard from '@/components/my-quotes/ConfirmedQuoteCard'
import {
  Empty,
  LoadError,
  Loading,
  PageBody,
} from '@/components/my-quotes/PageState'
import PendingQuoteCard from '@/components/my-quotes/PendingQuoteCard'
import QuoteCompareModal from '@/components/quotes-compare/QuoteCompareModal'
import { useActiveMoveRequest } from '@/features/move-request/hooks/useActiveMoveRequest'
import { useDeleteMoveRequest } from '@/features/move-request/hooks/useDeleteMoveRequest'
import type { MoveRequestResponse } from '@/features/move-request/types'
import { useConfirmQuote } from '@/features/my-quotes/hooks/useConfirmQuote'
import { useConfirmedQuote } from '@/features/my-quotes/hooks/useConfirmedQuote'
import { usePendingQuotes } from '@/features/my-quotes/hooks/usePendingQuotes'
import { Lightbulb } from 'lucide-react'
import { useState } from 'react'

function NoQuotes() {
  return (
    <Empty>
      <p className="text-base text-gray-400 lg:text-lg">
        기사님들이 열심히 확인 중이에요
        <br />곧 견적이 도착할 거에요!
      </p>
    </Empty>
  )
}

function PendingQuoteList({ request }: { request: MoveRequestResponse }) {
  const { pendingQuotes, hasData, isPending, isError, refetch } =
    usePendingQuotes(request.id)
  const { mutate: confirmQuote, isPending: isConfirming } = useConfirmQuote()
  const [selectedQuoteId, setSelectedQuoteId] = useState<string | null>(null)
  const closeConfirmModal = () => setSelectedQuoteId(null)
  const [isComparisonOpen, setIsComparisonOpen] = useState(false)

  if (isPending) return <Loading label="받은 견적을 불러오고 있습니다." />

  // 다시 불러오기만 실패했다면 이미 받은 목록을 그대로 보여준다.
  if (isError && !hasData) {
    return (
      <LoadError
        message="받은 견적을 불러오지 못했습니다."
        onRetry={() => refetch()}
      />
    )
  }

  if (pendingQuotes.length === 0) return <NoQuotes />

  return (
    <>
      {pendingQuotes.length > 1 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setIsComparisonOpen(true)}
            className="flex cursor-pointer items-center gap-1 p-4 text-sm leading-6 font-medium text-black-400 hover:text-black-100 hover:underline md:text-base md:font-semibold"
          >
            <Lightbulb className="size-4 md:size-5" />
            견적 비교하기
          </button>
        </div>
      )}

      <ul className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        {pendingQuotes.map((quote) => (
          <li key={quote.id}>
            <PendingQuoteCard
              quote={quote}
              moveType={request.moveType}
              onConfirm={() => setSelectedQuoteId(quote.id)}
              confirmDisabled={isConfirming}
            />
          </li>
        ))}
      </ul>

      <QuoteCompareModal
        open={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        requestId={request.id}
        pendingQuotes={pendingQuotes}
      />

      <ConfirmQuoteModal
        open={selectedQuoteId !== null}
        onClose={closeConfirmModal}
        isConfirming={isConfirming}
        onConfirm={() => {
          if (!selectedQuoteId) return
          confirmQuote(selectedQuoteId, { onSettled: closeConfirmModal })
        }}
      />
    </>
  )
}

// 견적을 확정한 요청은 이사일 전까지 받았던 견적에 나오지 않아서 여기서 확정 견적을 보여준다.
function ConfirmedQuote({ request }: { request: MoveRequestResponse }) {
  const { confirmedQuote, hasData, isPending, isError, refetch } =
    useConfirmedQuote(request.id)

  if (isPending) return <Loading label="확정한 견적을 불러오고 있습니다." />

  if (isError && !hasData) {
    return (
      <LoadError
        message="확정한 견적을 불러오지 못했습니다."
        onRetry={() => refetch()}
      />
    )
  }

  if (!confirmedQuote) {
    return (
      <Empty>
        <p className="text-base text-gray-400 lg:text-lg">
          확정한 견적을 찾지 못했어요
        </p>
      </Empty>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
      <ConfirmedQuoteCard quote={confirmedQuote} moveType={request.moveType} />
    </div>
  )
}

export default function PendingQuotesPage() {
  const { activeMoveRequest, isPending, isError, isRefetching, refetch } =
    useActiveMoveRequest()
  const { mutate: deleteRequest, isPending: isDeleting } =
    useDeleteMoveRequest()
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  if (isPending) {
    return (
      <PageBody>
        <Loading label="진행 중인 견적 요청을 불러오고 있습니다." />
      </PageBody>
    )
  }

  // 성공하면 요청 또는 null이 오므로, undefined는 처음부터 불러오지 못한 것이다.
  if (isError && activeMoveRequest === undefined) {
    return (
      <PageBody>
        <LoadError
          message="진행 중인 견적 요청을 불러오지 못했습니다."
          onRetry={() => {
            if (!isRefetching) void refetch()
          }}
        />
      </PageBody>
    )
  }

  if (!activeMoveRequest) {
    return (
      <PageBody>
        <Empty>
          <p className="text-base text-gray-400 lg:text-lg">
            진행 중인 견적 요청이 없어요
          </p>
          <Button href="/request" className="w-auto px-8 lg:w-auto">
            견적 요청하기
          </Button>
        </Empty>
      </PageBody>
    )
  }

  // 견적이 하나라도 도착한 요청은 BE에서 삭제를 막는다.
  const canDelete =
    activeMoveRequest.status === 'PENDING' && activeMoveRequest.quoteCount === 0

  return (
    <>
      <ActiveRequestSummary
        request={activeMoveRequest}
        onDelete={canDelete ? () => setIsDeleteOpen(true) : undefined}
      />
      <ConfirmModal
        open={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={() =>
          deleteRequest(activeMoveRequest.id, {
            onSettled: () => setIsDeleteOpen(false),
          })
        }
        isPending={isDeleting}
        title="견적 요청 삭제"
        confirmLabel="삭제하기"
      >
        견적 요청을 삭제할까요?
        <br />
        삭제한 요청은 되돌릴 수 없어요.
      </ConfirmModal>
      <PageBody>
        {/* 견적을 확정한 요청은 이사일이 지나면 받았던 견적 탭으로 옮겨 간다. */}
        {activeMoveRequest.status === 'PENDING' ? (
          <PendingQuoteList request={activeMoveRequest} />
        ) : (
          <ConfirmedQuote request={activeMoveRequest} />
        )}
      </PageBody>
    </>
  )
}
