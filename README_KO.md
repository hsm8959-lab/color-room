# COLOR ROOM 배포 안내

오픈채팅 참여자가 45개 색상 중 하나를 선택하고, 색상 칸 안에 카카오톡 닉네임이 표시되는 웹앱입니다.

## 포함 파일
- `index.html`: 화면 구조
- `style.css`: 모바일 대응 디자인
- `app.js`: 45색상, 등록, 목록, 실시간 갱신
- `config.js`: Supabase 접속 정보 입력
- `supabase.sql`: 데이터베이스 테이블, 중복 방지 RPC, RLS 정책

## 1) Supabase 데이터베이스 만들기
1. https://supabase.com 에서 프로젝트 생성
2. 프로젝트의 SQL Editor 열기
3. `supabase.sql` 내용을 붙여넣고 실행
4. Database > Publications에서 `supabase_realtime` publication에 `color_slots` 테이블 추가
5. Project Settings > API에서 Project URL과 anon/public key 복사

## 2) 접속 정보 넣기
`config.js`의 `SUPABASE_URL`, `SUPABASE_ANON_KEY`를 실제 값으로 바꿉니다.
서비스 역할 키(service_role)는 절대 브라우저 코드에 넣지 마세요.

## 3) 웹에 배포하기 (GitHub Pages 예시)
1. GitHub에서 새 공개 저장소 생성
2. 이 폴더의 파일을 저장소 루트에 업로드
3. Settings > Pages > Deploy from a branch > main / root 선택
4. 생성된 `https://계정.github.io/저장소명/` 주소를 카카오톡 오픈채팅방 공지에 공유

Netlify/Vercel 등 정적 호스팅에도 같은 파일을 올릴 수 있습니다.

## 운영 및 관리자
- 중복 색상: DB의 `color_no` 기본키와 RPC의 행 잠금으로 방지
- 중복 닉네임: `nickname` UNIQUE 제약으로 방지
- 선택 취소/수정: Supabase Dashboard > Table Editor > `color_slots`에서 해당 행의 nickname을 NULL로 바꾸거나 수정
- 테이블의 직접 쓰기는 anon/authenticated에 허용하지 않았습니다. 브라우저에서 공개 RPC만 호출합니다.

## 중요한 제한
- 현재 버전은 닉네임을 입력하는 방식이며 카카오 계정 로그인/본인 확인은 하지 않습니다. 다른 사람이 같은 닉네임을 사칭할 가능성은 있습니다.
- 공개 오픈채팅 링크로 누구나 접근할 수 있으므로 민감한 개인정보를 입력하지 마세요.
- 관리자 조작은 Supabase 대시보드에서만 하도록 구성했습니다.
- 이 패키지는 배포 가능한 소스이며, 실제 공개 URL은 사용자가 Supabase와 호스팅 계정을 연결해 배포해야 생성됩니다.
