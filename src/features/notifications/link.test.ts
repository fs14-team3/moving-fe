import { getNotificationHref } from '@/features/notifications/link'
import { describe, expect, it } from 'vitest'

describe('getNotificationHref', () => {
  it.each([
    ['CUSTOMER', 'NEW_QUOTE', '/my-quotes/quote-1'],
    ['CUSTOMER', 'QUOTE_CONFIRMED', '/my-quotes/quote-1'],
    ['MOVER', 'NEW_DESIGNATED_REQUEST', '/mover/requests'],
    ['MOVER', 'QUOTE_CONFIRMED', '/mover/quotes/quote-1'],
    ['MOVER', 'DAMAGE_REPORTED', '/mover/quotes/quote-1'],
    ['CUSTOMER', 'DESIGNATED_REQUEST_REJECTED', '/my-quotes'],
  ] as const)('%s의 %s 알림은 %s로 연결한다', (role, type, href) => {
    expect(getNotificationHref({ type, quoteId: 'quote-1' }, role)).toBe(href)
  })

  it.each(['NEW_QUOTE', 'QUOTE_CONFIRMED', 'DAMAGE_REPORTED'] as const)(
    '견적 id가 없는 %s 알림은 연결하지 않는다',
    (type) => {
      expect(
        getNotificationHref({ type, quoteId: null }, 'CUSTOMER'),
      ).toBeNull()
    },
  )

  it('지정 견적 반려 알림은 견적 id가 없어도 내 견적 관리로 연결한다', () => {
    expect(
      getNotificationHref(
        { type: 'DESIGNATED_REQUEST_REJECTED', quoteId: null },
        'CUSTOMER',
      ),
    ).toBe('/my-quotes')
  })

  it('이사 예정일 알림은 연결하지 않는다', () => {
    expect(
      getNotificationHref({ type: 'MOVE_DAY', quoteId: null }, 'CUSTOMER'),
    ).toBeNull()
  })
})
