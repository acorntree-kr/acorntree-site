/* =============================================================
   ACORNTREE (에이콘트리) — 공통 동작 (의존성 없음)
   - KR/EN 언어 토글: [data-en] · [data-en-content] · [data-en-aria-label] ...
   - 개인정보처리방침 [data-lang-block="ko"|"en"]
   - 모바일 햄버거 메뉴
   - 쇼핑몰 카테고리 필터 탭
   ============================================================= */
(function () {
  'use strict';

  var STORAGE_KEY = 'acorntree.lang';
  var ATTRS = ['content', 'aria-label', 'alt', 'title', 'placeholder'];

  function readLang() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return v === 'en' ? 'en' : 'ko';
    } catch (e) {
      return 'ko';
    }
  }

  function saveLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function applyLang(lang) {
    var isEn = lang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'ko';

    /* 1. 텍스트 노드 교체: <span data-en="English">한국어</span> */
    var nodes = document.querySelectorAll('[data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.hasAttribute('data-ko-orig')) {
        el.setAttribute('data-ko-orig', el.innerHTML);
      }
      el.innerHTML = isEn ? el.getAttribute('data-en') : el.getAttribute('data-ko-orig');
    }

    /* 2. 속성 교체: data-en-content / data-en-aria-label / data-en-alt ... */
    var attrSel = ATTRS.map(function (a) { return '[data-en-' + a + ']'; }).join(',');
    var attrNodes = attrSel ? document.querySelectorAll(attrSel) : [];
    for (var j = 0; j < attrNodes.length; j++) {
      var node = attrNodes[j];
      for (var k = 0; k < ATTRS.length; k++) {
        var attr = ATTRS[k];
        var enKey = 'data-en-' + attr;
        if (!node.hasAttribute(enKey)) continue;
        var koKey = 'data-ko-' + attr;
        if (!node.hasAttribute(koKey)) {
          node.setAttribute(koKey, node.getAttribute(attr) || '');
        }
        node.setAttribute(attr, isEn ? node.getAttribute(enKey) : node.getAttribute(koKey));
      }
    }

    /* 3. 개인정보처리방침 한/영 본문 블록 */
    var blocks = document.querySelectorAll('[data-lang-block]');
    for (var b = 0; b < blocks.length; b++) {
      var block = blocks[b];
      block.hidden = block.getAttribute('data-lang-block') !== lang;
    }

    /* 4. 토글 버튼 상태 */
    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var t = 0; t < btns.length; t++) {
      var on = btns[t].getAttribute('data-lang-btn') === lang;
      btns[t].setAttribute('aria-pressed', on ? 'true' : 'false');
      btns[t].classList.toggle('is-on', on);
    }
  }

  /* ---------- 언어 토글 ---------- */
  var lang = readLang();
  applyLang(lang);

  var langBtns = document.querySelectorAll('[data-lang-btn]');
  for (var li = 0; li < langBtns.length; li++) {
    langBtns[li].addEventListener('click', function () {
      var next = this.getAttribute('data-lang-btn') === 'en' ? 'en' : 'ko';
      lang = next;
      saveLang(next);
      applyLang(next);
    });
  }

  /* ---------- 모바일 메뉴 ---------- */
  var header = document.getElementById('site-header');
  var toggle = document.getElementById('menu-toggle');
  if (header && toggle) {
    var setMenu = function (open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      var label = open
        ? (document.documentElement.lang === 'en' ? 'Close menu' : '메뉴 닫기')
        : (document.documentElement.lang === 'en' ? 'Open menu' : '메뉴 열기');
      toggle.setAttribute('aria-label', label);
    };
    toggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('nav-open'));
    });
    var navLinks = header.querySelectorAll('.nav a');
    for (var n = 0; n < navLinks.length; n++) {
      navLinks[n].addEventListener('click', function () { setMenu(false); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000 && header.classList.contains('nav-open')) setMenu(false);
    });
  }

  /* ---------- 쇼핑몰 카테고리 필터 ---------- */
  var tabs = document.querySelectorAll('.filter-tab');
  if (tabs.length) {
    var applyFilter = function (filter) {
      for (var a = 0; a < tabs.length; a++) {
        var on = tabs[a].getAttribute('data-filter') === filter;
        tabs[a].classList.toggle('is-active', on);
        tabs[a].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      var cards = document.querySelectorAll('[data-cat]');
      for (var c = 0; c < cards.length; c++) {
        var cat = cards[c].getAttribute('data-cat');
        cards[c].hidden = !(filter === 'all' || cat === filter);
      }
    };
    for (var ti = 0; ti < tabs.length; ti++) {
      tabs[ti].addEventListener('click', function () {
        applyFilter(this.getAttribute('data-filter') || 'all');
      });
    }
  }

  /* ---------- 이메일 복사 버튼 ---------- */
  var copyBtn = document.getElementById('copy-email');
  var live = document.getElementById('copy-live');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || '';
      var done = function () {
        if (live) live.textContent = document.documentElement.lang === 'en' ? 'Email address copied.' : '이메일 주소를 복사했습니다.';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {});
      } else {
        var tmp = document.createElement('textarea');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(tmp);
      }
    });
  }
})();
