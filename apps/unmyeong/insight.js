// 명리 심화 풀이 · 주역 괘 서사 · 좋은 날 안내 문장을 만드는 모듈.
// 계산(saju.js)과 화면(app.js) 사이에서 한국어 해석 문장을 담당합니다.
// 전통 명리학·주역의 상징을 일상에 적용해 보는 참고·성찰용 해석입니다.
import {
  ELEMENTS, tenGodOf, lifeStageOf, branchRelations, mainQiStem, isNobleBranch, yearPillarOf
} from './saju.js';

const hasBatchim = word => { const c = word.charCodeAt(word.length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
const josaSfx = (word, withB, withoutB) => hasBatchim(word) ? withB : withoutB;
const josa = (word, withB, withoutB) => word + josaSfx(word, withB, withoutB);
const STEM_KO = [...'갑을병정무기경신임계'];
const STEM_HAN = [...'甲乙丙丁戊己庚辛壬癸'];
const BRANCH_KO = [...'자축인묘진사오미신유술해'];
const BRANCH_HAN = [...'子丑寅卯辰巳午未申酉戌亥'];

export const TRIGRAM_KEY = { 하늘: '강건', 못: '기쁨', 불: '밝음', 우레: '움직임', 바람: '스며듦', 물: '험함', 산: '멈춤', 땅: '수용' };
const TRIGRAM_MEANING = {
  하늘: '강건하게 스스로를 북돋는 기운',
  못: '기쁨으로 서로 마음을 여는 기운',
  불: '밝게 비추고 드러내는 기운',
  우레: '놀라 깨우고 움직이는 기운',
  바람: '부드럽게 스며들어 퍼지는 기운',
  물: '험함 속에서도 굽이쳐 흐르는 기운',
  산: '제자리를 지키며 멈추는 기운',
  땅: '두루 품어 받아들이는 기운'
};
const ELEMENT_LENS = {
  목: '키워 나가려는 성장의 시선',
  화: '드러내고 나누려는 표현의 시선',
  토: '받아들이고 돌보려는 감싸기의 시선',
  금: '가려내고 다듬으려는 분별의 시선',
  수: '흐름을 읽으려는 관찰의 시선'
};

export const TIERS = {
  대길: { group: 'good', label: '아주 좋은 날' },
  길: { group: 'good', label: '좋은 날' },
  평: { group: 'neutral', label: '무난한 날' },
  신중: { group: 'caution', label: '조심할 날' },
  주의: { group: 'caution', label: '많이 조심할 날' }
};
export const PURPOSE_LABELS = { all: '전체', contract: '계약·사업', people: '만남·관계', money: '금전', rest: '이동·휴식' };

// 오행별 일상 보완 팁 (의학적 주장 없이 생활 습관·색·방향만 안내)
export const ELEMENT_TIPS = {
  목: { color: '청록·초록', direction: '동쪽', habit: '아침 산책이나 스트레칭 하기, 화분이나 새 배움 키우기', work: '기획·교육·콘텐츠처럼 키우는 일', rest: '눈과 목을 쉬게 하고 바깥 바람을 쐬기' },
  화: { color: '붉은색·주황', direction: '남쪽', habit: '햇빛 쬐기, 좋아하는 사람과 웃으며 이야기 나누기', work: '홍보·표현·콘텐츠처럼 드러내는 일', rest: '저녁에는 화면을 끄고 마음을 진정시키기' },
  토: { color: '노랑·황토', direction: '집안 중심', habit: '규칙적인 식사와 제때 쉬기, 주변 정리정돈하기', work: '유통·돌봄·부동산처럼 받쳐 주는 일', rest: '따뜻한 차 한 잔과 함께 몸을 편히 두기' },
  금: { color: '흰색·회색', direction: '서쪽', habit: '미뤄 둔 일 마무리하기, 호흡하며 정리 정돈하기', work: '회계·법무·기술처럼 가려내고 마무리하는 일', rest: '큰 소리와 자극을 줄이고 조용히 숨 고르기' },
  수: { color: '검정·파랑', direction: '북쪽', habit: '물 충분히 마시기, 충분한 수면과 조용한 사색하기', work: '정보·무역·상담처럼 흐름을 읽는 일', rest: '일찍 잠자리에 들고 화면을 멀리하기' }
};

// 일간 10종 상세 풀이 (3~4문장: 강점 · 그림자 · 결정 방식)
export const DAY_MASTER_DETAIL = [
  { title: '갑목(甲木) · 곧게 자라는 큰 나무', text: '곧게 뻗어 오르는 큰 나무의 기운입니다. 방향을 정하면 물러서지 않고 앞장서서 판을 여는 추진력이 있습니다. 책임감과 명예 의식이 강해 맡은 일을 끝까지 지키려 하지만, 가끔은 융통성을 잃고 고집으로 비칠 수 있습니다. 결정을 내릴 때는 장기적인 성장 가능성과 원칙을 먼저 따지고, 시작한 일의 첫 단추를 중요하게 여깁니다.' },
  { title: '을목(乙木) · 유연하게 뻗는 덩굴', text: '바람에 따라 유연하게 휘어지며 자라는 덩굴과 화초의 기운입니다. 상황을 읽는 섬세함과 끈기 있는 적응력이 뛰어나고, 사람들 사이에서 부드럽게 다리를 놓는 데 능합니다. 겉은 순해 보여도 속으로는 자기 기준이 단단하며, 의존적으로 보이지 않으려 애쓰느라 지칠 때가 있습니다. 결정 앞에서는 관계의 흐름과 분위기를 먼저 살피고, 안전하다고 느낄 때 조용히 밀고 나갑니다.' },
  { title: '병화(丙火) · 들판을 비추는 해', text: '해가 만물을 비추듯 밝고 활기찬 기운입니다. 감정과 생각을 숨기지 않고 솔직하게 표현하며, 사람들을 한자리에 불러 모으는 따뜻한 영향력이 있습니다. 다만 기세가 오르면 앞뒤를 살피지 않고 지르기 쉬워, 한 박자 쉬며 주변의 속도를 확인하는 습관이 필요합니다. 결정은 ‘하고 싶은 일인가’에서 출발하되, 믿을 만한 사람의 조언으로 마무리를 다지면 좋습니다.' },
  { title: '정화(丁火) · 가까이를 밝히는 등불', text: '촛불과 등불처럼 가까이를 밝히는 섬세한 기운입니다. 눈치가 빠르고 상대의 마음을 살피는 능력이 좋아, 가까운 사람을 정성껏 챙깁니다. 생각과 감정이 안으로 깊어져 혼자 끙끙 앓기 쉬우니, 느낀 바를 말이나 기록으로 꺼내 놓는 것이 중요합니다. 결정할 때는 직감과 분위기를 믿으면서도, 밤새 혼자 결론 내리기보다 낮에 한 번 더 확인하는 편이 안전합니다.' },
  { title: '무토(戊土) · 자리를 지키는 산', text: '자리를 지키는 산과 대지의 기운입니다. 묵직한 안정감과 포용력이 있어 주변이 기대어 서는 존재이며, 큰 틀을 잡아 묵묵히 밀고 나갑니다. 변화가 급할 때도 익숙한 방식에 붙들리기 쉬우니, 작은 변화를 먼저 실험해 보는 유연함을 곁들이면 좋습니다. 결정은 오래 고민한 뒤 신중하게 내리며, 막상 정하면 좀처럼 흔들리지 않습니다.' },
  { title: '기토(己土) · 씨앗을 품는 밭흙', text: '씨앗을 품는 밭흙의 기운입니다. 세심하게 챙기고 조용히 받쳐 주는 현실감각이 뛰어나며, 사람과 일을 골고루 돌보는 데 능합니다. 남의 부탁을 거절하지 못해 짐을 혼자 지다가 속으로 지칠 수 있으니, 내 몫과 남의 몫을 나눠 두는 연습이 필요합니다. 결정할 때는 구체적인 조건과 현실성을 꼼꼼히 따지고, 확신이 설 때까지 조용히 준비합니다.' },
  { title: '경금(庚金) · 단단한 쇠와 도끼', text: '단단한 쇠와 도끼의 기운입니다. 결단이 빠르고 옳고 그름을 분명히 가려 일을 정리하며, 위기 앞에서 오히려 중심을 잡는 강단이 있습니다. 직설적인 말투 때문에 상대가 딱딱하게 느낄 수 있어, 같은 내용도 부드럽게 다듬어 말하는 연습이 필요합니다. 결정은 사실과 기준에 따라 빠르게 내리며, 불필요한 것을 덜어 내는 데 주저하지 않습니다.' },
  { title: '신금(辛金) · 정성껏 다듬은 보석', text: '정성껏 다듬은 보석과 바늘의 기운입니다. 결을 읽는 섬세한 감각과 정확성, 완성도를 높이려는 자존심이 있습니다. 작은 흠도 크게 느껴져 스스로를 몰아붙이거나 주변에 예민하게 굴 수 있으니, ‘충분히 좋다’는 선을 정해 두는 것이 도움이 됩니다. 결정할 때는 세부의 완성도와 품격을 따지며, 중요한 것은 꼼꼼히 준비한 뒤에 움직입니다.' },
  { title: '임수(壬水) · 넓게 흐르는 강', text: '넓게 흐르는 강과 바다의 기운입니다. 포용력과 스케일이 크고, 흐름을 읽어 기회를 낚는 지혜가 있습니다. 생각이 많아 시작이 늦거나 계획만 세우다 지칠 수 있으니, 작은 실행으로 흐름을 열어 두는 편이 좋습니다. 결정은 정보를 넓게 모은 뒤 흐름이 무르익었다고 느낄 때 내리며, 틀에 얽매이지 않고 유연하게 대응합니다.' },
  { title: '계수(癸水) · 대지를 적시는 이슬', text: '대지를 적시는 이슬과 빗물의 기운입니다. 조용히 스며들어 사람을 돕고, 작은 변화와 분위기를 민감하게 읽는 관찰력이 있습니다. 생각과 걱정이 많아지기 쉬우니 마음에 담아 두기보다 글로 정리해 내려놓는 것이 좋습니다. 결정할 때는 촉과 경험을 조용히 비교하며, 안전한 길을 확인한 뒤 조금씩 나아갑니다.' }
];

// 십신 10종의 성격·일·관계 결
const GOD_GUIDE = {
  비견: {
    trait: '자기 주관이 뚜렷하고 스스로 서려는 마음이 강합니다. 내 일은 내가 결정해야 직성이 풀리지만, 남의 몫까지 끌어안으면 지칠 수 있습니다.',
    work: '동료·파트너와 힘을 합치되 역할을 분명히 나누는 방식이 맞습니다.',
    people: '의리로 사람을 사귀지만, 은근히 경쟁심이 올라오는 상대와는 적당한 거리가 좋습니다.'
  },
  겁재: {
    trait: '추진력과 승부욕이 살아 있어 판을 벌이는 데 주저함이 없습니다. 다만 지출과 경쟁에서 앞서려는 마음이 커지면 무리하게 됩니다.',
    work: '동업·보증처럼 돈이 섞이는 일은 조건을 문서로 남기는 편이 안전합니다.',
    people: '사람을 끌어들이는 힘은 좋으나, ‘내 편’에 대한 기대를 낮추면 관계가 편해집니다.'
  },
  식신: {
    trait: '꾸준히 만들고 표현하는 힘이 좋고, 먹고 즐기는 여유를 압니다. 결과물이 자연스럽게 나와 사람들에게 기쁨을 줍니다.',
    work: '손에 익은 기술과 꾸준한 결과물이 곧 재물이 됩니다.',
    people: '편안하고 다정해 사람들이 따르며, 말보다 실천으로 신뢰를 쌓습니다.'
  },
  상관: {
    trait: '재치와 말솜씨, 틀을 깨는 아이디어가 살아 있습니다. 다만 직설적인 표현이 윗사람과의 마찰로 번지기 쉽습니다.',
    work: '기획·발표·홍보처럼 재능을 드러내는 일에 강하나, 절차와 보고를 챙겨야 합니다.',
    people: '말이 앞서 오해를 사기 쉬우니, 한 번 더 다듬어 말하면 인기가 더해집니다.'
  },
  편재: {
    trait: '기회를 읽고 넓게 움직이는 감각이 있습니다. 다만 씀씀이가 커지고, 여기저기 손을 대다 산만해지기 쉽습니다.',
    work: '유통·영업처럼 흐르는 자원을 다루는 일에 강하나, 확장은 한 번에 하나씩이 좋습니다.',
    people: '사교적이고 인맥이 넓어 도움을 주고받기 좋습니다. 단, 돈 거래는 선을 그으세요.'
  },
  정재: {
    trait: '성실하고 알뜰하며, 계획한 대로 차근차근 쌓아 가는 힘이 있습니다. 안정을 중시하느라 기회를 놓칠 때가 있습니다.',
    work: '관리·회계·실무처럼 꾸준히 쌓는 일에서 성과가 나옵니다.',
    people: '믿음을 주는 태도로 오래가는 인연을 만듭니다. 다만 감정 표현이 적어 무뚝뚝해 보일 수 있습니다.'
  },
  편관: {
    trait: '압박과 경쟁 속에서 단련되는 기운이 있습니다. 위기 앞에서 강해지지만, 항상 긴장해 있어 쉬지 못합니다.',
    work: '도전적인 자리, 책임이 큰 일에서 발탁되기 쉬우나 혼자 짊어지지 마세요.',
    people: '분명하고 강단 있게 보이지만, 부드러운 한마디가 관계의 온도를 바꿉니다.'
  },
  정관: {
    trait: '예의와 질서, 책임을 중시해 맡은 자리를 단단히 지킵니다. 격식을 차리느라 속마음을 숨기기 쉽습니다.',
    work: '조직·공적인 일, 계약과 자격이 따르는 일에 강점이 있습니다.',
    people: '윗사람의 신뢰를 얻기 쉬우며, 후배에게는 모범이 됩니다.'
  },
  편인: {
    trait: '직관과 탐구심이 깊어 남들이 보지 않는 각도를 봅니다. 생각이 많아 시작이 늦거나 혼자만의 세계로 빠지기 쉽습니다.',
    work: '연구·기획·전문 기술처럼 깊이 파는 일에 어울립니다. 중간 점검과 기록을 함께 두세요.',
    people: '속을 잘 드러내지 않아 오해받기 쉬우니, 생각을 말로 조금씩 꺼내 놓으십시오.'
  },
  정인: {
    trait: '배움과 보호를 받는 기운이 있어 문서·자격·스승의 인연이 따릅니다. 반대로 기대려는 마음이 커지면 실행이 늦어집니다.',
    work: '공부·자격·문서로 실력을 쌓는 일에 강점이 있습니다.',
    people: '따뜻하고 포용적이어서 사람들이 의지합니다. 남을 받아 주느라 지치지 않게 하세요.'
  }
};

// 세운 천간 십신별 한 해 요약
const YEAR_GOD_SUMMARY = {
  비견: '스스로 서려는 기운이 강해지는 해 — 내 이름으로 시작하기 좋지만 고집과 경쟁을 경계하세요.',
  겁재: '경쟁과 지출이 늘기 쉬운 해 — 동업·보증·충동 지출을 조심하세요.',
  식신: '표현과 결과물이 나오는 해 — 꾸준히 만들어 내는 일에 힘이 실립니다.',
  상관: '재기와 말이 살아나는 해 — 틀을 깨는 아이디어가 나오지만 말실수와 마찰을 주의하세요.',
  편재: '기회와 재물이 넓게 움직이는 해 — 판이 커지는 만큼 씀씀이와 투기성을 조심하세요.',
  정재: '꾸준한 수입과 저축에 좋은 해 — 성실하게 쌓이는 재물운이 따릅니다.',
  편관: '도전과 압박이 큰 해 — 단련되지만 무리하면 지칩니다. 우선순위를 분명히 하세요.',
  정관: '공적인 자리와 책임이 따르는 해 — 승진·계약·자격에 좋은 흐름입니다.',
  편인: '탐구와 직관이 깊어지는 해 — 공부·연구에 좋으나 생각 과잉과 고립을 조심하세요.',
  정인: '배움·문서·귀인을 얻기 좋은 해 — 자격·계약·상담이 잘 풀립니다.'
};

const LINE_NAMES = ['초효', '2효', '3효', '4효', '5효', '상효'];
const LINE_POS = [
  '초효는 일의 첫걸음이자 기초의 자리입니다. 맨 아래에서 시작하는 단계이니 서두르지 말고 첫 단추를 바르게 끼워야 합니다.',
  '2효는 안쪽의 중심 자리로, 가까운 사람과의 실무·내부 일에 관한 자리입니다. 중간에서 균형을 잡는 태도가 중요합니다.',
  '3효는 아랫괘의 끝, 다음 단계로 넘어가는 전환의 자리입니다. 서두르면 위태로우니 한 번 멈춰 주변을 살피세요.',
  '4효는 위쪽으로 나서는 첫 자리입니다. 밖으로 드러나며 윗사람과 맞닥뜨리는 자리여서 신중함과 예의가 필요합니다.',
  '5효는 윗괘의 중심이자 가장 존중받는 자리입니다. 사람들의 기대가 모이는 곳이니 겸손하게 중심을 잡으면 길합니다.',
  '상효는 꼭대기, 일의 마무리 자리입니다. 더 넘지 말고 마무리를 점검하되, 지나침을 경계하세요.'
];

function godCategory(god) {
  if (god === '비견' || god === '겁재') return 'peer';
  if (god === '식신' || god === '상관') return 'output';
  if (god === '편재' || god === '정재') return 'wealth';
  if (god === '편관' || god === '정관') return 'office';
  return 'resource';
}

/** 5대 영역(성격·일과 재물·인간관계·컨디션·세운) 풀이 문장을 만듭니다. */
export function buildSajuSections(a) {
  const dm = a.dayMaster;
  const counts = a.elementCounts;
  const level = a.strength.level;
  const sorted = Object.entries(a.tenGodCounts).sort((x, y) => y[1] - x[1]);
  const dominant = sorted[0] ? sorted[0][0] : '정관';
  const second = sorted[1] ? sorted[1][0] : null;
  const catCount = { peer: 0, output: 0, wealth: 0, office: 0, resource: 0 };
  for (const [g, c] of Object.entries(a.tenGodCounts)) catCount[godCategory(g)] += c;

  // ① 성격·기질
  const strengthLine = level === '신강'
    ? '타고난 기운이 단단해 스스로 결정하고 밀고 나가는 힘이 충분한 편입니다.'
    : level === '신약'
      ? '타고난 기운이 부드러운 편이라 주변의 도움과 환경을 잘 받아들일 때 힘이 배가됩니다.'
      : '타고난 기운이 비교적 고르게 균형을 이루고 있어 상황에 따라 유연하게 태도를 바꿀 수 있습니다.';
  let personality = `일간 ${dm.han}(${dm.ko}) ${dm.element} 기운이 ‘${level}’(간이 ${a.strength.ratio}%)으로 나타납니다. ${strengthLine} `;
  personality += `십신 가운데 ‘${dominant}’의 기운이 ${sorted[0][1]}자리로 가장 두드러지고${second ? `, ‘${second}’ ${sorted[1][1]}자리가 뒤를 잇습니다. ` : ' 있습니다. '}${GOD_GUIDE[dominant].trait} `;
  if (a.excessive.length) {
    personality += `${a.excessive.join('·')} 기운이 ${Math.max(...a.excessive.map(e => counts[e]))}개로 치우쳐 있어, 생각과 감정이 한쪽으로 쏠릴 때 한 박자 쉬어 가는 습관이 중요합니다. `;
  }
  if (a.noble.length) personality += `천을귀인이 ${a.noble.map(n => n.slot + ' ' + n.ko).join(', ')}에 자리해, 어려울 때 도와주는 인연이 따르기 쉬운 사주입니다.`;
  else personality += '귀인은 기다리기보다 내가 먼저 베풀고 도움을 청할 때 인연이 열리는 사주입니다.';

  // ② 일·사업·재물
  const w = catCount.wealth, o = catCount.office, out = catCount.output;
  let work = `일·재물의 그릇은 재성(${w}자리) · 관성(${o}자리) · 식상(${out}자리)의 분포로 봅니다. `;
  if (w >= 2) work += '재성이 보여 현실 감각과 관리 능력이 좋고, 돈과 자원을 구체적으로 굴리는 데 강점이 있습니다. ';
  else if (w === 0) work += '재성이 드러나 있지 않아 재물은 저절로 굴러오기보다, 내가 만든 전문성과 결과물을 통해 들어오는 구조가 맞습니다. ';
  else work += '재성이 1자리 있어 재물에 대한 감각은 있으나, 벌어들이는 힘을 키우려면 꾸준한 결과물이 뒷받침되어야 합니다. ';
  if (o >= 2) work += '관성이 받쳐 주어 맡은 자리와 책임을 중요하게 여기고, 조직·공적인 일에서 신뢰를 얻는 편입니다. ';
  else if (o === 0) work += '관성이 거의 없어 정해진 틀에 얽매이기보다 자기 방식대로 판을 짜는 쪽이 편합니다. ';
  if (out >= 2) work += '식상이 살아 있어 아이디어를 결과물로 만들고 표현하는 힘이 좋습니다. ';
  else if (out === 0) work += '식상이 적어 생각을 밖으로 표현하기보다 안으로 삭이는 편이니, 결과물을 자주 꺼내 놓으세요. ';
  if (level === '신강') work += '신강한 기운을 살리려면 내가 직접 밀기보다 만들고(식상) 정리하고(재성) 책임지는(관성) 구조에 힘을 실을 때 성과가 커집니다. ';
  else if (level === '신약') work += '신약한 편이라 혼자 무리하기보다 팀·동료·문서(인성)에 기대어 꾸준히 쌓는 방식이 맞습니다. ';
  work += `보완이 되는 ${a.yongsin.element} 기운과 이어지는 분야로는 ${ELEMENT_TIPS[a.yongsin.element].work}이 어울립니다. 그런 일을 가까이 두면 판단과 성과가 한결 수월해집니다.`;
  work += ` ${GOD_GUIDE[dominant].work}`;

  // ③ 인간관계·인연
  const peer = catCount.peer;
  const hapRels = a.relations.filter(r => ['육합', '삼합', '천간합'].includes(r.type));
  const clashRels = a.relations.filter(r => ['충', '형', '파', '해', '원진', '천간충'].includes(r.type));
  let people = '';
  if (peer >= 2) people += `비겁이 ${peer}자리로 사람들 사이에서 주도적이고 의리가 있는 편입니다. 다만 ‘내 사람’에 대한 기대가 커서 서운함이 쌓이면 마음 상하기 쉬우니, 기대를 말로 표현하세요. `;
  else if (peer === 0) people += '비겁이 드러나 있지 않아 혼자 일하는 데 익숙한 반면, 같은 편을 만들거나 도움을 청하는 데는 서툴 수 있습니다. 중요한 일은 먼저 손을 내미세요. ';
  else people += '비겁이 1자리 있어 적당한 자립심과 협동심을 함께 갖추고 있습니다. ';
  if (o >= 1) people += '관성이 있어 공적인 관계와 예의를 챙기고 윗사람의 신뢰를 잘 쌓습니다. ';
  if (hapRels.length) people += `사주 안에 ${[...new Set(hapRels.map(r => r.label))].join('·')} 관계가 있어 사람과의 인연이 잘 이어지는 편입니다. `;
  if (clashRels.length) people += `반면 ${[...new Set(clashRels.map(r => r.label))].join('·')} 관계가 있어 가까운 사이일수록 부딪힘이 생기기 쉬우니, 말을 한 박자 늦추는 것이 좋습니다. `;
  if (a.noble.length) people += '천을귀인이 함께해 중요한 순간에 도와주는 귀인이 나타나기 쉬운 사주입니다.';
  else people += '인연은 넓게 벌리기보다 한두 사람과 깊게 오래 가는 쪽이 잘 맞습니다.';
  people += ` ${GOD_GUIDE[dominant].people}`;

  // ④ 컨디션·휴식
  const minCount = Math.min(...ELEMENTS.map(e => counts[e]));
  const weak = a.insufficient.length ? a.insufficient : ELEMENTS.filter(e => counts[e] === minCount);
  const weakTip = ELEMENT_TIPS[weak[0]];
  const exEl = a.excessive.length ? a.excessive[0] : null;
  let health = `오행을 보면 ${ELEMENTS.map(e => e + ' ' + counts[e]).join(', ')}로 나타납니다. `;
  health += `가장 적은 ${weak.join('·')} 기운을 보완해 보세요. ${weak[0]} 기운에는 ${weakTip.color} 계열 색, ${weakTip.direction} 방향이 어울리고, 일상에서는 ${weakTip.habit}가 좋습니다. `;
  if (exEl) health += `가장 많은 ${exEl} 기운(${counts[exEl]}개)이 과해지면 쉽게 지치니, ${ELEMENT_TIPS[exEl].rest}로 균형을 맞춰 보세요. `;
  health += '컨디션은 무리한 확장보다 규칙적인 휴식에서 올라옵니다. 구체적인 몸 상태의 진단·치료는 의료진의 몫이며, 이 풀이는 생활의 균형을 돌아보는 참고로만 봐 주세요.';

  // ⑤ 세운
  const years = [2026, 2027].map(y => yearFortune(a, y));

  return { personality, work, people, health, years };
}

export function yongsinReason(a) {
  const yong = a.yongsin.element, hee = a.yongsin.heesin, level = a.strength.level;
  const tip = ELEMENT_TIPS[yong];
  if (level === '신강') return `일간의 기운이 강한 편(신강)이라 이를 덜어 내거나 다스리는 ${yong} 기운이 균형에 도움이 됩니다. ${tip.habit}처럼 ${yong} 기운을 의식적으로 쓰고, ${hee} 기운을 함께 곁들이면 좋습니다.`;
  if (level === '신약') return `일간의 기운이 부족한 편(신약)이라 나를 채워 주고 받쳐 주는 ${yong} 기운이 버팀목이 됩니다. ${tip.habit}처럼 ${yong} 기운을 보태고, ${hee} 기운을 함께 두면 좋습니다.`;
  return `오행이 비교적 균형을 이루고 있어 가장 적은 ${yong} 기운을 의식적으로 보태면 좋습니다. ${tip.habit}을 일상에 두고 ${hee} 기운을 함께 살펴보세요.`;
}

/** 한 해(세운) 풀이: 해의 천간·지지 십신, 12운성, 내 사주와의 합·충, 천을귀인, 보완 오행. */
export function yearFortune(a, year) {
  const yp = yearPillarOf(year);
  const stemGod = tenGodOf(a.dayStemIdx, yp.stemIdx);
  const branchGod = tenGodOf(a.dayStemIdx, mainQiStem(yp.branchIdx));
  const stage = lifeStageOf(a.dayStemIdx, yp.branchIdx);
  const title = `${year} ${yp.ko}년(${yp.han})`;
  const bKo = BRANCH_KO[yp.branchIdx];
  const bHan = BRANCH_HAN[yp.branchIdx];

  const relNotes = [];
  let dayClash = false, dayHap = false;
  for (const p of a.pillarsBasic) {
    if (!p) continue;
    for (const rel of branchRelations(yp.branchIdx, p.branchIdx)) {
      const slot = p.slot, bk = p.ko.slice(1);
      if (rel.type === '충') { if (slot === '일지') dayClash = true; relNotes.push(`${slot} ${bk}${josaSfx(bk, '과', '와')} 충(沖)`); }
      else if (rel.type === '육합') { if (slot === '일지') dayHap = true; relNotes.push(`${slot} ${bk}${josaSfx(bk, '과', '와')} 육합`); }
      else if (rel.type === '삼합') { if (slot === '일지') dayHap = true; relNotes.push(`${slot} ${bk}${josaSfx(bk, '과', '와')} ${rel.label}`); }
      else if (rel.type === '형') relNotes.push(`${slot} ${bk}${josaSfx(bk, '과', '와')} 형(刑)`);
      else if (rel.type === '파') relNotes.push(`${slot} ${bk}${josaSfx(bk, '과', '와')} 파(破)`);
      else if (rel.type === '해') relNotes.push(`${slot} ${bk}${josaSfx(bk, '과', '와')} 해(害)`);
      else if (rel.type === '원진') relNotes.push(`${slot} ${bk}${josaSfx(bk, '과', '와')} 원진`);
    }
  }
  const noble = isNobleBranch(a.dayStemIdx, yp.branchIdx);
  const stemElIdx = Math.floor(yp.stemIdx / 2);
  const branchElIdx = Math.floor(mainQiStem(yp.branchIdx) / 2);
  const yongIdx = a.yongsin.index, heeIdx = a.yongsin.heesinIndex;
  const isYong = stemElIdx === yongIdx || branchElIdx === yongIdx;
  const isHee = stemElIdx === heeIdx || branchElIdx === heeIdx;
  const excessEl = a.excessive.includes(ELEMENTS[stemElIdx]) ? ELEMENTS[stemElIdx]
    : a.excessive.includes(ELEMENTS[branchElIdx]) ? ELEMENTS[branchElIdx] : null;

  let text = `${title}은 일간 ${STEM_HAN[a.dayStemIdx]}(${STEM_KO[a.dayStemIdx]}) 기준으로 천간 ‘${stemGod}’, 지지 ‘${branchGod}’의 해입니다. 12운성으로는 ‘${stage}’에 듭니다. ${YEAR_GOD_SUMMARY[stemGod]} `;
  if (relNotes.length) text += `해의 지지 ${bKo}(${bHan})${josaSfx(bKo, '이', '가')} 내 사주와 ${relNotes.join(', ')}의 관계를 맺습니다. `;
  if (dayClash) text += '특히 일지와 충하는 해라 생활의 중심이 흔들리기 쉬우니, 큰 변화는 계획과 여유를 두고 움직이세요. ';
  if (dayHap) text += '일지와 합을 이루는 해라 사람과의 인연·협력이 열리기 좋습니다. ';
  if (noble) text += '천을귀인이 함께해 도와주는 사람이 나타나기 쉬운 해입니다. ';
  if (isYong) text += `보완 오행인 ${ELEMENTS[yongIdx]} 기운이 함께해 숨통이 트이는 해입니다. `;
  else if (isHee) text += `희신에 해당하는 ${ELEMENTS[heeIdx]} 기운이 함께해 힘을 보태 줍니다. `;
  else if (excessEl) text += `이미 과한 ${excessEl} 기운이 더해지니, 무리한 확장보다 관리에 힘을 쓰세요. `;
  if (['장생', '관대', '건록', '제왕'].includes(stage)) text += `12운성 ‘${stage}’ 자리로 기운이 올라서는 해입니다.`;
  else if (['병', '사', '묘', '절'].includes(stage)) text += `12운성 ‘${stage}’ 자리라 기운을 아끼고 정비하는 데 마음을 두면 좋습니다.`;
  else text += `12운성 ‘${stage}’ 자리에 어울리게, 무리하지 않고 꾸준히 가는 것이 상책입니다.`;

  return { year, title, text: text.trim() };
}

/** 질문으로 뽑은 주역 괘를 본괘·지괘·변효·일간과 엮어 서사로 풀어냅니다. */
export function buildIChingReading(reading, a) {
  const { primary, changed, moving } = reading;
  const dm = a.dayMaster;
  const n = moving.length;
  const situation = `질문으로 뽑은 본괘는 제${primary.number}괘 ${primary.name}(${primary.hanja})입니다. ${primary.scene} ` +
    `윗괘는 ${primary.upper}(${TRIGRAM_KEY[primary.upper]}), 아랫괘는 ${primary.lower}(${TRIGRAM_KEY[primary.lower]})입니다. ${TRIGRAM_MEANING[primary.lower]}이 안에 있고 ${TRIGRAM_MEANING[primary.upper]}이 밖을 감쌉니다. ` +
    (n
      ? `변효는 ${moving.map(i => LINE_NAMES[i - 1]).join('·')}로 ${n}개가 변해 지괘 ${changed.name}(${changed.hanja})${josaSfx(changed.name, '으로', '로')} 흘러갑니다. ${changed.scene}`
      : '변효가 없어 여섯 효가 모두 그대로입니다. 지금은 바깥의 변화보다 본괘의 주제에 머물러 안을 다스릴 때입니다.');

  let caution = primary.caution;
  if (n === 0) caution += ' 변함이 없는 괘일수록 지금의 태도를 그대로 지키는 것이 답이 됩니다. 성급하게 판을 바꾸지 마세요.';
  else if (n === 1) caution += ` 변하는 효는 ${LINE_NAMES[moving[0] - 1]} 하나입니다. 이번 질문의 핵심은 그 자리에 있습니다.`;
  else if (n <= 3) caution += ` 변효가 ${n}개이니 각 자리의 이야기를 함께 읽되, 일의 순서를 지키세요.`;
  else caution += ` 변효가 ${n}개로 많아 상황이 크게 뒤바뀔 수 있습니다. 한 가지에 올인하기보다 변화를 받아들일 여지를 두세요.`;

  let next = primary.advice;
  if (n) next += ` 마지막으로 지괘 ${changed.name}의 가르침을 더하세요 — ${changed.advice}`;

  const lens = `당신의 일간 ${dm.ko}(${dm.element})은 ${ELEMENT_LENS[dm.element]}을 나타냅니다. 이 괘를 그 시선으로 읽으면, ‘${primary.keyword}’의 장면을 서두르지 않고 살펴보는 것이 이번 질문의 첫 걸음입니다.`;
  const lines = moving.map(i => ({ no: i, name: LINE_NAMES[i - 1], text: LINE_POS[i - 1] }));
  return { situation, caution, next, lens, lines };
}

/** 일진 상세 카드의 추천 활동·미룰 일 목록 */
export function dayGuidance(f) {
  const has = k => f.tags.some(t => t === k || t.startsWith(k + ':'));
  const acts = [], avoid = [];
  const add = (arr, s) => { if (!arr.includes(s)) arr.push(s); };
  if (f.group === 'good') {
    add(acts, '중요한 결정·계약');
    add(acts, '새로운 시작·첫걸음');
    if (has('천을귀인')) add(acts, '귀인에게 도움·부탁 청하기');
    if (has('육합') || has('삼합') || has('천간합')) add(acts, '약속·모임·관계 회복');
    if (has('god:정재') || has('godB:정재') || has('god:편재') || has('godB:편재')) add(acts, '금전 정리·정산');
    if (has('god:정관') || has('godB:정관')) add(acts, '공식 일정·보고·면접');
    if (has('god:식신') || has('godB:식신') || has('god:상관') || has('godB:상관')) add(acts, '발표·창작·표현');
    if (f.purposes.rest >= 70) add(acts, '충분한 휴식과 재충전');
    if (has('충') || has('형') || has('파') || has('해') || has('원진')) add(avoid, '서류·약속 시간을 한 번 더 확인하기');
  } else if (f.group === 'neutral') {
    add(acts, '일상 루틴과 맡은 일 처리');
    add(acts, '정리·점검·계획 세우기');
    if (has('천을귀인')) add(acts, '귀인에게 상담·도움 청하기');
    if (has('육합') || has('삼합')) add(acts, '가벼운 약속·만남');
    add(avoid, '큰 결정·큰 지출은 다음 길한 날로 미루기');
    if (has('충') || has('형') || has('해') || has('원진')) add(avoid, '감정적인 대화·급한 서류 처리');
  } else {
    add(acts, '휴식과 재충전');
    add(acts, '집안 정리·서류 점검');
    add(avoid, '큰 결정·계약·큰 지출');
    add(avoid, '감정적인 대화·말다툼');
    if (has('충:일지')) add(avoid, '먼 이동·무리한 일정은 여유를 두기');
    if (has('형') || has('해') || has('원진')) add(avoid, '약속 시간·서류를 한 번 더 확인하기');
  }
  return { acts, avoid };
}
