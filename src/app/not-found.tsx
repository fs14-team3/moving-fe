import Button from '@/components/common/button/Button'
import Image from 'next/image'

export default function NotFound() {
  return (
    <div className="flex min-h-page flex-col items-center justify-center px-6 py-16 text-center">
      <div
        aria-hidden="true"
        className="flex items-end justify-center gap-1 md:gap-3"
      >
        <span className="text-8xl leading-none font-bold text-primary-400 md:text-9xl">
          4
        </span>
        <Image
          src="/assets/images/character-box.webp"
          alt=""
          width={550}
          height={801}
          priority
          className="h-26 w-auto md:h-45"
        />
        <span className="text-8xl leading-none font-bold text-primary-400 md:text-9xl">
          4
        </span>
      </div>

      <h1 className="mt-8 text-xl font-semibold text-black-400 md:mt-10 md:text-2xl">
        페이지를 찾을 수 없어요
      </h1>
      <p className="mt-2 text-sm leading-6 text-gray-500 md:text-base">
        주소가 잘못되었거나 이사 간 페이지예요.
        <br />
        아래 버튼으로 다시 시작해 보세요.
      </p>

      <div className="mt-8 flex w-full max-w-82 flex-col gap-2 md:mt-10 md:max-w-none md:flex-row md:justify-center md:gap-3">
        <Button href="/" className="w-full md:w-40 lg:w-40">
          홈으로 가기
        </Button>
        <Button
          href="/movers"
          variant="outlined"
          className="w-full md:w-40 lg:w-40"
        >
          기사님 찾기
        </Button>
      </div>
    </div>
  )
}
