# AX 진단 랜딩 페이지

정적 랜딩 페이지와 상담 신청 저장 API로 구성된 Vercel 배포용 프로젝트입니다.

## 상담 신청 Google Sheets 연동

상담 신청 폼은 `POST /api/submit`으로 전송되고, Vercel 서버리스 함수가 Google Sheets API를 통해 아래 스프레드시트에 저장합니다.

기본 저장 대상:

```text
https://docs.google.com/spreadsheets/d/1zMcM81rg1zC9MJxXe4N4rIgTQYpbblUk3TGfMF-vQCk/edit
```

Vercel 프로젝트에 아래 환경변수를 설정해야 실제 저장이 동작합니다.

```text
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_SHEET_ID=1zMcM81rg1zC9MJxXe4N4rIgTQYpbblUk3TGfMF-vQCk
GOOGLE_SHEET_GID=0
ALLOWED_ORIGIN=https://ax-test-omega.vercel.app
```

설정 순서:

1. Google Cloud에서 서비스 계정을 만들고 Google Sheets API를 활성화합니다.
2. 서비스 계정 키를 발급받습니다.
3. 대상 스프레드시트를 서비스 계정 이메일에 `편집자` 권한으로 공유합니다.
4. Vercel Project Settings의 Environment Variables에 위 값을 등록합니다.
5. Vercel에서 프로덕션 재배포를 실행합니다.

`GOOGLE_PRIVATE_KEY`는 줄바꿈을 `\n`으로 변환한 값으로 등록합니다.
