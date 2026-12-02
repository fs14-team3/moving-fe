import Button from '@/components/common/button/Button'
import QuoteBadges from '@/components/my-quotes/QuoteBadges'
import QuoteMoverInfo from '@/components/my-quotes/QuoteMoverInfo'
import type { ServiceType } from '@/constants/services'
import type { CustomerQuote } from '@/features/my-quotes/api'
import { CircleCheck } from 'lucide-react'

type ConfirmedQuoteCardProps = {
  quote: CustomerQuote
  // 견적을 받은 요청의 이사 유형
  moveType: ServiceType
}

// 일반 유저가 확정한 견적 카드. 이사일 전까지 대기 중인 견적 탭에서 보여준다.
export default function ConfirmedQuoteCard({
  quote,
  moveType,
}: ConfirmedQuoteCardProps) {
  const { mover } = quote

  // 화면 표시용 데이터
  const intro = mover.intro?.trim() || '등록된 소개가 없습니다.'
  const nickname = mover.nickname?.trim() || '익명'

  return (
    <article className="rounded-2xl bg-white px-5 py-6 shadow-sm lg:px-6 lg:py-7">
      <div className="flex items-start justify-between gap-2">
        <QuoteBadges moveType={moveType} isDesignated={quote.isDesignated} />
        <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary-400 lg:text-base">
          <CircleCheck
            aria-hidden="true"
            className="size-4 fill-primary-400 text-white"
          />
          확정견적
        </span>
      </div>

      <h3 className="mt-3 line-clamp-1 text-base font-semibold text-black-400 lg:mt-4 lg:text-lg">
        {intro}
      </h3>

      <QuoteMoverInfo
        mover={mover}
        className="mt-3 border-b border-line-100 pb-4 lg:mt-4 lg:pb-5"
      />

      <div className="mt-4 flex items-center justify-between lg:mt-5">
        <span className="text-sm text-black-300 lg:text-base">견적 금액</span>
        <strong className="text-lg font-bold text-black-400 lg:text-2xl">
          {quote.price.toLocaleString('ko-KR')}원
        </strong>
      </div>

      <Button
        href={`/my-quotes/${quote.id}`}
        aria-label={`${nickname} 기사님 확정 견적 상세보기`}
        className="mt-6 h-12 w-full rounded-xl text-sm md:text-base lg:mt-8 lg:h-14 lg:w-full lg:text-base"
      >
        상세보기
      </Button>
    </article>
  )
}
