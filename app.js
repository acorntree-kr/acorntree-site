/* =============================================================
   ACORNTREE (에이콘트리) — 공통 동작 (의존성 없음)
   - KR/EN 언어 토글: [data-en] · [data-en-content] · [data-en-aria-label] ...
   - 개인정보처리방침 [data-lang-block="ko"|"en"]
   - 모바일 햄버거 메뉴
   - 쇼핑몰: 실시간 검색 · 카테고리/상태 필터 · 라인업 상세 드로어 ·
             문의함(localStorage 'acorntree.shop.inquiry') → mailto:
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

    /* 5. 쇼핑몰 스크립트가 동적 문구를 다시 그리도록 알림 */
    try {
      document.dispatchEvent(new CustomEvent('acorntree:lang', { detail: lang }));
    } catch (e) {}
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

/* =============================================================
   쇼핑몰 (에이콘트리 /shop/) — 검색 · 필터 · 상세 드로어 · 문의함
   ============================================================= */
(function () {
  'use strict';

  var dataEl = document.getElementById('shop-data');
  if (!dataEl) return;

  var SHOP = null;
  try { SHOP = JSON.parse(dataEl.textContent); } catch (e) { SHOP = null; }
  if (!SHOP || !SHOP.items) return;

  var INQ_KEY = 'acorntree.shop.inquiry';
  var itemsBySlug = {};
  for (var d = 0; d < SHOP.items.length; d++) itemsBySlug[SHOP.items[d].slug] = SHOP.items[d];

  function curLang() { return document.documentElement.lang === 'en' ? 'en' : 'ko'; }
  function t(ko, en) { return curLang() === 'en' ? en : ko; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function itemName(it) { return curLang() === 'en' ? it.nameEn : it.nameKo; }
  function itemLine(it) { return curLang() === 'en' ? it.lineEn : it.lineKo; }
  function itemDesc(it) { return curLang() === 'en' ? it.descEn : it.descKo; }
  function catName(it) { return curLang() === 'en' ? it.catEn : it.catKo; }

  /* ---------------------------------------------------------
     문의함 저장소 — localStorage('acorntree.shop.inquiry')
     [{ slug, qty, memo }, ...]
     --------------------------------------------------------- */
  var memFallback = [];

  function loadInquiry() {
    var raw = null;
    try { raw = window.localStorage.getItem(INQ_KEY); } catch (e) { raw = null; }
    if (raw == null) return memFallback.slice();
    try {
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var x = arr[i];
        if (!x || !itemsBySlug[x.slug]) continue;
        if (out.some(function (o) { return o.slug === x.slug; })) continue;
        out.push({
          slug: x.slug,
          qty: Math.max(1, Math.min(999, parseInt(x.qty, 10) || 1)),
          memo: String(x.memo == null ? '' : x.memo).slice(0, 120)
        });
      }
      return out;
    } catch (e) { return []; }
  }

  function saveInquiry(list) {
    memFallback = list.slice();
    try { window.localStorage.setItem(INQ_KEY, JSON.stringify(list)); } catch (e) {}
  }

  var inquiry = loadInquiry();

  function findRow(slug) {
    for (var i = 0; i < inquiry.length; i++) if (inquiry[i].slug === slug) return inquiry[i];
    return null;
  }

  /* ---------------------------------------------------------
     토스트 · 카운트 · 버튼 상태
     --------------------------------------------------------- */
  var toastEl = document.getElementById('shop-toast');
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  function updateCounts() {
    var n = inquiry.length;
    var nodes = document.querySelectorAll('[data-inquiry-count]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = '(' + n + ')';
    var btn = document.getElementById('inquiry-open');
    if (btn) {
      btn.setAttribute('aria-label', t('문의함 열기, ' + n + '개 담김', 'Open inquiry box, ' + n + ' items'));
      if (btn.classList.contains('is-bump')) {
        btn.classList.remove('is-bump');
        void btn.offsetWidth;
      }
    }
  }

  function updateButtons() {
    var btns = document.querySelectorAll('[data-add-item]');
    for (var i = 0; i < btns.length; i++) {
      var on = !!findRow(btns[i].getAttribute('data-add-item'));
      btns[i].classList.toggle('is-added', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function bumpInquiryBtn() {
    var btn = document.getElementById('inquiry-open');
    if (!btn) return;
    btn.classList.remove('is-bump');
    void btn.offsetWidth;
    btn.classList.add('is-bump');
  }

  /* ---------------------------------------------------------
     mailto 생성 — 입고 알림 · 대량/기관 견적 문의
     --------------------------------------------------------- */
  function buildMailto() {
    var en = curLang() === 'en';
    var n = inquiry.length;
    var subject = en
      ? '[ACORNTREE Shop] Stock alert & quote inquiry (' + n + ' lineups)'
      : '[에이콘트리 쇼핑몰] 입고 알림·견적 문의 (' + n + '개 라인업)';
    var lines = [];
    lines.push(en
      ? 'Hello, this inquiry is sent from the ACORNTREE Shop inquiry box.'
      : '안녕하세요, 에이콘트리 쇼핑몰 문의함에서 보냅니다.');
    lines.push('');
    lines.push(en ? '■ Lineups (' + n + ')' : '■ 문의 라인업 (' + n + ')');
    for (var i = 0; i < inquiry.length; i++) {
      var row = inquiry[i];
      var it = itemsBySlug[row.slug];
      lines.push((i + 1) + '. ' + itemName(it) + ' (' + catName(it) + ') — ' +
        t('출시 준비 중 · 가격 미정 (문의)', 'Coming soon · Price TBD (inquire)'));
      lines.push('   ' + t('수량', 'Qty') + ': ' + row.qty +
        (row.memo ? ' / ' + t('메모', 'Memo') + ': ' + row.memo : ''));
    }
    lines.push('');
    lines.push(en ? '■ Inquiry type (please keep one)' : '■ 문의 유형 (하나만 남겨 주세요)');
    lines.push(en ? '- [ ] Stock alert request' : '- [ ] 입고 알림 신청');
    lines.push(en ? '- [ ] Bulk / institution quote' : '- [ ] 대량 · 기관 견적 문의');
    lines.push(en ? '- [ ] Other' : '- [ ] 기타 문의');
    lines.push('');
    lines.push(en ? '■ Contact / organisation:' : '■ 연락처 · 기관명:');
    return 'mailto:' + SHOP.mail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\r\n'));
  }

  /* ---------------------------------------------------------
     문의함 드로어 렌더링
     --------------------------------------------------------- */
  var inqListEl = document.getElementById('inquiry-list');

  function renderInquiry() {
    if (!inqListEl) return;
    if (!inquiry.length) {
      inqListEl.innerHTML = '<div class="drawer-empty">' + esc(t('문의함이 비어 있습니다.', 'Your inquiry box is empty.')) +
        '<br>' + esc(t('관심 있는 라인업의 [문의함 담기]를 눌러 보세요.', 'Press [Add to inquiry] on a lineup you are interested in.')) + '</div>';
    } else {
      var html = '';
      for (var i = 0; i < inquiry.length; i++) {
        var row = inquiry[i];
        var it = itemsBySlug[row.slug];
        html += '<article class="inq-item" data-slug="' + esc(row.slug) + '">' +
          '<div class="inq-top">' +
            '<span class="inq-thumb" aria-hidden="true"><svg focusable="false"><use href="#i-thumb-' + esc(it.slug) + '"/></svg></span>' +
            '<div class="inq-info">' +
              '<span class="inq-cat">' + esc(catName(it)) + ' · ' + esc(t('출시 준비 중', 'Coming soon')) + '</span>' +
              '<h3 class="inq-name">' + esc(itemName(it)) + '</h3>' +
              '<p class="inq-price">' + esc(t('가격 미정 (문의)', 'Price TBD (inquire)')) + '</p>' +
            '</div>' +
            '<button type="button" class="inq-del" data-inq-remove="' + esc(row.slug) + '" aria-label="' + esc(t('문의함에서 삭제', 'Remove from inquiry box')) + '"><svg class="ic" aria-hidden="true"><use href="#i-trash"/></svg></button>' +
          '</div>' +
          '<div class="inq-controls">' +
            '<span class="qty" role="group" aria-label="' + esc(t('수량', 'Quantity')) + '">' +
              '<button type="button" data-inq-dec="' + esc(row.slug) + '" aria-label="' + esc(t('수량 줄이기', 'Decrease quantity')) + '"' + (row.qty <= 1 ? ' disabled' : '') + '><svg class="ic" aria-hidden="true"><use href="#i-minus"/></svg></button>' +
              '<span class="qty-val" aria-live="polite">' + row.qty + '</span>' +
              '<button type="button" data-inq-inc="' + esc(row.slug) + '" aria-label="' + esc(t('수량 늘리기', 'Increase quantity')) + '"><svg class="ic" aria-hidden="true"><use href="#i-plus"/></svg></button>' +
            '</span>' +
            '<input type="text" class="inq-memo" data-inq-memo="' + esc(row.slug) + '" maxlength="120" value="' + esc(row.memo) + '" placeholder="' + esc(t('수량 메모 (예: 10박스 · 기관 납품)', 'Qty / memo (e.g. 10 boxes)')) + '" aria-label="' + esc(t('수량 메모', 'Quantity memo')) + '">' +
          '</div>' +
        '</article>';
      }
      inqListEl.innerHTML = html;
    }

    updateSendLink();
  }

  /* 메일 링크(href)·라벨 갱신 — 목록을 다시 그리지 않고 메모 입력 때도 호출 */
  function updateSendLink() {
    var send = document.getElementById('inquiry-send');
    if (send) {
      if (inquiry.length) {
        send.setAttribute('href', buildMailto());
        send.removeAttribute('aria-disabled');
      } else {
        send.setAttribute('href', 'mailto:' + SHOP.mail);
        send.setAttribute('aria-disabled', 'true');
      }
    }
    var lab = document.getElementById('inquiry-send-label');
    if (lab) {
      lab.textContent = inquiry.length
        ? t('입고 알림 · 견적 문의 메일 보내기 (' + inquiry.length + ')', 'Send stock alert / quote email (' + inquiry.length + ')')
        : t('입고 알림 · 견적 문의 메일 보내기', 'Send stock alert / quote email');
    }
  }

  /* ---------------------------------------------------------
     문의함 조작
     --------------------------------------------------------- */
  function updateAll() {
    updateCounts();
    updateButtons();
    renderInquiry();
    refreshDetailIfOpen();
  }

  function addItem(slug) {
    if (!itemsBySlug[slug]) return;
    if (findRow(slug)) {
      toast(t('이미 문의함에 담겨 있습니다.', 'Already in your inquiry box.'));
      return;
    }
    inquiry.push({ slug: slug, qty: 1, memo: '' });
    saveInquiry(inquiry);
    updateAll();
    bumpInquiryBtn();
    toast(t('문의함에 담았습니다.', 'Added to your inquiry box.'));
  }

  function removeItem(slug) {
    inquiry = inquiry.filter(function (r) { return r.slug !== slug; });
    saveInquiry(inquiry);
    updateAll();
    toast(t('문의함에서 삭제했습니다.', 'Removed from your inquiry box.'));
  }

  function changeQty(slug, delta) {
    var row = findRow(slug);
    if (!row) return;
    row.qty = Math.max(1, Math.min(999, row.qty + delta));
    saveInquiry(inquiry);
    updateAll();
  }

  function clearInquiry() {
    if (!inquiry.length) return;
    inquiry = [];
    saveInquiry(inquiry);
    updateAll();
    toast(t('문의함을 비웠습니다.', 'Inquiry box emptied.'));
  }

  /* 이벤트 위임 — 카드/드로어의 [문의함 담기] · 문의함 내부 버튼/메모 */
  document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;

    var add = el.closest('[data-add-item]');
    if (add) {
      addItem(add.getAttribute('data-add-item'));
      return;
    }
    var rm = el.closest('[data-inq-remove]');
    if (rm) {
      removeItem(rm.getAttribute('data-inq-remove'));
      return;
    }
    var dec = el.closest('[data-inq-dec]');
    if (dec) {
      changeQty(dec.getAttribute('data-inq-dec'), -1);
      return;
    }
    var inc = el.closest('[data-inq-inc]');
    if (inc) {
      changeQty(inc.getAttribute('data-inq-inc'), 1);
      return;
    }
    var openInq = el.closest('[data-open-inquiry]');
    if (openInq) {
      e.preventDefault();
      openInquiryDrawer();
      return;
    }
  });

  if (inqListEl) {
    inqListEl.addEventListener('input', function (e) {
      var input = e.target;
      if (!input || !input.getAttribute) return;
      var slug = input.getAttribute('data-inq-memo');
      if (!slug) return;
      var row = findRow(slug);
      if (!row) return;
      row.memo = String(input.value).slice(0, 120);
      saveInquiry(inquiry);
      updateSendLink();
    });
  }

  /* ---------------------------------------------------------
     드로어 공통 (열기/닫기 · 배경 · Esc · 포커스 복귀)
     --------------------------------------------------------- */
  var backdrop = document.getElementById('shop-backdrop');
  var inquiryDrawer = document.getElementById('inquiry-drawer');
  var itemDrawer = document.getElementById('item-drawer');
  var activeDrawer = null;
  var lastFocus = null;

  function showDrawer(dr) {
    if (!dr) return;
    if (activeDrawer && activeDrawer !== dr) hideDrawer(activeDrawer, true);
    lastFocus = document.activeElement;
    dr.hidden = false;
    if (backdrop) backdrop.hidden = false;
    void dr.offsetWidth;
    dr.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-on');
    document.body.classList.add('drawer-open');
    activeDrawer = dr;
    var closer = dr.querySelector('.drawer-close');
    if (closer) closer.focus();
    var openBtn = document.getElementById('inquiry-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', dr === inquiryDrawer ? 'true' : 'false');
  }

  function hideDrawer(dr, keepBody) {
    if (!dr) return;
    dr.classList.remove('is-open');
    (function (d) {
      window.setTimeout(function () { if (!d.classList.contains('is-open')) d.hidden = true; }, 260);
    })(dr);
    if (activeDrawer === dr) activeDrawer = null;
    if (!keepBody) {
      if (backdrop) backdrop.classList.remove('is-on');
      window.setTimeout(function () { if (backdrop && !activeDrawer) backdrop.hidden = true; }, 240);
      document.body.classList.remove('drawer-open');
      var openBtn = document.getElementById('inquiry-open');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function openInquiryDrawer() {
    if (!inquiryDrawer) return;
    renderInquiry();
    showDrawer(inquiryDrawer);
  }

  /* ---------------------------------------------------------
     라인업 상세 드로어 (/shop/ 전용, #item-<slug>)
     --------------------------------------------------------- */
  var itemDetailEl = document.getElementById('item-detail');
  var itemKickerEl = document.getElementById('item-kicker');
  var currentItem = null;

  function renderItemDetail(it) {
    var en = curLang() === 'en';
    var specRows = '';
    for (var i = 0; i < it.specs.length; i++) {
      var s = it.specs[i];
      specRows += '<div class="spec-row"><dt>' + esc(en ? s.kEn : s.kKo) + '</dt><dd>' + esc(en ? s.vEn : s.vKo) + '</dd></div>';
    }
    var others = SHOP.items.filter(function (x) { return x.cat === it.cat && x.slug !== it.slug; });
    var more = '';
    for (var j = 0; j < others.length; j++) {
      more += '<a href="#item-' + esc(others[j].slug) + '" data-open-item="' + esc(others[j].slug) + '">' +
        esc(itemName(others[j])) +
        '<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a>';
    }
    var added = !!findRow(it.slug);
    return '' +
      '<div class="item-hero" aria-hidden="true"><svg focusable="false"><use href="#i-thumb-' + esc(it.slug) + '"/></svg></div>' +
      '<div class="item-meta">' +
        '<span class="prod-tag">' + esc(catName(it)) + '</span>' +
        '<span class="prod-badge prod-badge--static">' + esc(t('출시 준비 중', 'Coming soon')) + '</span>' +
        '<span class="lineup-no">LINEUP ' + esc(it.no) + '</span>' +
      '</div>' +
      '<h3 class="item-name" id="item-name">' + esc(itemName(it)) + '</h3>' +
      '<p class="item-line">' + esc(itemLine(it)) + '</p>' +
      '<p class="item-desc">' + esc(itemDesc(it)) + '</p>' +
      '<div class="item-price-row"><strong>' + esc(t('가격 미정 (문의)', 'Price TBD (inquire)')) + '</strong><span>' + esc(t('판매 가격은 확정 후 공개', 'Posted once confirmed')) + '</span></div>' +
      '<h4 class="item-h3">' + esc(t('준비 중인 사양', 'PLANNED SPECS')) + '</h4>' +
      '<dl class="item-specs">' + specRows + '</dl>' +
      '<p class="item-notice">' + esc(t(
        '실제 상품 사진·가격·배송비·재고는 확정되는 대로 그대로 올립니다. 통신판매업 신고와 카드·간편결제 연동 전에는 주문·결제 버튼이 없습니다.',
        'Real photos, price, shipping and stock will be posted exactly as confirmed. There is no order or payment button until the e-commerce registration and payment integration are complete.'
      )) + '</p>' +
      '<div class="item-actions">' +
        '<button type="button" class="btn btn-forest' + (added ? ' is-added' : '') + '" data-add-item="' + esc(it.slug) + '" aria-pressed="' + (added ? 'true' : 'false') + '">' +
          '<svg class="ic" aria-hidden="true"><use href="#i-inbox"/></svg>' +
          '<span>' + esc(added ? t('문의함에 담김', 'In inquiry box') : t('문의함 담기', 'Add to inquiry')) + '</span>' +
        '</button>' +
        '<a class="btn btn-outline" href="/shop/' + esc(it.cat) + '/#item-' + esc(it.slug) + '"><span>' + esc(t('카테고리 페이지에서 보기', 'View on category page')) + '</span></a>' +
      '</div>' +
      (others.length ? '<div class="item-more"><h4>' + esc(t('같은 카테고리의 다른 라인업', 'More in this category')) + '</h4><div class="item-more-links">' + more + '</div></div>' : '');
  }

  function paintItemDetail(it) {
    if (!itemDetailEl) return;
    itemDetailEl.innerHTML = renderItemDetail(it);
    if (itemKickerEl) itemKickerEl.textContent = 'LINEUP ' + it.no + ' · ' + catName(it);
  }

  function refreshDetailIfOpen() {
    if (currentItem && itemDetailEl && activeDrawer === itemDrawer) paintItemDetail(itemsBySlug[currentItem]);
  }

  function openItem(slug, pushHash) {
    if (!itemDrawer || !itemDetailEl || !itemsBySlug[slug]) return;
    currentItem = slug;
    paintItemDetail(itemsBySlug[slug]);
    if (pushHash !== false && location.hash !== '#item-' + slug) {
      try { history.pushState({ item: slug }, '', '#item-' + slug); } catch (e) { location.hash = '#item-' + slug; }
    }
    if (activeDrawer !== itemDrawer) showDrawer(itemDrawer);
    itemDetailEl.scrollTop = 0;
  }

  function closeItem() {
    if (!itemDrawer) return;
    hideDrawer(itemDrawer, false);
    currentItem = null;
    if (location.hash && location.hash.indexOf('#item-') === 0) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    }
  }

  /* ---------------------------------------------------------
     드로어 전역 이벤트
     --------------------------------------------------------- */
  var inquiryOpenBtn = document.getElementById('inquiry-open');
  if (inquiryOpenBtn) {
    inquiryOpenBtn.addEventListener('click', function () {
      if (activeDrawer === inquiryDrawer) { hideDrawer(inquiryDrawer, false); return; }
      openInquiryDrawer();
    });
  }
  var inquirySend = document.getElementById('inquiry-send');
  if (inquirySend) {
    inquirySend.addEventListener('click', function (e) {
      if (!inquiry.length) {
        e.preventDefault();
        toast(t('문의함이 비어 있습니다. 마음에 드는 라인업을 먼저 담아 주세요.', 'Your inquiry box is empty. Add a lineup first.'));
      }
    });
  }
  var inquiryClear = document.getElementById('inquiry-clear');
  if (inquiryClear) inquiryClear.addEventListener('click', clearInquiry);

  document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;

    var closer = el.closest('[data-close-drawer]');
    if (closer) {
      if (activeDrawer === itemDrawer) { closeItem(); }
      else if (activeDrawer) { hideDrawer(activeDrawer, false); }
      return;
    }
    var opener = el.closest('[data-open-item]');
    if (opener && itemDrawer) {
      e.preventDefault();
      openItem(opener.getAttribute('data-open-item'), true);
      return;
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', function () {
      if (activeDrawer === itemDrawer) { closeItem(); }
      else if (activeDrawer) { hideDrawer(activeDrawer, false); }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !activeDrawer) return;
    if (activeDrawer === itemDrawer) { closeItem(); }
    else { hideDrawer(activeDrawer, false); }
  });

  /* 해시(#item-<slug>)와 상세 드로어 동기화 */
  function slugFromHash() {
    var m = (location.hash || '').match(/^#item-(.+)$/);
    if (!m) return null;
    var slug = '';
    try { slug = decodeURIComponent(m[1]); } catch (e) { slug = m[1]; }
    return itemsBySlug[slug] ? slug : null;
  }
  function syncFromHash() {
    if (!itemDrawer) return;
    var slug = slugFromHash();
    if (slug) {
      if (currentItem !== slug || activeDrawer !== itemDrawer) openItem(slug, false);
    } else if (activeDrawer === itemDrawer) {
      hideDrawer(itemDrawer, false);
      currentItem = null;
    }
  }
  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('hashchange', syncFromHash);

  /* ---------------------------------------------------------
     /shop/ 검색 + 카테고리/상태 필터
     --------------------------------------------------------- */
  var catalog = document.getElementById('shop-catalog');
  var searchForm = document.getElementById('shop-search-form');
  var searchInput = document.getElementById('shop-search');
  var searchClear = document.getElementById('shop-search-clear');

  if (catalog) {
    var resultEl = document.getElementById('shop-result');
    var emptyEl = document.getElementById('shop-empty');
    var resetBtn = document.getElementById('shop-reset');
    var state = { cat: 'all', status: 'all', q: '' };
    var catBtns = document.querySelectorAll('[data-cat-filter]');
    var statusBtns = document.querySelectorAll('[data-status-filter]');
    var cards = [].slice.call(catalog.querySelectorAll('.prod-card'));

    var matches = function (card) {
      if (state.cat !== 'all' && card.getAttribute('data-cat') !== state.cat) return false;
      if (state.status !== 'all' && card.getAttribute('data-status') !== state.status) return false;
      if (state.q) {
        var hay = card.getAttribute('data-search') || '';
        var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
        for (var i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) === -1) return false;
        }
      }
      return true;
    };

    var applyShopFilter = function (updateUrl) {
      var shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var ok = matches(cards[i]);
        cards[i].hidden = !ok;
        if (ok) shown++;
      }
      for (var c = 0; c < catBtns.length; c++) {
        var onC = catBtns[c].getAttribute('data-cat-filter') === state.cat;
        catBtns[c].classList.toggle('is-active', onC);
        catBtns[c].setAttribute('aria-pressed', onC ? 'true' : 'false');
      }
      for (var s = 0; s < statusBtns.length; s++) {
        var onS = statusBtns[s].getAttribute('data-status-filter') === state.status;
        statusBtns[s].classList.toggle('is-active', onS);
        statusBtns[s].setAttribute('aria-pressed', onS ? 'true' : 'false');
      }
      if (emptyEl) emptyEl.hidden = shown !== 0;
      if (resetBtn) resetBtn.hidden = !(state.cat !== 'all' || state.status !== 'all' || state.q);
      if (resultEl) {
        var en = curLang() === 'en';
        if (state.q) {
          resultEl.innerHTML = en
            ? 'Results for \u201C' + esc(state.q) + '\u201D: <b>' + shown + '</b>'
            : '\u201C' + esc(state.q) + '\u201D 검색 결과 <b>' + shown + '</b>개';
        } else {
          resultEl.innerHTML = en
            ? 'Total <b>' + shown + '</b> lineups · Coming soon'
            : '총 <b>' + shown + '</b>개 라인업 · ' + t('출시 준비 중', 'Coming soon');
        }
      }
      if (searchClear) searchClear.hidden = !state.q;
      if (updateUrl) {
        var url = location.pathname + (state.q ? '?q=' + encodeURIComponent(state.q) : '') + (location.hash || '');
        try { history.replaceState(null, '', url); } catch (e) {}
      }
    };

    /* 초기 검색어: /shop/?q=... */
    var q0 = '';
    try { q0 = new URLSearchParams(location.search).get('q') || ''; } catch (e) { q0 = ''; }
    if (searchInput && q0) searchInput.value = q0;
    state.q = q0.trim();
    applyShopFilter(false);

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.q = this.value.trim();
        applyShopFilter(true);
      });
    }
    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        state.q = (searchInput ? searchInput.value : '').trim();
        applyShopFilter(true);
      });
    }
    if (searchClear) {
      searchClear.addEventListener('click', function () {
        if (searchInput) { searchInput.value = ''; searchInput.focus(); }
        state.q = '';
        applyShopFilter(true);
      });
    }
    for (var cf = 0; cf < catBtns.length; cf++) {
      catBtns[cf].addEventListener('click', function () {
        state.cat = this.getAttribute('data-cat-filter') || 'all';
        applyShopFilter(true);
      });
    }
    for (var sf = 0; sf < statusBtns.length; sf++) {
      statusBtns[sf].addEventListener('click', function () {
        state.status = this.getAttribute('data-status-filter') || 'all';
        applyShopFilter(true);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.cat = 'all'; state.status = 'all'; state.q = '';
        if (searchInput) searchInput.value = '';
        applyShopFilter(true);
      });
    }

    /* 언어 전환 시 결과 문구 갱신 */
    document.addEventListener('acorntree:lang', function () {
      if (document.getElementById('shop-catalog')) applyShopFilter(false);
    });

    /* 직접 링크(/shop/#item-<slug>)로 상세 드로어 열기 */
    var initial = slugFromHash();
    if (initial) openItem(initial, false);
  } else if (searchInput) {
    /* 카테고리 페이지: 검색어는 /shop/?q= 로 이동, 지우기 버튼만 동작 */
    if (searchClear) {
      searchInput.addEventListener('input', function () { searchClear.hidden = !this.value; });
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        searchClear.hidden = true;
        searchInput.focus();
      });
    }
  }

  /* ---------------------------------------------------------
     초기화 · 언어 전환 반영
     --------------------------------------------------------- */
  updateCounts();
  updateButtons();
  renderInquiry();

  document.addEventListener('acorntree:lang', function () {
    updateCounts();
    renderInquiry();
    refreshDetailIfOpen();
    if (currentItem) {
      var it = itemsBySlug[currentItem];
      if (itemKickerEl && it) itemKickerEl.textContent = 'LINEUP ' + it.no + ' · ' + catName(it);
    }
  });
})();
