export async function copyCurrentLink() {
  await navigator.clipboard.writeText(window.location.href)
}

function toAbsoluteImageUrl(imageUrl: string) {
  return imageUrl.startsWith('http')
    ? imageUrl
    : `${window.location.origin}${imageUrl}`
}

export function shareToKakao({
  title,
  description,
  imageUrl,
  buttonTitle,
}: {
  title: string
  description: string
  imageUrl: string
  buttonTitle: string
}) {
  const Kakao = window.Kakao
  if (!Kakao) {
    console.error('[Kakao] SDK가 로드되지 않았습니다.')
    return
  }
  if (!Kakao.isInitialized()) {
    console.error('[Kakao] SDK가 초기화되지 않았습니다. JS 키를 확인하세요.')
    return
  }

  const currentUrl = window.location.href

  try {
    Kakao.Share.sendDefault({
      objectType: 'feed',
      content: {
        title,
        description,
        imageUrl: toAbsoluteImageUrl(imageUrl),
        link: {
          mobileWebUrl: currentUrl,
          webUrl: currentUrl,
        },
      },
      buttons: [
        {
          title: buttonTitle,
          link: {
            mobileWebUrl: currentUrl,
            webUrl: currentUrl,
          },
        },
      ],
    })
  } catch (error) {
    console.error('[Kakao] 공유 요청에 실패했습니다.', error)
    return
  }

  return true
}

export function shareToFacebook() {
  const shareUrl = encodeURIComponent(window.location.href)

  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    '_blank',
    'noopener,noreferrer,width=600,height=400',
  )
}
