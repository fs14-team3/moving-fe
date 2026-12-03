'use client'

import { TOAST_MESSAGES } from '@/constants/ToastMessage'
import { useCurrentUser } from '@/features/auth/hooks/useCurrentUser'
import { useAddFavorite } from '@/features/favorites/hooks/useAddFavorite'
import { useRemoveFavorite } from '@/features/favorites/hooks/useRemoveFavorite'
import type { Mover } from '@/features/movers/types'
import { Check, Heart, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { toast } from 'sonner'
import ServiceTypeChip from './ServiceTypeChip'

type MoverCardProps = {
  mover: Mover
  selected?: boolean
  onSelect?: () => void
}

export default function MoverCard({
  mover,
  selected = false,
  onSelect,
}: MoverCardProps) {
  // API 상태
  const { user, isPending: isUserPending } = useCurrentUser()
  const { mutate: addFavorite, isPending: isAddingFavorite } = useAddFavorite(
    mover.id,
  )
  const { mutate: removeFavorite, isPending: isRemovingFavorite } =
    useRemoveFavorite(mover.id)

  const isFavoritePending = isAddingFavorite || isRemovingFavorite
  const isFavoriteDisabled = isUserPending || isFavoritePending

  // 화면 표시용 데이터
  const serviceTypes = mover.serviceTypes ?? []
  const intro = mover.intro?.trim() || '등록된 소개가 없습니다.'
  const description = mover.description?.trim() || '등록된 설명이 없습니다.'
  const nickname = mover.nickname?.trim() || '익명'
  const isFavorite = mover.isFavorite
  const favoriteCount = mover.favoriteCount
  const rating = mover.averageRating.toFixed(1)
  const careerYears =
    mover.careerYears !== null ? `${mover.careerYears}년` : '-'

  // 핸들러
  function handleFavorite() {
    if (!user) {
      toast.info(TOAST_MESSAGES.favorite.loginRequired)
      return
    }

    if (user.role !== 'CUSTOMER') {
      toast.info(TOAST_MESSAGES.favorite.customerOnly)
      return
    }

    if (!user.hasProfile) {
      toast.info(TOAST_MESSAGES.favorite.profileRequired)
      return
    }

    if (isFavorite) {
      removeFavorite()
      return
    }

    addFavorite()
  }

  return (
    <div className="relative flex flex-col gap-2 rounded-2xl bg-white p-5 shadow-[2px_2px_10px_0_rgba(220,220,220,0.2),-2px_-2px_10px_0_rgba(220,220,220,0.2)] transition-shadow has-[a:hover]:shadow-md md:px-7 md:py-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {serviceTypes.map((serviceType) => (
            <ServiceTypeChip serviceType={serviceType} key={serviceType} />
          ))}
        </div>

        {onSelect && (
          <label className="relative z-10 flex size-5 shrink-0 cursor-pointer">
            <input
              type="checkbox"
              checked={selected}
              onChange={onSelect}
              aria-label={`${nickname} 기사님 선택`}
              className="peer size-5 appearance-none rounded-sm border border-line-200 bg-white checked:border-primary-400 checked:bg-primary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
            />
            <Check
              aria-hidden="true"
              strokeWidth={3}
              className="pointer-events-none absolute inset-0 m-auto hidden size-3.5 text-white peer-checked:block"
            />
          </label>
        )}
      </div>
      <div className="grid grid-cols-[50px_minmax(0,1fr)] gap-x-2 gap-y-4 md:grid-cols-[134px_minmax(0,1fr)] md:gap-x-5">
        <Image
          src={mover.imageUrl ?? '/assets/images/profile.png'}
          width={50}
          height={50}
          alt=""
          className="col-start-1 row-start-2 size-[50px] shrink-0 rounded-xl object-cover md:row-span-2 md:row-start-1 md:size-[134px]"
        />

        <div className="col-span-2 row-start-1 border-b border-line-100 pb-4 md:col-span-1 md:col-start-2 md:row-start-1 md:border-none md:pb-0">
          <h2 className="leading-6 font-semibold md:text-xl md:leading-8">
            {intro}
          </h2>
          <p className="line-clamp-2 text-xs leading-5 font-medium text-gray-500 md:text-sm md:font-normal">
            {description}
          </p>
        </div>

        <div className="col-start-2 row-start-2 grid grid-cols-[minmax(0,1fr)_auto] gap-y-1 md:col-start-2 md:row-start-2">
          <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-1">
            <Image
              src="/assets/icons/mover_badge.png"
              width={24}
              height={24}
              alt=""
              className="shrink-0"
            />
            <p className="truncate text-sm leading-6 font-semibold">
              {nickname} 기사님
            </p>
          </div>
          <div className="col-span-2 row-start-2 flex items-center gap-2 md:col-span-1 md:col-start-1">
            <div className="flex items-center gap-[2px]">
              <Star
                aria-hidden="true"
                className="size-[14px] fill-yellow-400 text-yellow-400"
              />
              <p className="text-xs leading-5 font-medium">{rating}</p>
              <p className="text-xs leading-5 font-medium text-gray-400">
                ({mover.reviewCount})
              </p>
            </div>
            <p className="relative px-2 text-xs leading-5 font-medium before:absolute before:inset-y-1 before:left-0 before:w-px before:bg-line-200 after:absolute after:inset-y-1 after:right-0 after:w-px after:bg-line-200">
              <span className="text-gray-400">경력</span> {careerYears}
            </p>
            <p className="text-xs leading-5 font-medium">
              {mover.confirmedCount}건{' '}
              <span className="text-gray-400">확정</span>
            </p>
          </div>
          <div className="col-start-2 row-start-1 flex items-center gap-1 justify-self-end md:row-start-2">
            <button
              type="button"
              aria-label={isFavorite ? '찜 해제' : '찜하기'}
              disabled={isFavoriteDisabled}
              onClick={handleFavorite}
              className="relative z-10 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Heart
                aria-hidden="true"
                className={
                  isFavorite
                    ? 'size-4 fill-red-500 text-red-500'
                    : 'size-4 fill-transparent text-gray-300'
                }
              />
            </button>
            <p className="text-sm leading-6 font-normal text-gray-500">
              {favoriteCount}
            </p>
          </div>
        </div>
      </div>
      <Link
        href={`/movers/${mover.id}`}
        aria-label={`${nickname} 기사님 상세 보기`}
        className="absolute inset-0 rounded-2xl"
      />
    </div>
  )
}
