'use client'

import Button from '@/components/common/button/Button'
import Pagination from '@/components/common/pagination/Pagination'
import { useMoverReviewKeywords } from '@/features/movers/hooks/useMoverReviewKeywords'
import { useMoverReviews } from '@/features/movers/hooks/useMoverReviews'
import type { MoverDetail } from '@/features/movers/types'
import { cn } from '@/lib/cn'
import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import RatingDistribution from './RatingDistribution'
import RatingStars from './RatingStars'
import ReviewList from './ReviewList'

type ReviewSectionProps = {
  mover: Pick<
    MoverDetail,
    'id' | 'averageRating' | 'reviewCount' | 'ratingCounts'
  >
  showEmptyHint?: boolean
  className?: string
}

const PAGE_SIZE = 5

export default function ReviewSection({
  mover,
  showEmptyHint = true,
  className,
}: ReviewSectionProps) {
  const [page, setPage] = useState(1)

  const [selectedKeywordId, setSelectedKeywordId] = useState<string | null>(
    null,
  )

  const canShowKeywords = mover.reviewCount >= 10

  const {
    keywords,
    isPending: isKeywordsPending,
    isError: isKeywordsError,
    refetch: refetchKeywords,
  } = useMoverReviewKeywords(mover.id, canShowKeywords)

  const activeKeywordId = canShowKeywords ? selectedKeywordId : null

  function handleKeywordSelect(keywordId: string) {
    setSelectedKeywordId((current) =>
      current === keywordId ? null : keywordId,
    )
    setPage(1)
  }

  function handleClearKeyword() {
    setSelectedKeywordId(null)
    setPage(1)
  }

  const {
    reviews,
    totalCount,
    totalPages,
    isPending,
    isFetching,
    isError,
    isPlaceholderData,
    refetch,
  } = useMoverReviews(mover.id, {
    page,
    pageSize: PAGE_SIZE,
    ...(activeKeywordId ? { keywordId: activeKeywordId } : {}),
  })

  return (
    <section
      className={cn(
        'flex flex-col gap-4 lg:border-t lg:border-line-100 lg:pt-10',
        className,
      )}
    >
      <h2 className="text-xl leading-8 font-semibold">리뷰</h2>

      {canShowKeywords && (
        <div className="flex flex-col gap-3">
          <h3 className="text-base font-semibold">리뷰 키워드</h3>

          {isKeywordsPending ? (
            <p role="status" className="text-sm text-gray-400">
              키워드를 불러오고 있습니다.
            </p>
          ) : isKeywordsError ? (
            <div className="flex items-center gap-3">
              <p role="alert" className="text-sm text-gray-400">
                리뷰 키워드를 불러오지 못했습니다.
              </p>
              <button
                type="button"
                onClick={() => refetchKeywords()}
                className="cursor-pointer text-sm font-medium text-primary-400"
              >
                다시 시도
              </button>
            </div>
          ) : keywords.length > 0 ? (
            <div className="flex flex-wrap gap-2" aria-label="리뷰 키워드 필터">
              <button
                type="button"
                aria-pressed={activeKeywordId === null}
                onClick={handleClearKeyword}
                className={cn(
                  'cursor-pointer rounded-full border px-4 py-2 text-sm font-medium',
                  activeKeywordId === null
                    ? 'border-primary-400 bg-primary-400 text-white'
                    : 'border-gray-200 bg-white text-gray-500',
                )}
              >
                전체
              </button>

              {keywords.map((keyword) => (
                <button
                  key={keyword.id}
                  type="button"
                  aria-pressed={activeKeywordId === keyword.id}
                  onClick={() => handleKeywordSelect(keyword.id)}
                  className={cn(
                    'cursor-pointer rounded-full border px-4 py-2 text-sm font-medium',
                    activeKeywordId === keyword.id
                      ? 'border-primary-400 bg-primary-400 text-white'
                      : 'border-gray-200 bg-white text-gray-500',
                  )}
                >
                  {keyword.name} {keyword.mentionCount}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      )}

      {isPending ? (
        <div
          role="status"
          className="flex min-h-60 flex-col items-center justify-center gap-4 md:min-h-80"
        >
          <LoaderCircle
            aria-hidden="true"
            className="size-8 animate-spin text-primary-400"
          />
          <p className="text-base text-gray-400 md:text-lg">
            리뷰를 불러오고 있습니다.
          </p>
        </div>
      ) : isError && reviews.length === 0 ? (
        <div className="flex min-h-60 flex-col items-center justify-center gap-4 md:min-h-80">
          <p role="alert" className="text-base text-gray-400 md:text-lg">
            리뷰를 불러오지 못했습니다.
          </p>
          <Button
            variant="outlined"
            disabled={isFetching}
            onClick={() => refetch()}
            className="h-10 w-auto rounded-xl px-5 text-sm lg:h-10 lg:w-auto"
          >
            다시 시도
          </Button>
        </div>
      ) : totalCount === 0 ? (
        activeKeywordId ? (
          <p className="py-10 text-center text-gray-400">
            선택한 키워드에 해당하는 리뷰가 없습니다.
          </p>
        ) : (
          <ReviewList
            reviews={[]}
            showEmptyHint={showEmptyHint}
            selectedKeywordId={activeKeywordId}
          />
        )
      ) : (
        <>
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-center gap-[18px]">
              <p className="text-4xl font-medium">
                {mover.averageRating.toFixed(1)}
              </p>
              <div>
                <RatingStars rating={mover.averageRating} isDecorative />
                <p className="text-sm leading-6 font-normal text-gray-500">
                  {activeKeywordId ? mover.reviewCount : totalCount}개의 리뷰
                </p>
              </div>
            </div>

            <RatingDistribution
              ratingCounts={mover.ratingCounts}
              totalCount={mover.reviewCount}
            />
          </div>

          <div className="relative">
            <ReviewList reviews={reviews} selectedKeywordId={activeKeywordId} />

            {isPlaceholderData && (
              <div
                role="status"
                className="absolute inset-0 flex items-center justify-center bg-white/60"
              >
                <LoaderCircle
                  aria-hidden="true"
                  className="size-8 animate-spin text-primary-400"
                />
                <span className="sr-only">리뷰를 불러오는 중입니다.</span>
              </div>
            )}
          </div>

          <div className="mt-9 mb-6 flex justify-center lg:mt-27 lg:mb-38">
            <Pagination
              page={page}
              onPageChange={setPage}
              totalPage={totalPages}
              disabled={isPlaceholderData}
            />
          </div>
        </>
      )}
    </section>
  )
}
