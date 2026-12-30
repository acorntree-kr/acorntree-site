# ACORNTREE (에이콘트리) — 공식 홈페이지 (기업형 다중 페이지 + 쇼핑몰)

`https://acorntree.co.kr` 용 정적 사이트입니다. 빌드 도구·외부 JS 의존성 없이 그대로 배포하면 됩니다.
스킨: **B. 모던 포레스트 기업형** — 딥 포레스트 `#173A2C` · 세이지 `#EBF2EE` · 화이트, `Noto Serif KR` + `Noto Sans KR`, 상단 고정 GNB + 모바일 햄버거 메뉴, KR/EN 토글.

## 페이지 구조

| URL | 파일 | 설명 |
|---|---|---|
| `/` | `index.html` | 기업형 메인 — 히어로 · 앱 4종 카드 · 쇼핑몰 4개 카테고리 카드 · 원칙 3가지 · 후원 준비 중 · 문의 · 푸터. 네이버 소유 확인 메타태그(1회) 포함 |
| `/about/` | `about/index.html` | 회사소개 — 비전 · 고령사회 시니어 원칙 4 · 사업 영역 4종 · 브랜드 히스토리 · 대표 인사 |
| `/services/` | `services/index.html` | 앱·서비스 4종 목록 + 공통 원칙 |
| `/services/pension/` | `services/pension/index.html` | 국민연금 1분 계산기 상세 (스크린샷 5장 · 기능 5 · 주의사항 · 출시 준비 중) |
| `/services/estimate/` | `services/estimate/index.html` | 견적서 1분 완성 PDF 상세 (스크린샷 4장 · 기능 6) |
| `/services/ledger/` | `services/ledger/index.html` | 축의금·부의금 장부 상세 (스크린샷 3장 · 기능 5) |
| `/services/unmyeong/` | `services/unmyeong/index.html` | 운명선생 · 명리와 주역 상세 (스크린샷 4장 · 기능 5 · **`/apps/unmyeong/` 웹에서 바로 체험** 링크 · 오락·참고용 명시) |
| `/shop/` | `shop/index.html` | 에이콘트리 쇼핑몰(기업형) — 쇼핑 전용 검색·문의함 바, 메인 배너, 카테고리 퀵 아이콘 4종, 좌측 카테고리/상태 사이드바(모바일: 가로 필터 칩) + 4열 그리드(모바일 2열) 6개 준비 라인업 카드(라인아트 SVG 썸네일 · `출시 준비 중` · `가격 미정 (문의)` · `문의함 담기` · `상세 보기`), 신뢰 배지 4종, 운영 원칙 3, B2B·도매·입고 알림 배너 |
| `/shop/hygiene/` | `shop/hygiene/index.html` | 생활위생 — 준비 라인업 2종 카드 + 라인업 상세(스펙 아코디언) · 카테고리 안내 · 다른 카테고리 |
| `/shop/senior/` | `shop/senior/index.html` | 시니어 편의 — 준비 라인업 1종 카드 + 라인업 상세(스펙 아코디언) |
| `/shop/health/` | `shop/health/index.html` | 건강·관리 — 준비 라인업 2종 카드 + 라인업 상세(스펙 아코디언) |
| `/shop/smart/` | `shop/smart/index.html` | 스마트 소품 — 준비 라인업 1종 카드 + 라인업 상세(스펙 아코디언) |
| `/support/` | `support/index.html` | 고객지원 — 연락처 · FAQ 8문항 · 앱 아이디어 제안 · 제휴·입점·도매 문의 · 개인정보처리방침 링크 |
| `/privacy.html` | `privacy.html` | 개인정보처리방침 (한국어/영어 본문 그대로 유지, 새 GNB·푸터로 교체) |
| `/blog/` | `blog/index.html` | 공식 기업 블로그 — 카테고리 필터(`전체`·`앱 소식`·`시니어 생활`·`개인정보·보안`·`회사 이야기`) · 글 카드 4개(배지·작성일·읽기 시간) · 공식 안내 · 홈/서비스/고객지원 연결 · `Blog` JSON-LD. 전용 `blog/blog.css`·`blog/blog.js` |
| `/blog/posts/hello-acorntree/` | `blog/posts/hello-acorntree/index.html` | 첫 글 — 에이콘트리를 시작하며 (회사 이야기, 2026-12-28) · 목차 · `BlogPosting` JSON-LD · KR 본문 + EN 요약 블록 |
| `/blog/posts/why-free-no-ads-offline/` | `blog/posts/why-free-no-ads-offline/index.html` | 왜 앱 4종은 완전 무료 · 광고 0 · 내 폰 저장인가 (앱 소식) |
| `/blog/posts/pension-calculator-guide/` | `blog/posts/pension-calculator-guide/index.html` | 국민연금 1분 계산기 활용법 (시니어 생활) |
| `/blog/posts/local-storage-privacy-guide/` | `blog/posts/local-storage-privacy-guide/index.html` | 내 폰에만 저장해도 안전할까요 (개인정보·보안) |
| `/apps/unmyeong/` | `apps/unmyeong/` | 운명선생 웹 체험 앱 — **기존 파일 그대로. 절대 수정·삭제하지 말 것** |
| `/apps/` | `apps/index.html` | 앱 허브 — 지금 바로 쓸 수 있는 앱 3종(무탈하루·무탈안부·운명선생) + 출시 준비 중인 앱 3종. B. 모던 포레스트 크롬, Pretendard 자체 호스팅(`/apps/fonts/`)이라 외부 요청 0 |
| `/apps/care/` | `apps/care/index.html` | 돌봄 도구 포털 — 원본 `studio/care-apps/시작하기.html`에서 상대경로(`../fonts/`, `../dodam-haru/`, `../oneul-anbu/`)와 뒤로가기(`../`)만 조정 |
| `/apps/dodam-haru/` | `apps/dodam-haru/index.html` | **무탈하루** (`손주 하루를 기록합니다`) — 손주 돌봄 기록 (식사·낮잠·놀이·등하원, 일정 `.ics`, 부모님 공유 — 글+사진을 1장 요약 카드(1080px JPEG)로 합성해 `요약 카드 공유 (카톡·문자)`·`카드 저장`·`글 복사`·`글만 문자로`, 한 기록에 사진 최대 4장 자동 압축 첨부(720px·JPEG 0.68, EXIF 제거)·썸네일 미리보기·개별 삭제·사진 더 추가, 타임라인 N장 배지, 확대 보기(이전/다음·개별 저장), `원본 사진 N장 저장`, JSON 백업). 공유 버튼은 카카오 노랑·말풍선 아이콘 없이 에이콘트리 숲색(`btn-primary`) + 범용 공유 아이콘(`#i-share`)이고, 공유 창은 Web Share API로 이미지 파일만 넘기고 안 되면 카드 이미지를 저장해 안내합니다. 배지 `무료 · 광고 없음`. URL 슬러그 `dodam-haru`는 기존 공유 링크 보호를 위해 유지(리네임 이력: 도담하루 → 무탈하루, 2026-12-29). 원본은 `studio/care-apps/dodam-haru/index.html`(뒤로가기 `../care/`만 다름) |
| `/apps/oneul-anbu/` | `apps/oneul-anbu/index.html` | **무탈안부** (`어르신 안부를 묻습니다`) — 어르신 안부 연락 (전화·안부 문자, 공유 버튼 `공유하기 (카톡·문자)` — 흰 바탕 + 숲색 `#1E4A38` 테두리·글자, 범용 공유 아이콘 `#i-share`, Web Share API로 공유 창을 열고 안 되면 문구를 복사, 다음 연락 시간 `.ics`, 최근 7일 기록, JSON 백업). 배지 `무료 · 광고 없음`(고독사·유료 문구 없음). URL 슬러그 `oneul-anbu`는 기존 공유 링크 보호를 위해 유지(리네임 이력: 오늘안부 → 무탈안부, 2026-12-29). 원본은 `studio/care-apps/oneul-anbu/index.html`(뒤로가기 `../care/`만 다름) |

## 자산

- `assets/logo.svg` · `assets/favicon.svg` · `assets/apple-touch-icon.png` · `assets/og-image.png`
- `assets/apps/<app>/01-….webp` — 앱 스크린샷(1080×1920 → 540×960 WebP q82 최적화, 원본은 `downloads/acorntree-<app>-*.png`)
- `assets/apps/<app>/icon.webp` (160×160) · `feature.jpg` (1024×500, 상세 히어로·og:image)
- `apps/fonts/` — Pretendard Regular/Bold WOFF2 + `LICENSE-Pretendard.txt` (SIL OFL, `/apps/` 허브가 사용. 외부 폰트 요청 없음)
- `robots.txt`, `sitemap.xml` (모든 페이지 URL 포함), `CNAME`

## 동작 방식 (`app.js`)

- **KR/EN 토글**: 각 텍스트 요소의 `data-en="English"` 속성 값으로 innerHTML을 바꾸고, `data-en-content` · `data-en-aria-label` · `data-en-alt` 등은 해당 속성을 바꿉니다. 선택 언어는 `localStorage('acorntree.lang')`에 저장됩니다. 한국어 원문은 첫 클릭 때 `data-ko-orig`에 보존됩니다.
- **개인정보처리방침**: `<article data-lang-block="ko|en">` 두 블록을 언어에 따라 표시/숨김.
- **모바일 메뉴**: `#menu-toggle` 클릭 → `header.gnb.nav-open` (1000px 이하에서만 표시).
- **쇼핑몰 검색·필터**: `#shop-search` 실시간 검색(라인업명·특징·키워드, `data-search`), `[data-cat-filter]`(데스크톱 사이드바 + 모바일 필터 칩), `[data-status-filter]` → `#shop-catalog .prod-card` 표시/숨김. 검색어는 `?q=`로 URL에 반영되며 카테고리 페이지 검색창은 `/shop/?q=`로 이동합니다.
- **문의함**: `[data-add-item]`으로 담기 → `localStorage('acorntree.shop.inquiry')`에 `[{slug, qty, memo}]` 저장. `#inquiry-open` 드로어에서 수량 ±·수량 메모·삭제·비우기, `#inquiry-send`는 `mailto:acorntree@kakao.com`에 담은 라인업·수량·메모를 채운 입고 알림·대량/기관 견적 문의 링크를 만듭니다.
- **라인업 상세 드로어**: `/shop/`의 `[data-open-item]` 클릭 → `#item-drawer` 열고 해시 `#item-<slug>` 설정(직접 링크 `/shop/#item-<slug>`로도 열림). 카테고리 페이지에는 `#item-<slug>` 상세 블록과 `<details>` 스펙 아코디언이 정적으로 있습니다.
- **문의·안내 문구**: 쇼핑몰 문구·라인업 데이터는 `studio/acorntree-site-build/shops.py`의 `ITEMS`/`CATS`에서 나옵니다. 쇼핑 페이지 전용 SVG 스프라이트(아이콘 6종 + 라인아트 썸네일 6종)는 `SHOP_SPRITE`로 쇼핑 페이지에만 들어가므로 다른 페이지는 바뀌지 않습니다.

## 문구·자산 수정

- **문구 수정**: HTML을 직접 고치고, 같은 요소의 `data-en` 값도 함께 고칩니다.
- **색상·간격 토큰**: `styles.css` 맨 위 `:root` 변수.
- **앱 스크린샷·아이콘·특성 이미지 재생성**: `python3 studio/acorntree-site-build/prepare_assets.py` (downloads/의 원본 → `assets/apps/`)
- **전체 페이지 재생성**: `python3 studio/acorntree-site-build/build.py` — `studio/acorntree-site-build/`의 `common.py`(head·GNB·푸터·SVG 스프라이트) · `apps.py`(앱 4종) · `shops.py`(쇼핑몰 4종) · `pages.py`(홈·회사소개·고객지원·개인정보처리방침)로 이 폴더의 HTML 14개와 `sitemap.xml`을 만듭니다. 개인정보처리방침 본문은 `studio/acorntree-site-build/privacy-main-original.html`에서 그대로 옮겨옵니다.
- **검증**: `python3 studio/acorntree-site-build/validate.py` (태그 균형·중복 id·JSON-LD·필수/금지 문자열·내부 링크·sitemap·쇼핑몰 구조)
- **쇼핑몰 전용 점검(Playwright)**: `python3 studio/acorntree-site-build/shop_check.py local` (로컬 8123) / `shop_check.py live` (라이브, 산출물 스크린샷 `downloads/acorntree-shop-mall-desktop.png`·`acorntree-shop-mall-mobile.png`)
- **로컬 미리보기·스크린샷**: `python3 studio/acorntree-site-build/shot_local.py` (Playwright, 로컬 8123 포트)
- **블로그 재생성**: `python3 studio/acorntree-site-build/blog.py` — `studio/acorntree-site/blog/` 5페이지(`index.html`·4편 글)와 `blog.css`·`blog.js`를 생성하고 `sitemap.xml`에 `/blog/`·글 4편 URL을 추가합니다. 헤더·푸터·SVG 스프라이트는 현재 `index.html`의 것을 그대로 읽어 조립하며, 글 본문은 `blog.py`의 `POSTS`에서 수정합니다.
- **블로그 검수(Playwright)**: `studio/acorntree-site-build/blog_check.py local` / `blog_check.py live` — 필터·카드 이동·뒤로가기·목차 앵커·KR/EN 블록 전환·모바일 390·내부 링크 전수 확인.

## 로컬 미리보기

```bash
cd studio/acorntree-site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기 (절대경로 /assets/… 를 쓰므로 서버 루트가 이 폴더여야 함)
```

## 배포

- GitHub Pages (`acorntree-kr/acorntree-site`, `main` 브랜치 루트) + 커스텀 도메인 `acorntree.co.kr` (CNAME).
- `GH_TOKEN`이 만료된 상태라면 GitHub 웹 UI(`https://github.com/acorntree-kr/acorntree-site/upload/main`)로 폴더를 올려 커밋합니다.
- **절대 조건**: `apps/unmyeong/` 폴더는 덮어쓰기·삭제하지 않습니다. 루트의 `CNAME`·`robots.txt`도 유지합니다.

## 콘텐츠 기준 (정직성)

- 가짜 가격·가짜 상품·가짜 결제 버튼·가짜 리뷰·가짜 Google Play 링크를 넣지 않습니다. 앱 4종은 `출시 준비 중 · Google Play`(운명선생은 `웹에서 무료 체험` + `/apps/unmyeong/` 링크), 홈의 쇼핑몰 4개 카테고리 카드는 `상품 준비 중`, 쇼핑몰 페이지의 6개 준비 라인업은 `출시 준비 중` · `가격 미정 (문의)`로만 표기합니다. 결제는 통신판매업 신고 완료 후 오픈 예정으로만 안내합니다.
- 공개 연락처는 `031-907-1513`과 `acorntree@kakao.com`만 사용합니다. 사업자 정보(상호·대표·사업자등록번호 201-24-10640·개업일 2026. 12. 23·주소·전화·이메일)는 푸터에 한 번만 표기합니다.
- 금지 문자열(개인 휴대전화 번호, 생년월일, 회사명 약어, 특정 금지 단어) — HTML/CSS/JS/XML/README 전체 검출 0건. 단, 원본 그대로 보존하는 `apps/unmyeong/lunar.js`의 음력 변환 표에 있는 연도 숫자 하나가 우연히 같은 자릿수를 포함하므로 예외입니다(수정 금지 파일).
- 판매하지 않는 기능(통신판매업 신고·결제 연동·Google Play 출시)은 "준비 중/예정"으로 솔직하게 표기합니다.
