import type { components } from '@/lib/api-schema'

export type ReviewBaseKey = components['schemas']['ReviewKeywordBaseKey']

export const REVIEW_BASE_KEY_OPTIONS: {
  label: string
  value: ReviewBaseKey
}[] = [
  { value: 'PUNCTUALITY', label: '시간 준수' },
  { value: 'PACKING', label: '포장' },
  { value: 'HANDLING', label: '물품 취급' },
  { value: 'EFFICIENCY', label: '작업 효율' },
  { value: 'COMMUNICATION', label: '의사소통' },
  { value: 'PRICE', label: '가격' },
  { value: 'PROFESSIONALISM', label: '전문성' },
]
