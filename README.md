# 도서 관리 서비스
- 22500738 최이나

## Deployment
- GitHub: https://github.com/2026-2-OSS/assign09-c02-22500738
- Vercel: https://2026oss6.vercel.app/crud.html
- MockAPI Endpoint: https://6ae611a2877d34ccafc2a798.mockapi.io/books

## Service
- 주제: 도서 관리
- Field: `id`, `title`(제목), `author`(저자), `category`(분류), `price`(가격)
- CRUD 기능
  - GET: 페이지를 열면 도서 목록 조회
  - POST: Form 입력값을 서버에 추가
  - PATCH: [수정] 클릭 시 기존 값을 Form에 불러와 서버에 반영
  - DELETE: `confirm()` 확인 후 서버 데이터 삭제
- 검색: 제목 / 저자 (`filter()` 사용)
- Validation (등록·수정 공통): 빈 값, 제목·저자 길이, 가격은 0 이상 정수, 분류는 목록 중 선택

## Key Learning
1. fetch(): (직접 작성)
2. JSON / async-await: (직접 작성)
3. REST API: (직접 작성)

## AI / Search Usage
| 항목 | 내용 |
|---|---|
| 도구 | 클로드 |
| 사용 목적 | 기능 구현에 있어서 필요한 코드를 찾는데에 사용 |
| 참고 또는 반영한 기능 | 검색, 리스트 |
| 직접 수정한 내용 | 결과로 나온 모든 내용을 집적 타자하며 수정함 |
| 배운 점 | 기능을 구현하기 위해 사용하는 코드들과 그 코드들의 사용 방법 |
| AI 추정 기여율 | 38 % |

## Problem & Solution / Reflection
- 문제: mockapi에서 리소스를 만드는 것과 연결하는 것
- 해결: 클로드를 통해 방법을 확인
- 느낀 점: 리소스를 만들때에 한 리소스 안에 여러 필드를 만들어야하는 데 잘못 이해하고 있어 문제가 발생했었다.