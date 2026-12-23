// Birth input uses Gregorian dates and fixed UTC+09:00, with the day turning at 00:00.
// Years and months turn at the twelve jie, beginning at the 315° longitude of 입춘.
// Sources: https://encykorea.aks.ac.kr/Article/E0025957
//          https://astro.kasi.re.kr/kor/life/post/calendarData?search_year=2024
const DAY = 86400000;
const MINUTE = 60000;
const KST = 9 * 60 * MINUTE;
const DEG = Math.PI / 180;
const WINDOW = 20 * MINUTE;
const mod = (value, divisor) => ((value % divisor) + divisor) % divisor;
const sin = angle => Math.sin(angle * DEG);
const cos = angle => Math.cos(angle * DEG);

export const ELEMENTS = ['목', '화', '토', '금', '수'];
const STEMS = [...'갑을병정무기경신임계'].map((ko, i) => ({
  ko, han: '甲乙丙丁戊己庚辛壬癸'[i], element: ELEMENTS[Math.floor(i / 2)]
}));
const BRANCHES = [...'자축인묘진사오미신유술해'].map((ko, i) => ({
  ko, han: '子丑寅卯辰巳午未申酉戌亥'[i], element: '수토목목토화화토금금토수'[i]
}));
const IMAGES = [
  ['곧게 자라는 나무', '키 큰 나무가 뿌리를 내리듯, 꾸준히 지켜 갈 기준을 떠올려 보세요.'],
  ['길을 따라 뻗는 덩굴', '덩굴이 틈을 찾아 자라듯, 상황에 맞게 방향을 바꿀 여지를 살펴보세요.'],
  ['들판을 비추는 해', '햇빛이 들판을 두루 밝히듯, 다른 사람과 나눌 생각을 한 가지 골라 보세요.'],
  ['가까이를 밝히는 등불', '등불이 곁을 밝히듯, 당장 손이 닿는 곳에서 돌볼 일을 찾아보세요.'],
  ['자리를 지키는 산', '산이 제자리를 지키듯, 시간이 흘러도 소중하게 여길 기준을 생각해 보세요.'],
  ['씨앗을 품는 흙', '밭흙이 씨앗을 품듯, 무언가 자라도록 마련해 줄 조건을 살펴보세요.'],
  ['단단한 쇠', '쇠를 벼려 쓰임을 만들듯, 결정을 앞두고 무엇을 덜어낼지 생각해 보세요.'],
  ['정성껏 다듬은 보석', '보석의 결을 들여다보듯, 작은 차이가 의미를 갖는 부분을 찾아보세요.'],
  ['넓게 흐르는 강', '강이 굽이를 돌아 흐르듯, 지금 상황을 더 넓은 흐름 속에서 살펴보세요.'],
  ['대지를 적시는 이슬', '이슬이 소리 없이 스며들듯, 작은 변화가 쌓이는 곳을 눈여겨보세요.']
];

// Amplitude, phase (degrees) and frequency (degrees/Julian century) for solar
// longitude from Bretagnon and Simon, Planetary Programs and Tables (1986).
const SOLAR_TERMS = [
  [403406,270.54861,.9287892], [195207,340.19128,35999.1376958], [119433,63.91854,35999.4089666],
  [112392,331.26220,35998.7287385], [3891,317.843,71998.20261], [2819,86.631,71998.4403],
  [1721,240.052,36000.35726], [660,310.26,71997.4812], [350,247.23,32964.4678],
  [334,260.87,-19.4410], [314,297.82,445267.1117], [268,343.14,45036.8840],
  [242,166.79,3.1008], [234,81.53,22518.4434], [158,3.50,-19.9739],
  [132,132.75,65928.9345], [129,182.95,9038.0293], [114,162.03,3034.7684],
  [99,29.8,33718.148], [93,266.4,3034.448], [86,249.2,-2280.773],
  [78,157.6,29929.992], [72,257.8,31556.493], [68,185.1,149.588],
  [64,69.9,9037.750], [46,8,107997.405], [38,197.1,-4444.176],
  [37,250.4,151.771], [32,65.3,67555.316], [29,162.7,31556.080],
  [28,341.5,-4561.540], [27,291.6,107996.706], [27,98.5,1221.655],
  [25,146.7,62894.167], [24,110,31437.369], [21,5.2,14578.298],
  [21,342.6,-31931.757], [20,230.9,34777.243], [18,256.1,1221.999],
  [17,45.3,62894.511], [14,242.9,-4442.039], [13,115.2,107997.909],
  [13,151.8,119.066], [13,285.3,16859.071], [12,53.3,-4.578],
  [10,126.6,26895.292], [10,205.7,-39.127], [10,85.9,12297.536],
  [10,146.1,90073.778]
];
const JIE = ['입춘','경칩','청명','입하','망종','소서','입추','백로','한로','입동','대설','소한'];

function solarLongitude(utcMs) {
  const year = new Date(utcMs).getUTCFullYear();
  // TT - UTC changes slowly; error in this interpolation is only a few seconds
  // during the supported range, well inside the displayed boundary window.
  let ttMinusUtcSeconds;
  if (year < 1920) {
    const u = year - 1900;
    ttMinusUtcSeconds = -2.79 + 1.494119 * u - .0598939 * u ** 2 + .0061966 * u ** 3 - .000197 * u ** 4;
  } else if (year < 1962) {
    // Approximate historical delta-T through documented decadal values.
    const decades = [21.2, 24.0, 24.3, 29.1, 33.2, 40.2];
    const decade = Math.floor((year - 1920) / 10);
    ttMinusUtcSeconds = decades[decade] + (decades[decade + 1] - decades[decade]) * ((year % 10) / 10);
  } else {
    ttMinusUtcSeconds = Math.min(69.184, 35 + .66 * (year - 1962));
  }
  const t = (utcMs / DAY + 2440587.5 - 2451545 + ttMinusUtcSeconds / 86400) / 36525;
  let periodic = 0;
  for (const [amplitude, phase, frequency] of SOLAR_TERMS) {
    periodic += amplitude * sin(phase + frequency * t);
  }
  const geometric = 282.7771834 + 36000.76953744 * t + periodic * 1e-7 / DEG;
  const aberration = .0000974 * cos(177.63 + 35999.01848 * t) - .005575;
  const nutation = -.004778 * sin(124.90 - 1934.134 * t + .002063 * t * t)
                 - .0003667 * sin(201.11 + 72001.5377 * t + .00057 * t * t);
  return mod(geometric + aberration + nutation, 360);
}

function pillar(label, stemIndex, branchIndex) {
  const stem = STEMS[mod(stemIndex, 10)];
  const branch = BRANCHES[mod(branchIndex, 12)];
  return {label, stem, branch, ko: stem.ko + branch.ko, han: stem.han + branch.han};
}

function season(utcMs) {
  const civil = new Date(utcMs + KST);
  const index = Math.floor(mod(solarLongitude(utcMs) - 315, 360) / 30);
  const beforeSpring = civil.getUTCMonth() <= 1 && index >= 10;
  const yearCycle = civil.getUTCFullYear() - (beforeSpring ? 1 : 0) - 4;
  return {
    index,
    year: pillar('연주', yearCycle, yearCycle),
    month: pillar('월주', 2 * mod(yearCycle, 5) + 2 + index, 2 + index)
  };
}

function describeSeason(value) {
  return value.year.ko + '년 ' + value.month.ko + '월';
}

export function todayKST() {
  return new Date(Date.now() + KST).toISOString().slice(0, 10);
}

/**
 * Calculate visible stem/branch elements (without hidden stems or weightings).
 * date: YYYY-MM-DD, time: HH:mm in fixed KST; null or '' means unknown.
 * Returns pillars in year/month/day/hour order (null hour if unknown), dayMaster,
 * counts keyed by Korean element, total (6/8), and an array of Korean warnings.
 * On an uncertain jie date the displayed yearly/monthly pillars and counts use
 * the stated reference instant; warnings name both possible year/month pairs.
 */
export function calculateSaju(date, time = null) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new RangeError('생년월일을 양력으로 입력해 주세요.');
  }
  const civilMs = Date.parse(date + 'T00:00:00Z');
  if (!Number.isFinite(civilMs) || new Date(civilMs).toISOString().slice(0, 10) !== date) {
    throw new RangeError('실제 달력에 있는 생년월일을 입력해 주세요.');
  }
  if (date < '1900-01-01' || date > todayKST()) {
    throw new RangeError('1900년 1월 1일부터 오늘까지의 생년월일을 입력해 주세요.');
  }
  const hasTime = time !== null && time !== '';
  if (hasTime && (typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time))) {
    throw new RangeError('출생 시각을 00:00부터 23:59 사이로 입력해 주세요.');
  }
  const [hour, minute] = hasTime ? time.split(':').map(Number) : [12, 0];
  const midnight = civilMs - KST;
  const moment = midnight + (hour * 60 + minute) * MINUTE;
  const current = season(moment);
  const before = season((hasTime ? moment : midnight) - WINDOW);
  const after = season((hasTime ? moment : midnight + DAY - 1) + WINDOW);
  const warnings = [];
  if (before.index !== after.index) {
    const edge = JIE[after.index];
    const alternatives = `절입 전은 ${describeSeason(before)}, 절입 후는 ${describeSeason(after)}입니다.`;
    warnings.push(hasTime
      ? `입력한 시각이 ${edge} 절입 추정 시각의 앞뒤 20분 이내입니다. ${alternatives} 표시된 연·월주와 오행은 추정값입니다.`
      : `${edge} 절입 전후에 걸릴 수 있는 날입니다. ${alternatives} 출생 시각을 몰라 연·월주와 오행을 정오 기준으로 표시합니다.`);
  }
  const dayCycle = 40 + (civilMs - Date.UTC(2024, 1, 10)) / DAY; // 甲辰 day
  const day = pillar('일주', dayCycle, dayCycle);
  const hourBranch = Math.floor((hour + 1) / 2) % 12;
  const hourPillar = hasTime ? pillar('시주', 2 * mod(dayCycle, 5) + hourBranch, hourBranch) : null;
  const pillars = [current.year, current.month, day, hourPillar];
  const counts = {목:0, 화:0, 토:0, 금:0, 수:0};
  for (const entry of pillars) {
    if (!entry) continue;
    counts[entry.stem.element]++;
    counts[entry.branch.element]++;
  }
  const [image, meaning] = IMAGES[mod(dayCycle, 10)];
  return {pillars, dayMaster:{...day.stem, image, meaning}, counts, total: hasTime ? 8 : 6, warnings};
}

// ============================================================================
// 명리 심화 분석 — 십신(十神) · 12운성 · 지장간 · 합·충·형·파·해·원진 · 천을귀인 ·
// 간이 신강/신약 판정 · 보완 오행(용신 참고)
// 전통 명리학의 기본 규칙표를 그대로 계산합니다. (참고·성찰용 간이 기준)
// ============================================================================
const STEM_KO = [...'갑을병정무기경신임계'];
const BRANCH_KO = [...'자축인묘진사오미신유술해'];

export const TEN_GODS = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];

// 십신: 일간(day stem)을 기준으로 대상 천간의 관계를 계산합니다.
// 0 같은 오행(비겁) · 1 내가 생(식상) · 2 내가 극(재성) · 3 나를 극(관성) · 4 나를 생(인성)
export function tenGodOf(dayStemIdx, targetStemIdx) {
  const d = Math.floor(mod(dayStemIdx, 10) / 2);
  const t = Math.floor(mod(targetStemIdx, 10) / 2);
  const same = mod(dayStemIdx, 10) % 2 === mod(targetStemIdx, 10) % 2;
  const relation = mod(t - d, 5);
  const families = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];
  return families[relation][same ? 0 : 1];
}

// 12운성: 일간 기준 해당 지지의 자리. 양간은 순행, 음간은 역행합니다.
const LIFE_STAGES = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
const STAGE_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]; // 갑해 을오 병인 정유 무인 기유 경사 신자 임신 계묘

export function lifeStageOf(dayStemIdx, branchIdx) {
  const s = mod(dayStemIdx, 10);
  const dir = s % 2 === 0 ? 1 : -1;
  return LIFE_STAGES[mod((branchIdx - STAGE_START[s]) * dir, 12)];
}

// 지장간(藏干): [정기, 중기, 여기] 순. 첫 항목이 그 지지의 본기(정기)입니다.
const HIDDEN_STEMS = [
  [9, 8],       // 子 癸 壬
  [5, 7, 9],    // 丑 己 辛 癸
  [0, 2, 4],    // 寅 甲 丙 戊
  [1, 0],       // 卯 乙 甲
  [4, 1, 9],    // 辰 戊 乙 癸
  [2, 6, 4],    // 巳 丙 庚 戊
  [3, 5, 2],    // 午 丁 己 丙
  [5, 3, 1],    // 未 己 丁 乙
  [6, 8, 4],    // 申 庚 壬 戊
  [7],          // 酉 辛
  [4, 7, 3],    // 戌 戊 辛 丁
  [8, 0]        // 亥 壬 甲
];

// 천을귀인(天乙貴人): 일간별로 지지에서 찾는 귀인 자리.
// 甲戊庚 丑未 · 乙己 子申 · 丙丁 亥酉 · 壬癸 卯巳 · 辛 午寅
const NOBLE_BRANCHES = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];

export function mainQiStem(branchIdx) {
  return HIDDEN_STEMS[mod(branchIdx, 12)][0];
}

export function isNobleBranch(dayStemIdx, branchIdx) {
  return NOBLE_BRANCHES[mod(dayStemIdx, 10)].includes(mod(branchIdx, 12));
}

const YUKHAP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];          // 육합
const WONJIN = [[0, 7], [1, 6], [2, 9], [3, 8], [4, 11], [5, 10]];          // 원진
const HYEONG = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3]];  // 형(삼형·상형)
const HYEONG_SELF = [4, 6, 9, 11];                                          // 자형(辰午酉亥)
const PA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]];              // 파
const HAE = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];             // 해
const SAMHAP = [                                                            // 삼합
  { branches: [8, 0, 4], name: '申子辰 수국' },
  { branches: [11, 3, 7], name: '亥卯未 목국' },
  { branches: [2, 6, 10], name: '寅午戌 화국' },
  { branches: [5, 9, 1], name: '巳酉丑 금국' }
];
const STEM_HAP = [[0, 5], [1, 6], [2, 7], [3, 8], [4, 9]];                  // 천간합
const STEM_CLASH = [[0, 6], [1, 7], [2, 8], [3, 9]];                        // 천간충

const pairIn = (pairs, a, b) => pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const hasBatchim = word => { const c = word.charCodeAt(word.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
const josaSfx = (word, withB, withoutB) => hasBatchim(word) ? withB : withoutB;
const josa = (word, withB, withoutB) => word + josaSfx(word, withB, withoutB);

// 두 지지 사이의 합·충·형·파·해·원진 관계를 모두 돌려줍니다.
export function branchRelations(a, b) {
  const out = [];
  if (a === b) {
    if (HYEONG_SELF.includes(a)) out.push({ type: '형', label: '자형' });
    return out;
  }
  if (Math.abs(a - b) === 6) out.push({ type: '충', label: '충' });
  if (pairIn(YUKHAP, a, b)) out.push({ type: '육합', label: '육합' });
  if (pairIn(HYEONG, a, b)) out.push({ type: '형', label: '형' });
  if (pairIn(PA, a, b)) out.push({ type: '파', label: '파' });
  if (pairIn(HAE, a, b)) out.push({ type: '해', label: '해' });
  if (pairIn(WONJIN, a, b)) out.push({ type: '원진', label: '원진' });
  const group = SAMHAP.find(g => g.branches.includes(a) && g.branches.includes(b));
  if (group) out.push({ type: '삼합', label: '반합(' + group.name + ')', group: group.name });
  return out;
}

export function stemPairRelation(a, b) {
  if (pairIn(STEM_HAP, a, b)) return '천간합';
  if (pairIn(STEM_CLASH, a, b)) return '천간충';
  return null;
}

const SLOTS = ['연지', '월지', '일지', '시지'];

/**
 * 사주 심화 분석. calculateSaju 결과를 바탕으로 십신·12운성·지장간·관계·천을귀인·
 * 신강/신약 간이 판정·보완 오행(용신 참고)을 계산합니다.
 */
export function analyzeSaju(date, time = null) {
  const saju = calculateSaju(date, time);
  const pj = saju.pillars;
  const stemIdxOf = p => STEM_KO.indexOf(p.stem.ko);
  const branchIdxOf = p => BRANCH_KO.indexOf(p.branch.ko);
  const dayStemIdx = stemIdxOf(pj[2]);

  const pillarsBasic = pj.map((p, i) => p ? ({
    label: p.label, slot: SLOTS[i], ko: p.ko, han: p.han,
    stemIdx: stemIdxOf(p), branchIdx: branchIdxOf(p),
    stemEl: p.stem.element, branchEl: p.branch.element
  }) : null);

  const pillarInfo = pj.map((p, i) => {
    if (!p) return null;
    const b = pillarsBasic[i].branchIdx;
    const s = pillarsBasic[i].stemIdx;
    const hidden = HIDDEN_STEMS[b];
    return {
      label: p.label, ko: p.ko, han: p.han,
      stemGod: i === 2 ? '일간' : tenGodOf(dayStemIdx, s),
      branchGod: tenGodOf(dayStemIdx, hidden[0]),
      stage: lifeStageOf(dayStemIdx, b),
      hidden: hidden.map(h => ({ ko: STEM_KO[h], god: tenGodOf(dayStemIdx, h) }))
    };
  });

  const relations = [];
  for (let i = 0; i < pj.length; i++) {
    for (let j = i + 1; j < pj.length; j++) {
      if (!pj[i] || !pj[j]) continue;
      const a = pillarsBasic[i], b = pillarsBasic[j];
      for (const rel of branchRelations(a.branchIdx, b.branchIdx)) {
        relations.push({
          type: rel.type, label: rel.label, group: rel.group || null, between: a.slot + '·' + b.slot,
          text: a.slot + ' ' + josa(a.ko.slice(1), '과', '와') + ' ' + b.slot + ' ' + josa(b.ko.slice(1), '이', '가') + ' ' + rel.label + '을 이룹니다.'
        });
      }
      const stemRel = stemPairRelation(a.stemIdx, b.stemIdx);
      if (stemRel) {
        relations.push({
          type: stemRel, label: stemRel, group: null, between: a.label + '·' + b.label,
          text: a.label + ' 천간 ' + josa(STEM_KO[a.stemIdx], '과', '와') + ' ' + b.label + ' 천간 ' + josa(STEM_KO[b.stemIdx], '이', '가') + ' ' + stemRel + '을 이룹니다.'
        });
      }
    }
  }

  // 세 지지가 모두 모이면 반합 표시를 지우고 삼합으로 정리합니다.
  const present = new Map();
  pillarsBasic.forEach(p => { if (p) present.set(p.branchIdx, (present.get(p.branchIdx) || []).concat(p.slot)); });
  for (const g of SAMHAP) {
    if (g.branches.every(b => present.has(b))) {
      for (let k = relations.length - 1; k >= 0; k--) {
        if (relations[k].type === '삼합' && relations[k].group === g.name) relations.splice(k, 1);
      }
      const slots = g.branches.map(b => present.get(b)[0]);
      relations.push({
        type: '삼합', label: '삼합(' + g.name + ')', group: g.name, between: slots.join('·'),
        text: slots.join('·') + '가 모여 ' + g.name + ' 삼합을 이룹니다.'
      });
    }
  }

  const noble = pillarsBasic.filter(p => p && isNobleBranch(dayStemIdx, p.branchIdx))
    .map(p => ({ slot: p.slot, ko: p.ko.slice(1), han: p.han.slice(1) }));

  // 신강/신약 간이 판정: 월령(월지) 40점 만점 + 나머지 글자의 비겁·인성 개수
  const dayElIdx = ELEMENTS.indexOf(saju.dayMaster.element);
  const monthElIdx = ELEMENTS.indexOf(pj[1].branch.element);
  let monthScore = 0;
  if (monthElIdx === dayElIdx) monthScore = 40;
  else if ((monthElIdx + 1) % 5 === dayElIdx) monthScore = 30;
  let supportCount = 0, otherCount = 0;
  pj.forEach((p, i) => {
    if (!p) return;
    [p.stem.element, p.branch.element].forEach((elStr, k) => {
      if (i === 1 && k === 1) return;
      const el = ELEMENTS.indexOf(elStr);
      if (el === dayElIdx || (el + 1) % 5 === dayElIdx) supportCount++; else otherCount++;
    });
  });
  const ratio = (monthScore + supportCount * 10) / (40 + (supportCount + otherCount) * 10);
  const level = ratio >= 0.55 ? '신강' : ratio >= 0.40 ? '중화' : '신약';

  const count = el => saju.counts[el] || 0;
  const weakestOf = list => list.reduce((best, c) => count(ELEMENTS[c]) < count(ELEMENTS[best]) ? c : best, list[0]);
  let yongIdx;
  if (level === '신강') yongIdx = weakestOf([(dayElIdx + 1) % 5, (dayElIdx + 3) % 5, (dayElIdx + 2) % 5]);
  else if (level === '신약') yongIdx = weakestOf([(dayElIdx + 4) % 5, dayElIdx]);
  else yongIdx = weakestOf([0, 1, 2, 3, 4]);
  const heeIdx = (yongIdx + 4) % 5;

  const insufficient = ELEMENTS.filter(e => count(e) <= 1);
  const excessive = ELEMENTS.filter(e => count(e) >= 3);

  const tenGodCounts = {};
  pillarsBasic.forEach((p, i) => {
    if (!p) return;
    if (i !== 2) {
      const g = tenGodOf(dayStemIdx, p.stemIdx);
      tenGodCounts[g] = (tenGodCounts[g] || 0) + 1;
    }
    const bg = tenGodOf(dayStemIdx, HIDDEN_STEMS[p.branchIdx][0]);
    tenGodCounts[bg] = (tenGodCounts[bg] || 0) + 1;
  });

  return {
    saju, dayStemIdx, dayBranchIdx: pillarsBasic[2].branchIdx,
    pillarsBasic, pillarInfo, relations, noble,
    strength: { ratio: Math.round(ratio * 100), level, monthFed: monthScore > 0, supportCount, otherCount },
    yongsin: { index: yongIdx, element: ELEMENTS[yongIdx], heesinIndex: heeIdx, heesin: ELEMENTS[heeIdx] },
    elementCounts: saju.counts, insufficient, excessive, tenGodCounts,
    dayMaster: { ...saju.dayMaster, index: dayStemIdx, elementIndex: dayElIdx }
  };
}

/** YYYY-MM-DD의 일진(日辰)을 계산합니다. 2024-02-10 = 甲辰(갑진) 기준. */
export function dayPillarOf(dateStr) {
  const civilMs = Date.parse(dateStr + 'T00:00:00Z');
  const dayCycle = 40 + (civilMs - Date.UTC(2024, 1, 10)) / DAY;
  const s = mod(dayCycle, 10), b = mod(dayCycle, 12);
  return {
    stemIdx: s, branchIdx: b, stem: STEMS[s], branch: BRANCHES[b],
    ko: STEMS[s].ko + BRANCHES[b].ko, han: STEMS[s].han + BRANCHES[b].han
  };
}

/** 연도별 세운 간지(입춘 기준 연주와 같은 계산) */
export function yearPillarOf(year) {
  const cycle = mod(year - 4, 60);
  const s = mod(cycle, 10), b = mod(cycle, 12);
  return { stemIdx: s, branchIdx: b, ko: STEMS[s].ko + BRANCHES[b].ko, han: STEMS[s].han + BRANCHES[b].han };
}

// ---- 일진 점수(좋은 날 · 나쁜 날) ----
const STEM_GOD_WEIGHT = { 식신: 6, 정재: 6, 정관: 7, 정인: 6, 편재: 3, 편인: 2, 비견: 1, 편관: 0, 상관: -3, 겁재: -4 };
const BRANCH_GOD_WEIGHT = { 식신: 3, 정재: 3, 정관: 4, 정인: 3, 편재: 2, 편인: 1, 비견: 1, 편관: -1, 상관: -2, 겁재: -3 };
const STAGE_WEIGHT = { 장생: 6, 목욕: -1, 관대: 4, 건록: 3, 제왕: 1, 쇠: -1, 병: -2, 사: -3, 묘: -2, 절: -3, 태: 1, 양: 2 };
const SLOT_WEIGHT = {
  일지: { 충: 14, 형: 8, 파: 6, 해: 5, 원진: 6, 육합: 10, 삼합: 8 },
  월지: { 충: 10, 형: 5, 파: 4, 해: 3, 원진: 4, 육합: 8, 삼합: 6 },
  연지: { 충: 6, 형: 3, 파: 3, 해: 2, 원진: 3, 육합: 6, 삼합: 5 },
  시지: { 충: 5, 형: 3, 파: 2, 해: 2, 원진: 3, 육합: 5, 삼합: 4 }
};
const GOD_PURPOSE = {
  정관: { contract: 7, people: 3, money: 2, rest: -1 },
  정인: { contract: 4, people: 2, money: 1, rest: 4 },
  정재: { contract: 4, people: 2, money: 7, rest: 0 },
  편재: { contract: 2, people: 1, money: 6, rest: -1 },
  식신: { contract: 2, people: 2, money: 3, rest: 5 },
  상관: { contract: -4, people: -4, money: 1, rest: -2 },
  편관: { contract: 0, people: -1, money: -1, rest: -3 },
  편인: { contract: 0, people: -1, money: 0, rest: 2 },
  비견: { contract: 1, people: 1, money: -1, rest: 0 },
  겁재: { contract: -5, people: -2, money: -6, rest: -1 }
};
const STAGE_PURPOSE = {
  장생: { contract: 3, people: 2, money: 2, rest: 2 },
  관대: { contract: 3, people: 2, money: 1, rest: 0 },
  건록: { contract: 2, people: 1, money: 3, rest: 0 },
  제왕: { contract: 2, people: 1, money: 1, rest: -1 },
  태: { contract: 0, people: 1, money: 0, rest: 3 },
  양: { contract: 0, people: 1, money: 0, rest: 2 },
  목욕: { contract: -1, people: -2, money: -2, rest: 0 },
  병: { contract: -1, people: 0, money: 0, rest: -1 },
  사: { contract: -2, people: -1, money: -1, rest: -2 },
  절: { contract: -2, people: -1, money: -1, rest: -2 }
};

/**
 * 하루의 일진을 사용자 사주(analysis)와 비교해 점수·등급·이유·활동 적합도를 계산합니다.
 * 점수 50에서 시작해 천을귀인·합·보완 오행·십신·12운성을 더하고 충·형·파·해·원진을 덜어 냅니다.
 */
export function dayFortune(dateStr, a) {
  const dm = a.dayStemIdx;
  const dp = dayPillarOf(dateStr);
  const ds = dp.stemIdx, db = dp.branchIdx;
  const stem = dp.stem, branch = dp.branch;
  const stemGod = tenGodOf(dm, ds);
  const branchGod = tenGodOf(dm, mainQiStem(db));
  const stage = lifeStageOf(dm, db);
  const dayElIdx = ELEMENTS.indexOf(stem.element);
  const branchElIdx = ELEMENTS.indexOf(branch.element);
  const yongIdx = a.yongsin.index, heeIdx = a.yongsin.heesinIndex;

  let score = 50;
  const good = [], caution = [], tags = [];
  const addGood = (w, label, text, tag) => { score += w; good.push({ label, text, weight: w }); tags.push(tag); };
  const addCaution = (w, label, text, tag) => { score -= w; caution.push({ label, text, weight: w }); tags.push(tag); };

  if (isNobleBranch(dm, db)) addGood(12, '천을귀인', '일진의 지지 ' + branch.ko + '(' + branch.han + ')' + josaSfx(branch.ko, '이', '가') + ' 일간 ' + STEM_KO[dm] + '의 천을귀인 자리입니다. 귀인의 도움이나 좋은 인연이 따르기 쉬운 날입니다.', '천을귀인');

  for (const p of a.pillarsBasic) {
    if (!p) continue;
    for (const rel of branchRelations(db, p.branchIdx)) {
      const w = SLOT_WEIGHT[p.slot][rel.type];
      if (!w) continue;
      const pb = p.ko.slice(1);
      const daySubj = branch.ko + '(' + branch.han + ')' + josaSfx(branch.ko, '이', '가');
      const where = '내 ' + p.slot + ' ' + josa(pb, '과', '와');
      if (rel.type === '충') addCaution(w, '일진 충', '오늘의 지지 ' + daySubj + ' ' + where + ' 충(沖)합니다.', '충:' + p.slot);
      else if (rel.type === '육합') addGood(w, '육합', '오늘의 지지 ' + daySubj + ' ' + where + ' 육합(六合)을 이룹니다.', '육합:' + p.slot);
      else if (rel.type === '삼합') addGood(w, rel.label, '오늘의 지지 ' + daySubj + ' ' + where + ' ' + rel.label + '을 이룹니다.', '삼합:' + p.slot);
      else if (rel.type === '형') addCaution(w, '형', '오늘의 지지 ' + daySubj + ' ' + where + ' 형(刑)' + (rel.label === '자형' ? '(자형)' : '') + '을 이룹니다.', '형:' + p.slot);
      else if (rel.type === '파') addCaution(w, '파', '오늘의 지지 ' + daySubj + ' ' + where + ' 파(破)를 이룹니다.', '파:' + p.slot);
      else if (rel.type === '해') addCaution(w, '해', '오늘의 지지 ' + daySubj + ' ' + where + ' 해(害)를 이룹니다.', '해:' + p.slot);
      else if (rel.type === '원진') addCaution(w, '원진', '오늘의 지지 ' + daySubj + ' ' + where + ' 원진(怨嗔)을 이룹니다.', '원진:' + p.slot);
    }
  }

  const stemRel = stemPairRelation(ds, dm);
  if (stemRel === '천간합') addGood(8, '천간합', '오늘의 천간 ' + stem.ko + '(' + stem.han + ')' + josaSfx(stem.ko, '이', '가') + ' 내 일간 ' + josa(STEM_KO[dm], '과', '와') + ' 천간합(天干合)을 이룹니다.', '천간합');
  if (stemRel === '천간충') addCaution(6, '천간충', '오늘의 천간 ' + stem.ko + '(' + stem.han + ')' + josaSfx(stem.ko, '이', '가') + ' 내 일간 ' + josa(STEM_KO[dm], '과', '와') + ' 천간충(天干沖)을 이룹니다.', '천간충');

  if (dayElIdx === yongIdx) addGood(8, '보완 오행', '오늘의 천간 ' + stem.ko + '(' + stem.element + ')' + josaSfx(stem.ko, '이', '가') + ' 내게 보완이 되는 ' + ELEMENTS[yongIdx] + ' 기운입니다.', 'yong');
  else if (dayElIdx === heeIdx) addGood(5, '보완 오행', '오늘의 천간 ' + stem.ko + '(' + stem.element + ')' + josaSfx(stem.ko, '이', '가') + ' 나를 돕는 ' + ELEMENTS[heeIdx] + ' 기운입니다.', 'hee');
  if (branchElIdx === yongIdx) addGood(6, '보완 오행', '오늘의 지지 ' + branch.ko + '(' + branch.element + ')' + josaSfx(branch.ko, '이', '가') + ' 보완이 되는 ' + ELEMENTS[yongIdx] + ' 기운입니다.', 'yong');
  else if (branchElIdx === heeIdx) addGood(4, '보완 오행', '오늘의 지지 ' + branch.ko + '(' + branch.element + ')' + josaSfx(branch.ko, '이', '가') + ' 나를 돕는 ' + ELEMENTS[heeIdx] + ' 기운입니다.', 'hee');
  if (a.excessive.includes(stem.element)) addCaution(3, '과한 오행', '오늘의 천간 ' + stem.ko + '(' + stem.element + ')' + josaSfx(stem.ko, '이', '가') + ' 내 사주에서 이미 과한 ' + stem.element + ' 기운을 더합니다.', 'excess');
  if (a.excessive.includes(branch.element)) addCaution(3, '과한 오행', '오늘의 지지 ' + branch.ko + '(' + branch.element + ')' + josaSfx(branch.ko, '이', '가') + ' 이미 과한 ' + branch.element + ' 기운을 더합니다.', 'excess');

  const sw = STEM_GOD_WEIGHT[stemGod];
  if (sw > 0) addGood(sw, '십신 ' + stemGod, '오늘의 천간이 일간 기준 ‘' + stemGod + '’의 기운입니다.', 'god:' + stemGod);
  else if (sw < 0) addCaution(-sw, '십신 ' + stemGod, '오늘의 천간이 일간 기준 ‘' + stemGod + '’의 기운입니다.', 'god:' + stemGod);
  else tags.push('god:' + stemGod);
  const bw = BRANCH_GOD_WEIGHT[branchGod];
  if (bw > 0) addGood(bw, '십신(지지) ' + branchGod, '오늘 일진의 지지가 일간 기준 ‘' + branchGod + '’의 기운입니다.', 'godB:' + branchGod);
  else if (bw < 0) addCaution(-bw, '십신(지지) ' + branchGod, '오늘 일진의 지지가 일간 기준 ‘' + branchGod + '’의 기운입니다.', 'godB:' + branchGod);
  else tags.push('godB:' + branchGod);

  const stw = STAGE_WEIGHT[stage];
  if (stw > 0) addGood(stw, '12운성 ' + stage, '오늘 일진이 내 일간의 12운성 ‘' + stage + '’ 자리입니다.', 'stage:' + stage);
  else if (stw < 0) addCaution(-stw, '12운성 ' + stage, '오늘 일진이 내 일간의 12운성 ‘' + stage + '’ 자리입니다.', 'stage:' + stage);
  else tags.push('stage:' + stage);

  score = Math.max(0, Math.min(100, score));
  let tier, group;
  if (score >= 78) { tier = '대길'; group = 'good'; }
  else if (score >= 66) { tier = '길'; group = 'good'; }
  else if (score >= 45) { tier = '평'; group = 'neutral'; }
  else if (score >= 30) { tier = '신중'; group = 'caution'; }
  else { tier = '주의'; group = 'caution'; }

  const p = { contract: 0, people: 0, money: 0, rest: 0 };
  const addPurpose = values => { for (const k in values) p[k] += values[k]; };
  for (const tag of tags) {
    const cut = tag.indexOf(':');
    const key = cut < 0 ? tag : tag.slice(0, cut);
    const val = cut < 0 ? '' : tag.slice(cut + 1);
    if (key === '천을귀인') addPurpose({ contract: 4, people: 4, money: 3, rest: 2 });
    else if (key === '육합') addPurpose({ contract: 2, people: 6, money: 1, rest: 1 });
    else if (key === '삼합') addPurpose({ contract: 3, people: 5, money: 2, rest: 0 });
    else if (key === '천간합') addPurpose({ contract: 3, people: 4, money: 2, rest: 0 });
    else if (key === '충') addPurpose({ contract: -8, people: -7, money: -6, rest: -12 });
    else if (key === '형') addPurpose({ contract: -4, people: -3, money: -2, rest: -2 });
    else if (key === '파') addPurpose({ contract: -3, people: -2, money: -3, rest: -2 });
    else if (key === '해') addPurpose({ contract: -2, people: -5, money: -2, rest: -1 });
    else if (key === '원진') addPurpose({ contract: -2, people: -5, money: -1, rest: -1 });
    else if (key === '천간충') addPurpose({ contract: -4, people: -3, money: -3, rest: -2 });
    else if (key === 'yong' || key === 'hee') addPurpose({ contract: 2, people: 2, money: 2, rest: 2 });
    else if (key === 'excess') addPurpose({ contract: -1, people: -1, money: -1, rest: -1 });
    else if (key === 'god' || key === 'godB') { const m = GOD_PURPOSE[val]; if (m) addPurpose(m); }
    else if (key === 'stage') { const m = STAGE_PURPOSE[val]; if (m) addPurpose(m); }
  }
  const clamp = n => Math.max(0, Math.min(100, Math.round(n)));
  const purposes = {
    contract: clamp(score + p.contract),
    people: clamp(score + p.people),
    money: clamp(score + p.money),
    rest: clamp(score + p.rest + (group === 'neutral' ? 8 : 0))
  };

  return {
    date: dateStr, stemIdx: ds, branchIdx: db, ko: dp.ko, han: dp.han,
    stemKo: stem.ko, branchKo: branch.ko, stemEl: stem.element, branchEl: branch.element,
    stemGod, branchGod, stage, score, tier, group, good, caution, purposes, tags
  };
}
