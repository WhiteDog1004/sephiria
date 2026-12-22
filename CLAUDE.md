# CLAUDE.md

## 하지 말 것

- 새 코드에서 `clsx`를 직접 import하지 말 것. `@/lib/utils`의 `cn`을 쓸 것.
- `lib/supabase/server.ts`의 쿠키 `get/set/remove` 방식을 다른 곳에 복사하지 말 것. 폐기 예정이며 새 방식은 `getAll/setAll`이다.
- 서버 권한 확인에 `getSession()`을 쓰지 말 것. `getUser()`를 쓸 것.
- 새 이미지에 Supabase 주소를 쓰지 말 것. R2에 올리고 `getCloudflareUrl`을 쓸 것. (빌드 설명 첨부 이미지는 예외로 Supabase Storage를 쓴다.)
- `getCloudflareUrl`의 옛 주소 처리는 DB 확인 전에 지우지 말 것.
- `BuildsCard`의 `window.location.href`를 `router.push`로 바꾸지 말 것. 목록 필터는 URL을 처음 한 번만 읽어서 갱신되지 않는다.
