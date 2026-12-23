# ACORNTREE (에이콘트리) — 공식 홈페이지

`https://acorntree.co.kr` 용 정적 사이트입니다. 빌드 도구·외부 JS 의존성 없이 그대로 배포하면 됩니다.

## 폴더 구조

| 파일 | 설명 |
|---|---|
| `index.html` | 메인 페이지 (히어로 · 회사소개 · 원칙 · 앱 · 사업영역 4개 · 유기견 봉사활동 단체 후원 · 시니어 앱 아이디어 제안 · 블로그 · 문의 · 푸터). 인라인 SVG 스프라이트 포함 |
| `privacy.html` | 개인정보처리방침 (한국어/영어). 공개 URL: `https://acorntree.co.kr/privacy.html` (앱 스토어 등록 시 정책 URL로 사용) |
| `styles.css` | 전체 스타일 (반응형: 860px / 700px / 480px 브레이크포인트, `prefers-reduced-motion` 대응) |
| `app.js` | KR/EN 문구 사전(`DICT`), 언어 토글(localStorage 저장), 모바일 메뉴, 이메일 복사, 스크롤 등장 효과 |
| `assets/logo.svg` | 에이콘 마크 (64×64 벡터) |
| `assets/favicon.svg` | 파비콘 |
| `assets/apple-touch-icon.png` | 180×180 터치 아이콘 |
| `assets/og-image.png` | 1200×630 소셜 미리보기 이미지 (OG/Twitter) |
| `robots.txt`, `sitemap.xml` | 검색엔진용 (`https://acorntree.co.kr/`, `/privacy.html`) |
| `apps/unmyeong/` | 운명선생 · 명리와 주역 웹앱 (정적 SPA, `https://acorntree.co.kr/apps/unmyeong/`). 홈 앱 카드 04의 `바로 체험하기` 링크 대상 |
| `scripts/make_images.py` | `og-image.png`, `apple-touch-icon.png` 재생성 스크립트 (Pillow) |

## 로컬 미리보기

```bash
cd studio/acorntree-site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

## 배포 (정적 호스팅)

빌드 명령이 필요 없습니다. 이 폴더를 그대로 올리면 됩니다.

### Cloudflare Pages (권장 — 폴더 드래그 업로드 가능)
1. Cloudflare 대시보드 → Workers & Pages → Create → Pages → **Direct Upload**에서 이 폴더 전체 업로드 (또는 Git 저장소 연결: Build command 없음, Output directory `/`).
2. Custom domains → `acorntree.co.kr` 추가. Cloudflare에서 도메인 네임서버를 관리하면 apex 도메인은 CNAME 평탄화(사용 가능한 경우) 또는 A 레코드로 연결됩니다.
3. HTTPS 인증서는 자동 발급됩니다.

### GitHub Pages
1. 이 폴더 내용을 저장소 루트에 push.
2. Settings → Pages → Deploy from a branch → `main` / `/ (root)`.
3. Custom domain에 `acorntree.co.kr` 입력 (저장소에 `CNAME` 파일 생성됨).
4. DNS: apex 도메인 `A` 레코드 → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, `www` → `CNAME <username>.github.io` (GitHub Pages 공식 문서 기준, 설정 시 대시보드 안내를 한 번 더 확인).
5. DNS 반영 후 "Enforce HTTPS" 체크.

### 배포 후 확인
- `https://acorntree.co.kr/` 와 `/privacy.html` 200 응답.
- `https://acorntree.co.kr/assets/og-image.png` 접근 가능 (OG 이미지 URL이 절대경로).
- `https://acorntree.co.kr/robots.txt`, `/sitemap.xml` 접근 가능.
- Google Search Console·네이버 서치어드바이저에 `sitemap.xml` 제출.

## 수정 포인트

- **문구(한/영)**: `app.js` 상단 `DICT.ko` / `DICT.en` (키는 HTML의 `data-i18n`, `data-i18n-attr`과 1:1).
- **색상·간격 토큰**: `styles.css` 맨 위 `:root` 변수.
- **로고**: `assets/logo.svg`, `assets/favicon.svg` 와 두 HTML 파일 안의 `<symbol id="acorn-mark">`을 함께 수정.
- **OG 이미지**: `python3 scripts/make_images.py` 로 재생성 (Pretendard OTF `/workspace/assets/fonts` 사용).
- **블로그 링크**: `https://blog.acorntree.co.kr/` — `index.html`·`privacy.html`의 헤더/푸터/문의 섹션에 새 탭(`target="_blank" rel="noopener noreferrer"`)으로 연결되어 있음.

## 콘텐츠 기준

- 사업자등록증(2026-12-23) 사실만 표기: 상호 `에이콘트리 (ACORNTREE)`, 대표 `조재형`, 사업자등록번호 `201-24-10640`(일반과세자), 개업일 `2026. 12. 23`, 주소 `경기도 고양시 일산동구 호수로 688, B동 1312호(장항동, 코오롱레이크폴리스II)` / 우편번호 `10364`, 전화 `031-907-1513`, 이메일 `acorntree@kakao.com`.
- 가공 수치·후기·파트너 로고와 아직 발급되지 않은 통신판매업 신고번호는 의도적으로 넣지 않았습니다.
- `05 SOCIAL CONTRIBUTION`(`#support`) 후원 섹션은 실제 단체·일자·금액을 지어내지 않고, 흰 카드 한 장에 **"후원할 유기견 구조·보호 봉사단체를 선정 중"** 상태와 제휴 문의(`acorntree@kakao.com`)만 담백하게 적습니다. 실제 후원을 시작하면 단체명·날짜·내역으로 교체하세요.
- `06 APP IDEAS`(`#ideas`) 아이디어 제안 섹션은 시니어용 앱 아이디어를 `acorntree@kakao.com`으로 받는다는 흰 카드 한 장입니다. 상금 금액·마감일·수상자 같은 사실은 넣지 않았습니다.
