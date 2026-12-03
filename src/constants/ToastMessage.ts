export const TOAST_MESSAGES = {
  auth: {
    loginFailed: '로그인에 실패했습니다.',
    invalidCredentials: '이메일 또는 비밀번호가 올바르지 않습니다.',
    socialLoginFailed: '소셜 로그인에 실패했습니다.',
    signupFailed: '계정 생성에 실패했습니다.',
    sessionExpired: '로그인이 만료되었습니다. 다시 로그인해 주세요.',
    logoutFailed: '로그아웃에 실패했습니다.',
  },

  mover: {
    notFound: '기사님 정보를 찾을 수 없습니다.',
  },

  quote: {
    notFound: '견적 정보를 찾을 수 없습니다.',
  },

  chat: {
    sendFailed: '메시지 전송에 실패했습니다. 다시 시도해 주세요.',
  },

  notification: {
    readAllFailed: '알림을 읽음 처리하지 못했습니다. 다시 시도해 주세요.',
  },

  favorite: {
    loginRequired: '로그인 후 이용할 수 있습니다.',
    customerOnly: '일반 회원만 이용할 수 있습니다.',
    profileRequired: '프로필 등록 후 이용할 수 있습니다.',
    updateFailed: '찜 처리에 실패했습니다.',
  },

  estimate: {
    requestSuccess: '견적 요청이 완료되었습니다.',
    requestFailed: '견적 요청에 실패했습니다.',
    activeRequestExists: '이미 진행 중인 견적 요청이 있습니다.',

    deleteSuccess: '견적 요청을 삭제했습니다.',
    deleteFailed: '견적 요청 삭제에 실패했습니다.',
    requestHasQuotes: '이미 견적이 도착한 요청은 삭제할 수 없습니다.',

    designationRequestSuccess: '지정 견적 요청이 완료되었습니다.',
    designationRequestFailed: '지정 견적 요청에 실패했습니다.',
    alreadyDesignated: '이미 지정한 기사님입니다.',
    moverAlreadyResponded: '이미 견적을 보냈거나 요청을 반려한 기사님입니다.',
    designationLimitReached: '지정 견적은 최대 3명까지 요청할 수 있습니다.',

    confirmSuccess: '견적이 확정되었습니다.',
    confirmFailed: '견적 확정에 실패했습니다.',

    sendSuccess: '견적을 보냈습니다.',
    sendFailed: '견적 전송에 실패했습니다.',
    quoteLimitReached: '이 요청은 견적을 더 받을 수 없습니다.',
    requestNotPending: '이미 마감된 요청입니다.',
    notInServiceArea: '서비스 가능 지역의 요청에만 견적을 보낼 수 있습니다.',

    rejectSuccess: '견적 요청을 반려했습니다.',
    rejectFailed: '견적 요청 반려에 실패했습니다.',

    compareFailed: '견적 비교에 실패했습니다.',
    compareStale: '비교할 수 없는 견적이 있습니다. 다시 선택해 주세요.',
  },

  review: {
    createSuccess: '리뷰가 등록되었습니다.',
    createFailed: '리뷰 등록에 실패했습니다.',
    notAllowed: '리뷰를 작성할 수 없는 견적입니다.',
  },

  profile: {
    profileCreateFailed: '프로필 등록에 실패했습니다.',

    updateSuccess: '프로필이 수정되었습니다.',
    updateFailed: '프로필 수정에 실패했습니다.',

    basicInfoUpdateSuccess: '기본 정보가 수정되었습니다.',
    basicInfoUpdateFailed: '기본 정보 수정에 실패했습니다.',

    passwordChangeSuccess: '비밀번호가 변경되었습니다.',
    passwordChangeFailed: '비밀번호 변경에 실패했습니다.',
  },

  proofPhoto: {
    tooMany: (remaining: number) =>
      `작업 사진은 ${remaining}장 더 올릴 수 있습니다.`,
    deleteSuccess: '작업 사진을 삭제했습니다.',
    deleteFailed: '작업 사진 삭제에 실패했습니다.',
    deleteReviewed: '리뷰가 작성되어 작업 사진을 삭제할 수 없습니다.',
  },

  moveProgress: {
    recordSuccess: (label: string) => `${label} 단계를 기록했습니다.`,
    recordFailed: '진행 단계 기록에 실패했습니다.',
    notAllowed: '이사 당일에만 진행 단계를 기록할 수 있습니다.',
    outOfOrder: '진행 단계가 이미 바뀌었습니다. 최신 진행 상황을 불러옵니다.',
  },

  damageReport: {
    tooManyPhotos: (remaining: number) =>
      `파손 사진은 ${remaining}장 더 올릴 수 있습니다.`,
    createSuccess: '파손을 접수했습니다.',
    createFailed: '파손 접수에 실패했습니다.',
    notAllowed: '파손 접수 기간이 아닙니다.',
    conflict:
      '이미 접수된 사진이 포함되어 있어요. 기존 접수 내역을 확인해 주세요.',
    photoExpired: '사진을 다시 올린 뒤 접수해 주세요.',
  },

  common: {
    linkCopied: '링크가 복사되었습니다.',
    linkCopyFailed: '링크 복사에 실패했습니다.',

    shareFailed: '공유 기능을 불러오지 못했습니다.',
  },
} as const
