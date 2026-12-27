/* =============================================================
   ACORNTREE 공식 블로그 (/blog/) — 분류 필터 (매거진 레이아웃)
   [data-blog-filter] 클릭 → #blog-list .post-card[data-cat] 표시/숨김
   - 대표 글(.post-featured) + 썸네일 카드 3열(.blog-grid) 모두 대상
   - 분류를 고르면 대표 글·그리드를 거르고 .blog-list 에 is-filtered 부여
   - ?cat=app|senior|privacy|company 로 바로 거른 상태로 열 수 있음
   - KR/EN 토글(acorntree:lang) 시 결과 개수 문구 갱신
   ============================================================= */
(function () {
  'use strict';

  var list = document.getElementById('blog-list');
  var grid = document.getElementById('blog-grid');
  var scope = list || grid;
  if (!scope) return;

  var cards = [].slice.call(scope.querySelectorAll('.post-card'));
  var btns = [].slice.call(document.querySelectorAll('[data-blog-filter]'));
  var resultEl = document.getElementById('blog-result');
  var emptyEl = document.getElementById('blog-empty');
  var VALID = ['all', 'app', 'senior', 'privacy', 'company'];
  var cur = 'all';

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ko'; }

  function apply() {
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var ok = cur === 'all' || cards[i].getAttribute('data-cat') === cur;
      cards[i].hidden = !ok;
      if (ok) shown++;
    }
    if (list) list.classList.toggle('is-filtered', cur !== 'all');
    for (var b = 0; b < btns.length; b++) {
      var on = btns[b].getAttribute('data-blog-filter') === cur;
      btns[b].classList.toggle('is-active', on);
      btns[b].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (resultEl) {
      resultEl.innerHTML = lang() === 'en'
        ? 'Total <b>' + shown + '</b> post' + (shown === 1 ? '' : 's')
        : '총 <b>' + shown + '</b>개의 글';
    }
  }

  for (var k = 0; k < btns.length; k++) {
    btns[k].addEventListener('click', function () {
      var v = this.getAttribute('data-blog-filter') || 'all';
      cur = VALID.indexOf(v) === -1 ? 'all' : v;
      apply();
    });
  }

  document.addEventListener('acorntree:lang', apply);

  try {
    var q = new URLSearchParams(location.search).get('cat') || '';
    if (VALID.indexOf(q) !== -1) cur = q;
  } catch (e) {}

  apply();
})();
