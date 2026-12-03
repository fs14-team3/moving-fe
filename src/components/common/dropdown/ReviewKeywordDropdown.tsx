import {
  REVIEW_BASE_KEY_OPTIONS,
  type ReviewBaseKey,
} from '@/constants/reviewBaseKeys'
import type { Option } from '@/lib/options'
import Dropdown from './Dropdown'

type ReviewKeywordFilterValue = ReviewBaseKey | 'all'

type ReviewKeywordDropdownProps = {
  value?: ReviewKeywordFilterValue
  onChange?: (value: ReviewKeywordFilterValue) => void
}

const REVIEW_KEYWORD_OPTIONS: Option<ReviewKeywordFilterValue>[] = [
  { label: '전체', value: 'all' },
  ...REVIEW_BASE_KEY_OPTIONS,
]

export default function ReviewKeywordDropdown({
  value,
  onChange,
}: ReviewKeywordDropdownProps) {
  return (
    <Dropdown
      placeholder="리뷰 키워드"
      options={REVIEW_KEYWORD_OPTIONS}
      variant="service"
      value={value}
      onChange={(nextValue) =>
        onChange?.(nextValue as ReviewKeywordFilterValue)
      }
    />
  )
}
