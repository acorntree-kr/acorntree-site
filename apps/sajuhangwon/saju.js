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

const ELEMENTS = ['목', '화', '토', '금', '수'];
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
