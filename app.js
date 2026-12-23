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
      'meta.title': '에이콘트리 ACORNTREE | 일상에 필요한 상품과 디지털 도구를 연결합니다',
      'meta.description': '에이콘트리는 전자상거래·무역·응용 소프트웨어 개발·광고 대행을 운영하는 경기도 고양시 기반 기업입니다.',
      'meta.ogTitle': 'ACORNTREE 에이콘트리 — 일상에 필요한 상품과 디지털 도구',
      'meta.privacyTitle': '개인정보처리방침 | 에이콘트리 ACORNTREE',
      'meta.privacyDescription': '에이콘트리(ACORNTREE) 홈페이지 및 모바일 앱의 개인정보처리방침입니다.',

      /* a11y & nav */
      'a11y.skip': '본문 바로가기',
      'brand.aria': '에이콘트리 ACORNTREE 홈',
      'nav.primaryLabel': '주요 메뉴',
      'nav.footerLabel': '바닥글 메뉴',
      'nav.langGroup': '언어 선택',
      'nav.home': '홈',
      'nav.about': '회사소개',
      'nav.business': '사업영역',
      'nav.contact': '문의',
      'nav.blog': '블로그',
      'nav.menuOpen': '메뉴 열기',
      'nav.menuClose': '메뉴 닫기',

      /* hero */
      'hero.eyebrow': '고양시 일산 · 2026년 설립',
      'hero.title': '일상에 필요한 상품과<br><span class="hl">디지털 도구</span>를 연결합니다',
      'hero.lead': '에이콘트리는 전자상거래, 무역, 응용 소프트웨어, 광고 대행을 한 곳에서 운영하는 고양시 기반 기업입니다. 과장 없이, 실제로 쓸모 있는 것을 만듭니다.',
      'hero.ctaPrimary': '문의하기',
      'hero.ctaSecondary': '사업영역 보기',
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
      'about.title': '일상의 작은 불편을 해결하는 회사',
      'about.p1': '에이콘트리는 2026년 12월 23일 경기도 고양시 일산동구에서 사업을 시작했습니다. 전자상거래, 무역, 응용 소프트웨어 개발·공급, 광고 대행 — 네 가지 영역을 하나의 스튜디오처럼 운영하는 1인 기업입니다.',
      'about.p2': '거창한 구호보다 실제로 도움이 되는 상품과 도구를 만드는 데 집중합니다. 생활·아이디어 상품은 온라인으로 유통하고, 40대 이상이 로그인 없이 바로 쓸 수 있는 간편한 모바일 앱을 직접 기획·개발하며, 콘텐츠와 광고로 판매를 돕습니다.',
      'about.v1t': '실용',
      'about.v1d': '실생활에서 바로 쓰이는 것만 다룹니다.',
      'about.v2t': '투명',
      'about.v2d': '사업자 정보와 연락처를 홈페이지에 공개합니다.',
      'about.v3t': '신뢰',
      'about.v3d': '작은 거래도 약속한 대로 정확하게 진행합니다.',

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

      /* contact */
      'contact.kicker': 'CONTACT',
      'contact.title': '문의하기',
      'contact.lead': '협업, 제품, 앱에 관한 문의는 이메일이나 전화로 편하게 연락해 주세요.',
      'contact.blogLabel': '블로그',
      'contact.blogDesc': '작업 기록과 새로운 소식을 blog.acorntree.co.kr 에서 전합니다.',
      'contact.email': '이메일',
      'contact.phone': '대표 전화',
      'contact.mobile': '휴대전화',
      'contact.address': '주소',
      'contact.blog': '블로그',
      'contact.addr': '(우) 10364, 경기도 고양시 일산동구 호수로 688, B동 1312호 (장항동, 코오롱레이크폴리스II)',
      'contact.send': '메일 보내기',
      'contact.copy': '복사',
      'contact.copied': '복사됨',
      'contact.copiedA11y': '이메일 주소가 클립보드에 복사되었습니다.',
      'contact.newTab': '새 창에서 열림',

      /* footer */
      'footer.tagline': '일상에 필요한 상품과 디지털 도구를 연결합니다.',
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
      'footer.kMobile': '휴대전화',
      'footer.kEmail': '이메일',
      'footer.privacy': '개인정보처리방침',

      /* privacy page chrome */
      'policy.kicker': 'LEGAL',
      'policy.backHome': '홈으로 돌아가기'
    },

    en: {
      /* meta */
      'meta.title': 'ACORNTREE | Connecting Everyday Goods & Practical Digital Tools',
      'meta.description': 'ACORNTREE is a Goyang-based company working across e-commerce, trade & sourcing, software & apps, and digital marketing.',
      'meta.ogTitle': 'ACORNTREE — Everyday goods and practical digital tools',
      'meta.privacyTitle': 'Privacy Policy | ACORNTREE',
      'meta.privacyDescription': 'Privacy Policy for the ACORNTREE website and mobile apps.',

      /* a11y & nav */
      'a11y.skip': 'Skip to main content',
      'brand.aria': 'ACORNTREE home',
      'nav.primaryLabel': 'Main menu',
      'nav.footerLabel': 'Footer menu',
      'nav.langGroup': 'Language',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.business': 'Business',
      'nav.contact': 'Contact',
      'nav.blog': 'Blog',
      'nav.menuOpen': 'Open menu',
      'nav.menuClose': 'Close menu',

      /* hero */
      'hero.eyebrow': 'Goyang, Korea · Est. 2026',
      'hero.title': 'Connecting everyday goods<br>and <span class="hl">practical digital tools</span>',
      'hero.lead': 'ACORNTREE is a Goyang-based company running e-commerce, trade, software and digital marketing under one roof — building things that are genuinely useful, without the hype.',
      'hero.ctaPrimary': 'Contact us',
      'hero.ctaSecondary': 'Explore business',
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
      'about.title': 'A company solving small everyday inconveniences',
      'about.p1': 'ACORNTREE began on December 23, 2026 in Ilsandong-gu, Goyang-si, Gyeonggi-do. It is a one-person studio running four areas like one team: e-commerce, trade, software development, and digital marketing.',
      'about.p2': 'Rather than big slogans, we focus on products and tools that are actually useful — everyday goods sold online, simple mobile apps that people in their 40s and older can use without signing in, and content and advertising that help products reach customers.',
      'about.v1t': 'Practical',
      'about.v1d': 'We take on only things that are immediately useful in daily life.',
      'about.v2t': 'Transparent',
      'about.v2d': 'Our business details and contact information are published right on this site.',
      'about.v3t': 'Reliable',
      'about.v3d': 'Small deals are handled exactly as promised.',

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

      /* contact */
      'contact.kicker': 'CONTACT',
      'contact.title': 'Get in touch',
      'contact.lead': 'For partnerships, products, or app inquiries, feel free to reach us by email or phone.',
      'contact.blogLabel': 'BLOG',
      'contact.blogDesc': 'Notes from our work and new updates are posted at blog.acorntree.co.kr.',
      'contact.email': 'Email',
      'contact.phone': 'Office',
      'contact.mobile': 'Mobile',
      'contact.address': 'Address',
      'contact.blog': 'Blog',
      'contact.addr': 'Lake Polis II, B-1312, Hosuro 688, Ilsandong-gu, Goyang City, Gyeonggi-do, Republic of Korea (Zip 10364)',
      'contact.send': 'Send email',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied',
      'contact.copiedA11y': 'Email address copied to clipboard.',
      'contact.newTab': 'opens in a new tab',

      /* footer */
      'footer.tagline': 'Connecting everyday goods and practical digital tools.',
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
      'footer.kMobile': 'Mobile',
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
  if (sections.length && 'IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      for (var n = 0; n < entries.length; n++) {
        var item = null;
        for (var s = 0; s < sections.length; s++) {
          if (sections[s].el === entries[n].target) { item = sections[s]; break; }
        }
        if (!item) continue;
        if (entries[n].isIntersecting) {
          for (var c = 0; c < sections.length; c++) {
            sections[c].link.classList.remove('is-active');
            sections[c].link.removeAttribute('aria-current');
          }
          item.link.classList.add('is-active');
          item.link.setAttribute('aria-current', 'true');
        }
      }
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    for (var se = 0; se < sections.length; se++) navIO.observe(sections[se].el);
  }

  /* ---------- Init ---------- */
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
  applyLang(saved === 'en' ? 'en' : 'ko');
})();
