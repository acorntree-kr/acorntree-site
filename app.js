/* =============================================================
   ACORNTREE (에이콘트리) — site interactions & KR/EN dictionary
   Vanilla JS, no dependencies.
   ============================================================= */
(function () {
  'use strict';

  var STORAGE_KEY = 'acorntree.lang';

  var DICT = {
    ko: {
      /* meta */
      'meta.title': '에이콘트리 (ACORNTREE) — 고령사회 시니어 생활·디지털 도구',
      'meta.description': '에이콘트리(ACORNTREE)는 고령사회를 위한 시니어 생활·디지털 브랜드입니다. 회원가입 없이 바로 쓰는 쉬운 앱과 믿을 수 있는 생활용품을 만듭니다. 국민연금 1분 계산기·견적서 1분 완성 PDF·축의금·부의금 장부 출시 준비 중.',
      'meta.ogTitle': '에이콘트리 (ACORNTREE) — 고령사회 시니어 생활·디지털 도구',
      'meta.ogDescription': '고령사회를 위한 시니어 생활·디지털 브랜드 — 회원가입 없이 바로 쓰는 쉬운 앱과 믿을 수 있는 생활용품. 에이콘트리(ACORNTREE).',
      'meta.privacyTitle': '개인정보처리방침 | 에이콘트리 (ACORNTREE)',
      'meta.privacyDescription': '에이콘트리(ACORNTREE) 홈페이지 및 모바일 앱의 개인정보처리방침입니다.',

      /* a11y & nav */
      'a11y.skip': '본문 바로가기',
      'brand.aria': '에이콘트리 (ACORNTREE) 홈',
      'nav.primaryLabel': '주요 메뉴',
      'nav.footerLabel': '바닥글 메뉴',
      'nav.langGroup': '언어 선택',
      'nav.home': '홈',
      'nav.about': '회사소개',
      'nav.apps': '앱',
      'nav.business': '사업영역',
      'nav.media': '영상·음악',
      'nav.support': '후원',
      'nav.contact': '문의',
      'nav.blog': '블로그',
      'nav.menuOpen': '메뉴 열기',
      'nav.menuClose': '메뉴 닫기',

      /* hero */
      'hero.eyebrow': '고령사회를 위한 실용 디지털·생활 브랜드',
      'hero.title': '복잡함은 덜고,<br><span class="hl">시니어의 일상</span>은<br>더 편하게.',
      'hero.lead': '고령사회로 접어든 지금, 에이콘트리는 40~70대와 시니어 세대가 회원가입·복잡한 설정 없이 바로 쓸 수 있는 쉬운 앱과 믿을 수 있는 생활용품을 만듭니다.',
      'hero.ctaPrimary': '문의하기',
      'hero.ctaSecondary': '앱 미리보기',
      'hero.note': '사업자등록번호 201-24-10640 · 일반과세자',
      'hero.chip1': '전자상거래',
      'hero.chip2': '무역',
      'hero.chip3': '응용 소프트웨어',
      'hero.chip4': '광고 대행',

      /* facts strip */
      'facts.f1l': '설립',
      'facts.f1v': '2026. 12. 23',
      'facts.f2l': '소재지',
      'facts.f2v': '경기도 고양시 일산동구',
      'facts.f3l': '사업영역',
      'facts.f3v': '전자상거래 · 무역 · SW · 광고',
      'facts.f4l': '사업자등록번호',
      'facts.f4v': '201-24-10640',

      /* about */
      'about.kicker': 'ABOUT US',
      'about.title': '고령사회의 일상을 더 가볍게 만드는 회사',
      'about.p1': '에이콘트리는 2026년 12월 23일 경기도 고양시 일산동구에서 출발했습니다. 전자상거래, 무역, 응용 소프트웨어 개발·공급, 광고 대행 — 네 가지 영역을 하나의 스튜디오처럼 운영하며, 고령사회에 꼭 필요한 생활용품과 디지털 도구를 만듭니다.',
      'about.p2': '거창한 구호보다 실제로 손에 잡히는 편리함을 좇습니다. 40~70대와 시니어 세대가 회원가입이나 복잡한 설정 없이 바로 쓸 수 있는 모바일 앱을 직접 기획·개발하고, 생활·아이디어 상품을 온라인으로 유통하며, 콘텐츠와 광고로 판매를 돕습니다.',

      /* why acorntree (principles) */
      'why.kicker': 'WHY ACORNTREE',
      'why.title': '에이콘트리가 지키는 세 가지',
      'why.lead': '화려한 기능보다, 매일 쓰는 사람의 눈과 손이 편한지를 먼저 생각합니다.',
      'why.1t': '큰 글씨 · 쉬운 화면',
      'why.1d': '눈이 편안하고 한눈에 들어오는 설계.',
      'why.2t': '회원가입 없이 바로',
      'why.2d': '아이디·비밀번호를 외우는 부담을 없앤 도구.',
      'why.3t': '정직한 기록 · 내 폰 저장',
      'why.3d': '민감한 개인정보는 서버에 모으지 않는 안심 원칙.',

      /* apps / digital tools */
      'apps.kicker': 'APPS · DIGITAL TOOLS',
      'apps.title': '회원가입 없이 바로 쓰는 디지털 도구',
      'apps.lead': '직접 기획·개발한 간편한 앱 세 가지를 출시 준비 중입니다. 큰 글씨와 쉬운 화면, 회원가입 없는 사용, 기기 안에서만 남는 기록을 원칙으로 합니다.',
      'apps.status': '출시 준비 중 · Google Play',
      'apps.a1t': '국민연금 1분 계산기',
      'apps.a1sub': 'National Pension Calculator',
      'apps.a1d': '로그인 없이 무료로 바로 확인하는 3탭 도구.',
      'apps.a1p1': '예상 연금 계산',
      'apps.a1p2': '건강보험 피부양자 탈락 체크',
      'apps.a1p3': '추납 손익 계산',
      'apps.a2t': '견적서 1분 완성 PDF',
      'apps.a2sub': 'Quick Estimate PDF Maker',
      'apps.a2d': '소상공인·1인 사업자를 위한 간편 견적서 작성 &amp; PDF 저장 도구.',
      'apps.a2p1': '간편한 견적서 작성',
      'apps.a2p2': 'PDF 저장',
      'apps.a2p3': '로그인 없이 기기 내 저장',
      'apps.a3t': '축의금·부의금 장부',
      'apps.a3sub': 'Gift &amp; Condolence Ledger',
      'apps.a3d': '결혼·장례·돌·회갑, 보낸 돈과 받은 돈을 간편하게 기록합니다.',
      'apps.a3p1': '이름·관계 실시간 검색',
      'apps.a3p2': '한글 안 깨지는 엑셀(CSV) 백업',
      'apps.a3p3': '100% 기기 내 저장',
      'apps.note': '세 앱 모두 계정 로그인 없이 기기 안에서만 동작하며, 입력한 내용은 기기 밖으로 전송되지 않습니다.',

      /* business areas */
      'biz.kicker': 'BUSINESS AREAS',
      'biz.title': '사업영역',
      'biz.lead': '사업자등록증에 등록된 네 가지 사업 영역입니다. 각 영역은 하나의 팀처럼 유기적으로 연결됩니다.',
      'biz.b1t': '전자상거래',
      'biz.b1k': '업태 · 도매 및 소매업',
      'biz.b1d': '생활·아이디어 상품을 온라인에서 기획하고 유통하며, 자체 브랜드 상품을 판매합니다.',
      'biz.b2t': '무역',
      'biz.b2k': '업태 · 도매 및 소매업',
      'biz.b2d': '해외 소싱과 OEM 파트너십을 통해 좋은 상품을 발굴하고 수출입 실무를 진행합니다.',
      'biz.b3t': '응용 소프트웨어 개발 및 공급업',
      'biz.b3k': '업태 · 정보통신업',
      'biz.b3d': '40대 이상이 로그인 없이 바로 쓸 수 있는 간편한 모바일 유틸리티 앱을 기획·개발·공급합니다.',
      'biz.b4t': '광고 대행업',
      'biz.b4k': '업태 · 전문, 과학 및 기술서비스업',
      'biz.b4d': '콘텐츠 마케팅, 퍼포먼스 광고, 제휴 광고 운영으로 온라인 판매를 돕습니다.',

      /* media (video & music) */
      'media.kicker': 'MEDIA',
      'media.title': '영상 · 음악',
      'media.lead': '환생객의 AI 오리지널 음악과 역사 다큐멘터리를 한곳에 모았습니다. 카드를 누르면 유튜브에서 바로 감상하실 수 있습니다.',
      'media.playlist': '재생목록 전체 보기',
      'media.watch': '유튜브에서 보기 (새 창)',
      'media.channel': '유튜브 채널 @konacho5894',
      'media.note': '환생객 음악과 역사 다큐는 AI로 만든 오리지널 콘텐츠입니다. 음악은 명상·휴식·철학적 감상용이며 질병 치료·무속적 효험을 주장하지 않습니다.',
      'media.music.label': '환생객 음악',
      'media.music.desc': '명상 · 휴식 · 철학적 감상을 위한 AI 오리지널 음악',
      'media.docu.label': '역사 다큐',
      'media.docu.desc': '《고대인들이 남기고 권력이 지워 버린 것들》 — 고대 문명의 수수께끼를 다룬 다큐멘터리',
      'media.mu1tag': 'EP.01',
      'media.mu1t': '진짜 괜찮냐고',
      'media.mu1d': '환생객 · AI 오리지널 음악',
      'media.mu2tag': 'EP.02',
      'media.mu2t': '연락처가 팔백 개인데',
      'media.mu2d': '환생객 · AI 오리지널 음악',
      'media.mu3tag': '모던 트랩',
      'media.mu3t': '신의 이름을 빌리지 마',
      'media.mu3d': '환생객 · AI 오리지널 음악',
      'media.mu4tag': '모던 트랩',
      'media.mu4t': '기도가 끝난 자리',
      'media.mu4d': '환생객 · AI 오리지널 음악',
      'media.mu5tag': 'EP.03',
      'media.mu5t': '어둠을 건너 빛으로',
      'media.mu5d': '티베트 진언 11가지 · 시네마틱 명상곡',
      'media.mu6tag': 'EP.04',
      'media.mu6t': '비움의 강을 건너며',
      'media.mu6d': '반야심경 · 산스크리트 진언 · 시네마틱 명상곡',
      'media.mu7tag': 'EP.05',
      'media.mu7t': '열 개의 등불',
      'media.mu7d': '티베트 불교 진언 10가지 · 시네마틱 명상곡',
      'media.mu8tag': 'EP.06',
      'media.mu8t': '천부경 81자',
      'media.mu8d': '한자 · 독음 · 해설로 풀어 듣는 명상곡',
      'media.dc1tag': '다큐 EP.01',
      'media.dc1t': '수메르의 신들',
      'media.dc1d': '5천 년 전 점토판이 남긴 흔적',
      'media.dc2tag': '다큐 EP.02',
      'media.dc2t': '인더스 문명과 고대 핵전쟁설',
      'media.dc2d': '모헨조다로는 정말 핵전쟁으로 멸망했을까',
      'media.dc3tag': '다큐 EP.03',
      'media.dc3t': '대홍수와 사라진 문명',
      'media.dc3d': '서로 다른 문명이 똑같이 남긴 대홍수',

      /* social contribution (rescue dog support) */
      'support.kicker': 'SOCIAL CONTRIBUTION',
      'support.title': '유기견 봉사활동 단체 후원',
      'support.p1': '에이콘트리는 시니어의 일상뿐 아니라 작은 생명도 함께 돌보고 싶습니다.',
      'support.p2': '아직은 시작 단계라 후원할 유기견 구조·보호 봉사단체를 선정 중입니다. 후원이 시작되면 이곳에 단체명, 날짜, 내역을 담백하게 기록하겠습니다.',
      'support.inquiry': '유기견 봉사·보호 단체 제휴 문의',

      /* app ideas (senior-friendly app ideas) */
      'ideas.kicker': 'APP IDEAS',
      'ideas.title': '시니어분들을 위한 앱, 함께 만들어요',
      'ideas.p1': '일상에서 "이런 앱 하나 있으면 참 편하겠다" 싶었던 아이디어가 있으신가요?',
      'ideas.p2': '좋은 생각을 메일로 들려주시면, 에이콘트리가 직접 만들어 무료로 배포하겠습니다. 아이디어가 채택되신 분께는 소정의 감사의 선물도 전해 드립니다.',
      'ideas.contactLabel': '아이디어 보내실 곳',
      'ideas.mailHref': 'mailto:acorntree@kakao.com?subject=시니어%20앱%20아이디어%20제안',

      /* contact */
      'contact.kicker': 'CONTACT',
      'contact.title': '문의하기',
      'contact.lead': '협업, 제품, 앱에 관한 문의는 이메일이나 전화로 편하게 연락해 주세요.',
      'contact.blogLabel': '블로그',
      'contact.blogDesc': '작업 기록과 새로운 소식을 acorntr2.tistory.com 에서 전합니다.',
      'contact.email': '이메일',
      'contact.phone': '대표 전화',
      'contact.address': '주소',
      'contact.blog': '블로그',
      'contact.addr': '(우) 10364, 경기도 고양시 일산동구 호수로 688, B동 1312호 (장항동, 코오롱레이크폴리스II)',
      'contact.send': '메일 보내기',
      'contact.copy': '복사',
      'contact.copied': '복사됨',
      'contact.copiedA11y': '이메일 주소가 클립보드에 복사되었습니다.',
      'contact.newTab': '새 창에서 열림',

      /* journal */
      'journal.kicker': 'JOURNAL',
      'journal.title': '작업 기록과 소식',
      'journal.cta': '블로그 방문하기',

      /* footer */
      'footer.tagline': '복잡함은 덜고, 시니어의 일상을 더 편하게.',
      'footer.kName': '상호',
      'footer.vName': '에이콘트리 (ACORNTREE)',
      'footer.kRep': '대표',
      'footer.vRep': '조재형',
      'footer.kBizNo': '사업자등록번호',
      'footer.kFounded': '개업일',
      'footer.vFounded': '2026. 12. 23',
      'footer.kAddress': '주소',
      'footer.vAddress': '경기도 고양시 일산동구 호수로 688, B동 1312호(장항동, 코오롱레이크폴리스II)',
      'footer.kTel': '전화',
      'footer.kEmail': '이메일',
      'footer.privacy': '개인정보처리방침',

      /* privacy page chrome */
      'policy.kicker': 'LEGAL',
      'policy.backHome': '홈으로 돌아가기'
    },

    en: {
      /* meta */
      'meta.title': 'ACORNTREE — Practical Digital & Everyday Tools for an Aging Society',
      'meta.description': 'ACORNTREE is a practical digital and everyday brand for an aging society — easy apps you can use without signing up, and dependable everyday goods. National Pension Calculator, Quick Estimate PDF Maker and Gift & Condolence Ledger are coming soon to Google Play.',
      'meta.ogTitle': 'ACORNTREE — Practical Digital & Everyday Tools for an Aging Society',
      'meta.ogDescription': 'A practical digital and everyday brand for an aging society — easy apps without sign-up and dependable everyday goods. ACORNTREE.',
      'meta.privacyTitle': 'Privacy Policy | ACORNTREE (에이콘트리)',
      'meta.privacyDescription': 'Privacy Policy for the ACORNTREE website and mobile apps.',

      /* a11y & nav */
      'a11y.skip': 'Skip to main content',
      'brand.aria': 'ACORNTREE home',
      'nav.primaryLabel': 'Main menu',
      'nav.footerLabel': 'Footer menu',
      'nav.langGroup': 'Language',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.apps': 'Apps',
      'nav.business': 'Business',
      'nav.media': 'Media',
      'nav.support': 'Support',
      'nav.contact': 'Contact',
      'nav.blog': 'Blog',
      'nav.menuOpen': 'Open menu',
      'nav.menuClose': 'Close menu',

      /* hero */
      'hero.eyebrow': 'A practical digital &amp; everyday brand for an aging society',
      'hero.title': 'Less complexity,<br><span class="hl">more ease</span> in everyday life.',
      'hero.lead': 'As Korea enters an aged society, ACORNTREE makes easy apps and dependable everyday goods that people in their 40s to 70s and older can use right away — no sign-up, no complicated setup.',
      'hero.ctaPrimary': 'Contact us',
      'hero.ctaSecondary': 'Preview our apps',
      'hero.note': 'Business Reg. No. 201-24-10640 · General taxpayer (Korea)',
      'hero.chip1': 'E-Commerce',
      'hero.chip2': 'Trade',
      'hero.chip3': 'Software',
      'hero.chip4': 'Marketing',

      /* facts strip */
      'facts.f1l': 'Founded',
      'facts.f1v': 'Dec 23, 2026',
      'facts.f2l': 'Location',
      'facts.f2v': 'Ilsandong-gu, Goyang-si',
      'facts.f3l': 'Business areas',
      'facts.f3v': 'E-Commerce · Trade · Apps · Marketing',
      'facts.f4l': 'Business Reg. No.',
      'facts.f4v': '201-24-10640',

      /* about */
      'about.kicker': 'ABOUT US',
      'about.title': 'A company making everyday life lighter in an aging society',
      'about.p1': 'ACORNTREE began on December 23, 2026 in Ilsandong-gu, Goyang-si, Gyeonggi-do. We run four areas — e-commerce, trade, software development and supply, and digital marketing — like one studio, making everyday goods and digital tools that an aging society truly needs.',
      'about.p2': 'Rather than big slogans, we pursue convenience you can feel in your hand: mobile apps that people in their 40s to 70s and older can use right away without signing up or changing settings, everyday goods sold online, and content and advertising that help products reach customers.',

      /* why acorntree (principles) */
      'why.kicker': 'WHY ACORNTREE',
      'why.title': 'Three things we stand by',
      'why.lead': 'Before flashy features, we ask whether the screen is kind to the eyes and hands of the people who use it every day.',
      'why.1t': 'Big type · Clear screens',
      'why.1d': 'Designed to be easy on the eyes and clear at a glance.',
      'why.2t': 'No sign-up, straight in',
      'why.2d': 'Tools that take away the burden of remembering IDs and passwords.',
      'why.3t': 'Honest records · Stored on your phone',
      'why.3d': 'A reassuring rule: sensitive personal information is never gathered on a server.',

      /* apps / digital tools */
      'apps.kicker': 'APPS · DIGITAL TOOLS',
      'apps.title': 'Digital tools that work without signing up',
      'apps.lead': 'Three simple apps we design and build ourselves are on the way. Each one is made with big type, an easy screen, no sign-up, and records that stay on your device.',
      'apps.status': 'Coming Soon · Google Play',
      'apps.a1t': 'National Pension Calculator',
      'apps.a1sub': '국민연금 1분 계산기',
      'apps.a1d': 'A free 3-tab tool you can check right away — no login.',
      'apps.a1p1': 'Projected pension estimate',
      'apps.a1p2': 'Health insurance dependent status check',
      'apps.a1p3': 'Back-payment cost &amp; benefit check',
      'apps.a2t': 'Quick Estimate PDF Maker',
      'apps.a2sub': '견적서 1분 완성 PDF',
      'apps.a2d': 'A simple estimate builder and PDF export tool for small businesses and solo entrepreneurs — no login, stored on your device.',
      'apps.a2p1': 'Quick estimate builder',
      'apps.a2p2': 'Save as PDF',
      'apps.a2p3': 'No login · stored on your device',
      'apps.a3t': 'Gift &amp; Condolence Ledger',
      'apps.a3sub': '축의금·부의금 장부',
      'apps.a3d': 'Easily record money given and received for weddings, funerals, first birthdays and 60th birthdays.',
      'apps.a3p1': 'Instant search by name or relationship',
      'apps.a3p2': 'Excel (CSV) backup that keeps Korean text intact',
      'apps.a3p3': '100% stored on your device',
      'apps.note': 'All three apps work on your device without an account, and nothing you enter is sent off your device.',

      /* business areas */
      'biz.kicker': 'BUSINESS AREAS',
      'biz.title': 'Business Areas',
      'biz.lead': 'The four business areas registered on our business registration — run together like one team.',
      'biz.b1t': 'E-Commerce',
      'biz.b1k': 'Wholesale & Retail',
      'biz.b1d': 'We plan and distribute everyday and idea-driven products online, including our own brand items.',
      'biz.b2t': 'Trade & Sourcing',
      'biz.b2k': 'Wholesale & Retail',
      'biz.b2d': 'We discover quality products through overseas sourcing and OEM partnerships, and handle the import and export process.',
      'biz.b3t': 'Software Development & Supply',
      'biz.b3k': 'Information & Communications',
      'biz.b3d': 'We design, develop, and supply simple mobile utility apps that people in their 40s and older can use right away — no sign-in required.',
      'biz.b4t': 'Digital Marketing',
      'biz.b4k': 'Professional, Scientific & Technical Services',
      'biz.b4d': 'We support online sales through content marketing, performance advertising, and affiliate campaigns.',

      /* media (video & music) */
      'media.kicker': 'MEDIA',
      'media.title': 'Video &amp; Music',
      'media.lead': 'Original AI music by Hwansaenggaek and history documentaries, gathered in one place. Tap any card to watch on YouTube.',
      'media.playlist': 'View full playlist',
      'media.watch': 'Watch on YouTube (new tab)',
      'media.channel': 'YouTube channel @konacho5894',
      'media.note': 'Hwansaenggaek music and the history documentaries are original content made with AI. The music is for meditation, rest and philosophical listening, and does not claim to cure illness or have shamanic effects.',
      'media.music.label': 'Hwansaenggaek Music',
      'media.music.desc': 'Original AI music for meditation, rest and philosophical listening',
      'media.docu.label': 'History Documentaries',
      'media.docu.desc': '“What the Ancients Left Behind, and Power Erased” — a documentary series on the riddles of ancient civilizations',
      'media.mu1tag': 'EP.01',
      'media.mu1t': 'Are You Really Okay?',
      'media.mu1d': 'Hwansaenggaek · original AI music',
      'media.mu2tag': 'EP.02',
      'media.mu2t': 'Eight Hundred Contacts',
      'media.mu2d': 'Hwansaenggaek · original AI music',
      'media.mu3tag': 'Modern Trap',
      'media.mu3t': 'Don’t Borrow God’s Name',
      'media.mu3d': 'Hwansaenggaek · original AI music',
      'media.mu4tag': 'Modern Trap',
      'media.mu4t': 'Where the Prayer Ends',
      'media.mu4d': 'Hwansaenggaek · original AI music',
      'media.mu5tag': 'EP.03',
      'media.mu5t': 'Through Darkness, Into Light',
      'media.mu5d': '11 Tibetan mantras · cinematic meditation piece',
      'media.mu6tag': 'EP.04',
      'media.mu6t': 'Crossing the River of Emptiness',
      'media.mu6d': 'Heart Sutra · Sanskrit mantra · cinematic meditation piece',
      'media.mu7tag': 'EP.05',
      'media.mu7t': 'Ten Lanterns',
      'media.mu7d': '10 Tibetan Buddhist mantras · cinematic meditation piece',
      'media.mu8tag': 'EP.06',
      'media.mu8t': 'Cheonbugyeong · 81 Characters',
      'media.mu8d': 'Meditation piece with hanja, readings and commentary',
      'media.dc1tag': 'DOCU EP.01',
      'media.dc1t': 'The Gods of Sumer',
      'media.dc1d': 'Traces left on a 5,000-year-old clay tablet',
      'media.dc2tag': 'DOCU EP.02',
      'media.dc2t': 'The Indus Valley and the Ancient Nuclear War Theory',
      'media.dc2d': 'Did Mohenjo-daro really fall to a nuclear war?',
      'media.dc3tag': 'DOCU EP.03',
      'media.dc3t': 'The Great Flood and Lost Civilizations',
      'media.dc3d': 'The great flood that unrelated civilizations all remembered',

      /* social contribution (rescue dog support) */
      'support.kicker': 'SOCIAL CONTRIBUTION',
      'support.title': 'Rescue Dog Volunteer Support',
      'support.p1': 'ACORNTREE hopes to care for small lives alongside the everyday lives of seniors.',
      'support.p2': 'We are just getting started and currently selecting rescue dog volunteer groups to support. Once support begins, we will record the organization, date, and details plainly right here.',
      'support.inquiry': 'Volunteer &amp; rescue group inquiries',

      /* app ideas (senior-friendly app ideas) */
      'ideas.kicker': 'APP IDEAS',
      'ideas.title': 'Share an Idea for a Senior-Friendly App',
      'ideas.p1': 'Have you ever wished there were a simple app that made everyday life a little easier?',
      'ideas.p2': 'Send us your idea by email. We will build it and release it for free, and send a small thank-you gift to anyone whose idea is selected.',
      'ideas.contactLabel': 'Send your idea',
      'ideas.mailHref': 'mailto:acorntree@kakao.com',

      /* contact */
      'contact.kicker': 'CONTACT',
      'contact.title': 'Get in touch',
      'contact.lead': 'For partnerships, products, or app inquiries, feel free to reach us by email or phone.',
      'contact.blogLabel': 'BLOG',
      'contact.blogDesc': 'Notes from our work and new updates are posted at acorntr2.tistory.com.',
      'contact.email': 'Email',
      'contact.phone': 'Office',
      'contact.address': 'Address',
      'contact.blog': 'Blog',
      'contact.addr': 'Lake Polis II, B-1312, Hosuro 688, Ilsandong-gu, Goyang City, Gyeonggi-do, Republic of Korea (Zip 10364)',
      'contact.send': 'Send email',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied',
      'contact.copiedA11y': 'Email address copied to clipboard.',
      'contact.newTab': 'opens in a new tab',

      /* journal */
      'journal.kicker': 'JOURNAL',
      'journal.title': 'Notes &amp; updates',
      'journal.cta': 'Visit the blog',

      /* footer */
      'footer.tagline': 'Less complexity, more ease in everyday life.',
      'footer.kName': 'Company',
      'footer.vName': 'ACORNTREE (에이콘트리)',
      'footer.kRep': 'Representative',
      'footer.vRep': 'Cho, JaeHyoung',
      'footer.kBizNo': 'Business Reg. No.',
      'footer.kFounded': 'Founded',
      'footer.vFounded': 'December 23, 2026',
      'footer.kAddress': 'Address',
      'footer.vAddress': 'Lake Polis II, B-1312, Hosuro 688, Ilsandong-gu, Goyang City, Gyeonggi-do, Republic of Korea (Zip 10364)',
      'footer.kTel': 'Tel',
      'footer.kEmail': 'Email',
      'footer.privacy': 'Privacy Policy',

      /* privacy page chrome */
      'policy.kicker': 'LEGAL',
      'policy.backHome': 'Back to home'
    }
  };

  var doc = document;
  var root = doc.documentElement;
  var copyBtn = doc.getElementById('copy-email');
  var copyLive = doc.getElementById('copy-live');
  var copyJustDone = false;
  var copyTimer = null;

  function dictFor(lang) {
    return DICT[lang] || DICT.ko;
  }

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function applyLang(lang) {
    if (lang !== 'en' && lang !== 'ko') lang = 'ko';
    root.lang = lang;
    root.setAttribute('data-lang', lang);

    var table = dictFor(lang);

    var nodes = doc.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].tagName === 'TITLE') continue; /* handled below via document.title */
      var key = nodes[i].getAttribute('data-i18n');
      if (has(table, key)) nodes[i].innerHTML = table[key];
    }

    var attrNodes = doc.querySelectorAll('[data-i18n-attr]');
    for (var j = 0; j < attrNodes.length; j++) {
      var specs = attrNodes[j].getAttribute('data-i18n-attr').split(',');
      for (var k = 0; k < specs.length; k++) {
        var pair = specs[k].split(':');
        if (pair.length === 2) {
          var attr = pair[0].replace(/^\s+|\s+$/g, '');
          var akey = pair[1].replace(/^\s+|\s+$/g, '');
          if (has(table, akey)) attrNodes[j].setAttribute(attr, table[akey]);
        }
      }
    }

    var titleEl = doc.querySelector('title[data-i18n]');
    if (titleEl) {
      var tkey = titleEl.getAttribute('data-i18n');
      if (has(table, tkey)) doc.title = table[tkey];
    }

    var langBtns = doc.querySelectorAll('[data-lang-btn]');
    for (var m = 0; m < langBtns.length; m++) {
      var active = langBtns[m].getAttribute('data-lang-btn') === lang;
      langBtns[m].setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) langBtns[m].classList.add('is-active');
      else langBtns[m].classList.remove('is-active');
    }

    refreshCopyLabel();
    refreshMenuLabel();
  }

  function switchLang(lang) {
    if (root.lang === lang) return;
    doc.body.classList.add('is-switching');
    window.setTimeout(function () {
      applyLang(lang);
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
      window.setTimeout(function () {
        doc.body.classList.remove('is-switching');
      }, 180);
    }, 140);
  }

  /* ---------- Language buttons ---------- */
  var langButtons = doc.querySelectorAll('[data-lang-btn]');
  for (var lb = 0; lb < langButtons.length; lb++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        switchLang(btn.getAttribute('data-lang-btn'));
      });
    })(langButtons[lb]);
  }

  /* ---------- Mobile menu ---------- */
  var header = doc.getElementById('site-header');
  var menuBtn = doc.getElementById('menu-toggle');
  var nav = doc.getElementById('primary-nav');

  function menuIsOpen() {
    return header && header.classList.contains('nav-open');
  }

  function refreshMenuLabel() {
    if (!menuBtn) return;
    var table = dictFor(root.lang);
    var key = menuIsOpen() ? 'nav.menuClose' : 'nav.menuOpen';
    if (has(table, key)) menuBtn.setAttribute('aria-label', table[key]);
  }

  function setMenu(open) {
    if (!header || !menuBtn) return;
    if (open) header.classList.add('nav-open');
    else header.classList.remove('nav-open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    refreshMenuLabel();
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(!menuIsOpen());
    });
  }

  if (nav) {
    nav.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== nav) {
        if (t.tagName === 'A') { setMenu(false); break; }
        t = t.parentNode;
      }
    });
  }

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) setMenu(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* ---------- Header scroll state ---------- */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 8) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Copy email ---------- */
  function refreshCopyLabel() {
    if (!copyBtn) return;
    var table = dictFor(root.lang);
    var label = copyBtn.querySelector('span');
    if (label) {
      var key = copyJustDone ? 'contact.copied' : 'contact.copy';
      if (has(table, key)) label.textContent = table[key];
    }
  }

  function legacyCopy(text) {
    var ta = doc.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '-1000px';
    ta.style.opacity = '0';
    doc.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
    doc.body.removeChild(ta);
    return ok;
  }

  function markCopied() {
    copyJustDone = true;
    if (copyBtn) copyBtn.classList.add('is-copied');
    refreshCopyLabel();
    if (copyLive) copyLive.textContent = dictFor(root.lang)['contact.copiedA11y'] || '';
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      copyJustDone = false;
      if (copyBtn) copyBtn.classList.remove('is-copied');
      refreshCopyLabel();
      if (copyLive) copyLive.textContent = '';
    }, 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'acorntree@kakao.com';
      var done = function () { markCopied(); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {
          if (legacyCopy(email)) done();
        });
      } else if (legacyCopy(email)) {
        done();
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = doc.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var revealIO = new IntersectionObserver(function (entries) {
        for (var r = 0; r < entries.length; r++) {
          if (entries[r].isIntersecting) {
            entries[r].target.classList.add('in-view');
            revealIO.unobserve(entries[r].target);
          }
        }
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      for (var re = 0; re < revealEls.length; re++) revealIO.observe(revealEls[re]);
    } else {
      for (var rf = 0; rf < revealEls.length; rf++) revealEls[rf].classList.add('in-view');
    }
  }

  /* ---------- Active nav link (home page only) ---------- */
  var homeLinks = doc.querySelectorAll('#primary-nav a[href^="#"]');
  var sections = [];
  for (var h = 0; h < homeLinks.length; h++) {
    var id = homeLinks[h].getAttribute('href').slice(1);
    var sec = doc.getElementById(id);
    if (sec) sections.push({ el: sec, link: homeLinks[h] });
  }
  function setActiveSection() {
    var mark = window.scrollY + window.innerHeight * 0.4;
    var current = null;
    for (var s = 0; s < sections.length; s++) {
      var top = sections[s].el.getBoundingClientRect().top + window.scrollY;
      if (top <= mark) current = sections[s];
    }
    for (var c = 0; c < sections.length; c++) {
      var on = sections[c] === current;
      if (on) {
        sections[c].link.classList.add('is-active');
        sections[c].link.setAttribute('aria-current', 'true');
      } else {
        sections[c].link.classList.remove('is-active');
        sections[c].link.removeAttribute('aria-current');
      }
    }
  }
  if (sections.length) {
    var activeTick = false;
    window.addEventListener('scroll', function () {
      if (activeTick) return;
      activeTick = true;
      window.requestAnimationFrame(function () {
        activeTick = false;
        setActiveSection();
      });
    }, { passive: true });
    window.addEventListener('resize', setActiveSection);
    setActiveSection();
  }

  /* ---------- Init ---------- */
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
  applyLang(saved === 'en' ? 'en' : 'ko');
})();
