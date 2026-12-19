'use strict';
/* =========================================================
 *  난수 · 유틸
 *  경기 결과에 영향을 주는 난수는 전부 시드 기반 rng()에서만 뽑는다.
 *  (나무 배치 같은 순수 연출만 Math.random 사용)
 * ========================================================= */
const $ = id => document.getElementById(id);
/* =========================================================
 *  픽셀아트 아이콘 (12×12, 기본 이모지 대체)
 *  글자 하나 = 픽셀 하나. '.'은 투명, 나머지는 PX_PAL 색.
 *  pxURL(name) → 캐시된 PNG data URL, pxImg(name) → <img>
 * ========================================================= */
const PX_PAL = {
  k: '#1b1b1b', w: '#ffffff', y: '#ffd43b', Y: '#f59f00', o: '#ff922b', r: '#e03131', R: '#a61e1e',
  b: '#4dabf7', B: '#1c7ed6', g: '#8a8f96', G: '#3b4048', l: '#ced4da', n: '#8d5a2f', e: '#69db7c', E: '#2b8a3e',
  P: '#f8dc5c', W: '#ffffff', v: '#7048e8', V: '#b197fc',
};
const PX = {
  slot: [
    '...kkkkkk...',
    '..kyyyyyyk..',
    '.kkkkkkkkkk.',
    '.krrrrrrrrkk',
    '.krkkkkkkrkk',
    '.krkwkwkwrk.',
    '.krkrkykbrk.',
    '.krkwkwkwrk.',
    '.krkkkkkkrk.',
    '.krrrrrrrrk.',
    '.kRRRRRRRRk.',
    '.kkkkkkkkkk.',
  ],
  boost: [
    '.....kkkkk..',
    '....kyyyyk..',
    '...kyyyyk...',
    '..kyyyyk....',
    '.kyyyyykkkk.',
    '.kyyyyyyyyk.',
    '.kkkkkyyyk..',
    '.....kyyk...',
    '....kyyk....',
    '...kyyk.....',
    '..kyyk......',
    '..kkk.......',
  ],
  rage: [
    '.....kk.....',
    '....kook....',
    '....koook...',
    '...koooook..',
    '..kooookook.',
    '..koooyoook.',
    '.kooyyyyoook',
    '.kooyyyyyook',
    '.koyywwyyyok',
    '.kooyywwyook',
    '..kooyyyook.',
    '...kkkkkkk..',
  ],
  banana: [
    '..........k.',
    '.........knk',
    '........kyk.',
    '.......kyyk.',
    '......kyyyk.',
    '.....kyyyyk.',
    '..kkkyyyyk..',
    '.kyyyyyyk...',
    'kyyyyyyk....',
    'kYyyyykk....',
    '.kYYkk......',
    '..kk........',
  ],
  magnet: [
    '............',
    '.kkkk..kkkk.',
    '.kllk..kllk.',
    '.kllk..kllk.',
    '.kkkk..kkkk.',
    '.krrk..krrk.',
    '.krrk..krrk.',
    '.krrkkkkrrk.',
    '.krrrrrrrrk.',
    '..krrrrrrk..',
    '...kkkkkk...',
    '............',
  ],
  teleport: [
    '....kkkk....',
    '..kkvvvvkk..',
    '.kvvVVVVvvk.',
    '.kvVkkkkVvk.',
    'kvVk.ww.kVvk',
    'kvVkw..wkVvk',
    'kvVkw..wkVvk',
    'kvVk.ww.kVvk',
    '.kvVkkkkVvk.',
    '.kvvVVVVvvk.',
    '..kkvvvvkk..',
    '....kkkk....',
  ],
  bomb: [
    '.........o.y',
    '........kyo.',
    '.......kn...',
    '...kkkkk....',
    '..kGGGGGk...',
    '.kGwGGGGGk..',
    '.kGwGGGGGk..',
    '.kGGGGGGGk..',
    '.kGGGGGGGk..',
    '.kGGGGGGGk..',
    '..kGGGGGk...',
    '...kkkkk....',
  ],
  water: [
    '...kkkkk....',
    '..kbbbbbk...',
    '.kbwwbbbbk..',
    '.kbwbbbbbk..',
    '.kbbbbbbbk..',
    '.kbbbbbbbk..',
    '.kbbbbbbBk..',
    '..kbbbbBk...',
    '...kbbBk....',
    '....kBk.....',
    '.....k......',
    '....k.......',
  ],
  boom: [
    'k....k....k.',
    '.k..kok..k..',
    '..kkoyokk...',
    '..koyyyok...',
    'kkoyywyyokk.',
    '.koywwwyok..',
    'kkoyywyyokk.',
    '..koyyyok...',
    '..kkoyokk...',
    '.k..kok..k..',
    'k....k....k.',
    '............',
  ],
  splash: [
    '..k.........',
    '.kbk........',
    '.kbk....k...',
    'kbbbk..kbk..',
    'kbwbk..kbk..',
    'kbbbk.kbbbk.',
    '.kkk..kbwbk.',
    '......kbbbk.',
    '......kbbbk.',
    '.......kkk..',
    '............',
    '............',
  ],
  dizzy: [
    '.....k......',
    '....kyk.....',
    '....kyk.....',
    'kkkkyyykkkk.',
    '.kyyyyyyyk..',
    '..kyyyyyk...',
    '..kyyyyyk...',
    '.kyyykyyyk..',
    '.kyk...kyk..',
    'kk.......kk.',
    '............',
    '............',
  ],
  flag: [
    'kkkkkkkkkk..',
    'kwwkkwwkkk..',
    'kwwkkwwkkk..',
    'kkkwwkkwwk..',
    'kkkwwkkwwk..',
    'kwwkkwwkkk..',
    'kwwkkwwkkk..',
    'kkkkkkkkkk..',
    'k...........',
    'k...........',
    'k...........',
    'kk..........',
  ],
  turtle: [
    '............',
    '............',
    '............',
    '...kkkkk....',
    '..kEeEeEk...',
    '.kEeEeEeEkkk',
    'kEEEEEEEEkek',
    'kkekkkkekkk.',
    '.kek...kek..',
    '.kk....kk...',
    '............',
    '............',
  ],
  medal: [
    '.kkk....kkk.',
    '.krrk..kbbk.',
    '..krrkkbbk..',
    '...krrbbk...',
    '...kkkkkk...',
    '..kMMMMMMk..',
    '.kMmmMMMMDk.',
    '.kMmMMMMMDk.',
    '.kMMMMMMMDk.',
    '.kMMMMMMDDk.',
    '..kMDDDDDk..',
    '...kkkkkk...',
  ],
  camera: [
    '............',
    '............',
    '...kkk......',
    '.kkkGkkkkkk.',
    'kGGGGGGGGyGk',
    'kGGGkkkkGGGk',
    'kGGkbbbbkGGk',
    'kGGkbwbbkGGk',
    'kGGkbbbbkGGk',
    'kGGGkkkkGGGk',
    '.kkkkkkkkkk.',
    '............',
  ],
  map: [
    '............',
    'kkkkkkkkkkkk',
    'kPPPYeePYbbk',
    'kPePYeePYPbk',
    'keeeYPePYPPk',
    'kPePYPPPYrPk',
    'kPPPYPrPYPPk',
    'kbPPYPPPYeek',
    'kbbPYPPPYeek',
    'kkkkkkkkkkkk',
    '............',
    '............',
  ],
  ff: [
    '............',
    '............',
    'W.....W.....',
    'WW....WW....',
    'WWW...WWW...',
    'WWWW..WWWW..',
    'WWWWW.WWWWW.',
    'WWWW..WWWW..',
    'WWW...WWW...',
    'WW....WW....',
    'W.....W.....',
    '............',
  ],
  full: [
    'kkkk....kkkk',
    'kkkk....kkkk',
    'kk........kk',
    'kk........kk',
    '............',
    '............',
    '............',
    '............',
    'kk........kk',
    'kk........kk',
    'kkkk....kkkk',
    'kkkk....kkkk',
  ],
  close: [
    '............',
    '.WW......WW.',
    '.WWW....WWW.',
    '..WWW..WWW..',
    '...WWWWWW...',
    '....WWWW....',
    '....WWWW....',
    '...WWWWWW...',
    '..WWW..WWW..',
    '.WWW....WWW.',
    '.WW......WW.',
    '............',
  ],
};
const PX_VARIANT = {   // 이름:변형 → 팔레트 덮어쓰기
  'medal:1': { M: '#f7cc1e', m: '#fff3b0', D: '#c99a06' },
  'medal:2': { M: '#c9ced5', m: '#f8f9fa', D: '#8a919c' },
  'medal:3': { M: '#e0a06c', m: '#f6d2b4', D: '#a8622f' },
  'full:w': { k: '#ffffff' },
};
const pxCache = {};
function pxCanvas(name, scale = 4) {
  const [base] = name.split(':'), rows = PX[base], pal = Object.assign({}, PX_PAL, PX_VARIANT[name] || {});
  const c = document.createElement('canvas'); c.width = 12 * scale; c.height = 12 * scale;
  const g = c.getContext('2d');
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.') return;
    g.fillStyle = pal[ch] || '#ff00ff'; g.fillRect(x * scale, y * scale, scale, scale);
  }));
  return c;
}
function pxURL(name) { return pxCache[name] || (pxCache[name] = pxCanvas(name).toDataURL('image/png')); }
function pxImg(name, cls) {
  const i = document.createElement('img'); i.className = 'pxi' + (cls ? ' ' + cls : ''); i.alt = ''; i.src = pxURL(name);
  return i;
}
const pxHTML = name => `<img class="pxi" alt="" src="${pxURL(name)}">`;
document.querySelectorAll('img[data-px]').forEach(i => { i.src = pxURL(i.dataset.px); });
// REVOLT RANDOM RACE 로고 (assets/revolt-logo.png, 투명 배경 720×287 · 어두운 바탕용) — WebGL 텍스처로 바로 쓸 수 있게 data URI
const LOGO = 'data:image/png;base64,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';
const LOGO_ASPECT = 720 / 287;
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hashSeed(str) { // FNV-1a
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
let rng = Math.random;
const rand = (a, b) => a + rng() * (b - a);
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* =========================================================
 *  상수 · 상태
 * ========================================================= */
const DT = 1 / 60;            // 고정 시뮬레이션 스텝 (프레임레이트와 무관하게 결과 동일)
const MAX_N = 200;
const SCREENS = ['home', 'setup', 'lobby', 'join', 'wait'];
// desc: 설정 화면 '아이템 소개'에 나오는 설명
const ITEM_TYPES = {
  boost:    { px: 'boost', bg: '#ffd43b', label: '부스트', desc: '2.5초간 속도 ×1.5' },
  rage:     { px: 'rage', bg: '#ff6b6b', label: '폭주', desc: '3초간 속도 ×1.6 · 부딪힌 차를 스핀시킴' },
  trap:     { px: 'banana', bg: '#fff3bf', label: '바나나', desc: '밟으면 1.3초 스핀' },
  magnet:   { px: 'magnet', bg: '#74c0fc', label: '자석', desc: '바로 앞 차에게 2.5초간 끌려감' },
  bomb:     { px: 'bomb', bg: '#ced4da', label: '폭탄', desc: '최대 90m 앞으로 던짐 · 반경 3m 안 2초 스핀' },
  water:    { px: 'water', bg: '#a5d8ff', label: '물풍선', desc: '최대 90m 앞으로 던짐 · 반경 7.2m 안 1.5초 스핀' },
  teleport: { px: 'teleport', bg: '#d0bfff', label: '텔레포트', desc: '달리는 차 중 아무나와 자리를 맞바꿈 · 1등도 꼴등이 될 수 있음' },
};
// 던지는 아이템: R=착탄 반경, T=비행 시간(초), stun=맞으면 넘어져 있는 시간(초)
const THROW = {
  bomb:  { R: 3.0, T: 1.6, stun: 2.0, fx: 0xff7b00, mark: 0xff3b30, icon: 'boom' },
  water: { R: 7.2, T: 1.5, stun: 1.5, fx: 0x74c0fc, mark: 0x1c7ed6, icon: 'splash' },
};
// 혼자 넘어짐: 목표 속도를 다시 뽑을 때(0.5~1.4초마다) 이 확률로 발이 꼬여 넘어짐 → 경기당 평균 1번 안팎
const TRIP_CHANCE = 0.02, STUN_TRIP = 1.0;
// 아이템 상자는 먹힌 뒤 이 시간(초)이 지나면 같은 자리에 다시 생김 (종류는 다시 뽑음) → 뒤쪽 주자도 아이템 기회
const ITEM_RESPAWN = 3;
const ITEM_KEYS = Object.keys(ITEM_TYPES);

let cfg = loadCfg();
let race = null;                      // 이번 경기 설정 스냅샷
let renderer, scene, camera, curve, trackLen = 1, trackW = 12;
let LUT_P = [], LUT_T = []; const LUT_N = 2000;
let runners = [], items = [], finishers = [], frameFin = [], crossedList = [], projectiles = [], fxList = [];
let state = 'idle', seed = 0, acc = 0, lastT = 0, speedMul = 1, camMode = 'follow';
let crossed = 0, finCount = 0, endT = 0, countT = 0, slowNow = false, resultShown = false, hudT = 0, animId = 0;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
const TF = mkFrame(), TF2 = mkFrame(), TF3 = mkFrame();

/* =========================================================
 *  설정 저장
 * ========================================================= */
function loadCfg() {
  const def = { names: '', mode: 'first', items: 14, map: 'trail', len: 'normal' };
  try { return Object.assign(def, JSON.parse(localStorage.getItem('rr-cfg') || '{}')); } catch (e) { return def; }
}
function saveCfg() { try { localStorage.setItem('rr-cfg', JSON.stringify(cfg)); } catch (e) {} }
$('names').value = cfg.names; $('mode').value = cfg.mode; $('items').value = cfg.items;
cfg.map = 'city';                                     // v2: 맵은 도시 하나
$('len').value = ['short', 'normal', 'long'].includes(cfg.len) ? cfg.len : 'normal';
// 거리 옵션 이름에 맵별 실제 길이 표시
const LEN_LABEL = {
  trail: { short: '단거리 · 약 210m', normal: '보통 · 약 390m', long: '장거리 · 약 670m' },
  track: { short: '단거리 · 200m (반 바퀴)', normal: '보통 · 400m (1바퀴)', long: '장거리 · 800m (2바퀴)' },
  city:  { short: '단거리 · 약 230m', normal: '보통 · 약 400m', long: '장거리 · 약 680m' },   // 모퉁이를 돌며 목표보다 조금 짧아짐
};
for (const id of ['len', 'lbLen']) for (const o of $(id).options) o.textContent = LEN_LABEL.city[o.value];

/* =========================================================
 *  트랙 (CatmullRom 곡선 + 길이 기준 룩업 테이블)
 * ========================================================= */
/* ---------- 맵 ----------
 * trail: 숲속 흙길 (시드로 굽이·언덕이 바뀜)
 * track: 학교 운동장 O자 400m 트랙 (직선 84.39m + 반원 r 36.5m), 출발선 = 결승선, 1바퀴
 * city:  평지 도심. 바둑판 도로(블록 60m)를 따라 꺾어 달림 (시드로 코스가 바뀜) + 건물·육교·가로등
 *   terrain: [길과 같은 높이로 평평한 폭, 자연 언덕으로 바뀌는 폭] (길 가장자리 기준 m) */
const MAPS = {
  trail: { name: '흙길', terrain: [3, 30] },
  track: { name: '트랙 러닝', terrain: [45, 95], S: 84.39, R: 36.5 },
  city:  { name: '도시', city: true, len: { short: 240, normal: 420, long: 720 } },
};
const mapDef = () => MAPS[race && race.map] || MAPS.trail;
// 거리: 흙길은 굽이 개수(35m 간격), 트랙 러닝은 바퀴 수, 도시는 목표 거리(m). '보통'은 이전과 완전히 같음(옛 시드 그대로 재현)
const LENGTHS = {
  short:  { name: '단거리', trailPts: 7,  laps: 0.5 },
  normal: { name: '보통',   trailPts: 12, laps: 1 },
  long:   { name: '장거리', trailPts: 20, laps: 2 },
};
const lenDef = () => LENGTHS[race && race.len] || LENGTHS.normal;
// 경기장형 곡선: 홈 직선(z=-R, +x 방향) → 반원 → 백 직선 → 반원.
// s0 = 출발 위치(한 바퀴 위의 거리), laps = 달릴 바퀴 수. at(s)는 한 바퀴 위 임의 지점(노면·지형용)
function stadiumCurve(S, R, s0, laps = 1) {
  const L = 2 * S + 2 * Math.PI * R, A = Math.PI * R, tmp = new THREE.Vector3();
  const ev = (s, p, t) => {
    s = ((s % L) + L) % L;
    if (s < S) { p.set(s, 0, -R); t.set(1, 0, 0); return; }
    s -= S;
    if (s < A) { const th = -Math.PI / 2 + s / R; p.set(S + R * Math.cos(th), 0, R * Math.sin(th)); t.set(-Math.sin(th), 0, Math.cos(th)); return; }
    s -= A;
    if (s < S) { p.set(S - s, 0, R); t.set(-1, 0, 0); return; }
    s -= S;
    const th = Math.PI / 2 + s / R; p.set(R * Math.cos(th), 0, R * Math.sin(th)); t.set(-Math.sin(th), 0, Math.cos(th));
  };
  const total = L * laps;
  return {
    loop: L,
    at: (s, p, t) => ev(s, p, t),
    getLength: () => total,
    getPointAt: (u, out = new THREE.Vector3()) => { ev(s0 + u * total, out, tmp); return out; },
    getTangentAt: (u, out = new THREE.Vector3()) => { ev(s0 + u * total, tmp, out); return out; },
  };
}
function mkFrame() { return { p: new THREE.Vector3(), t: new THREE.Vector3(), s: new THREE.Vector3() }; }
function buildPath() {
  const pts = []; let x = 0, z = 0, ang = 0;
  const N = lenDef().trailPts;
  for (let i = 0; i < N; i++) {
    pts.push(new THREE.Vector3(x, (i > 1 && i < N - 2) ? rand(0, 4) : 0, z)); // 출발/결승 구간은 평지
    ang = clamp(ang + rand(-0.6, 0.6), -1, 1);
    x += Math.cos(ang) * 35; z += Math.sin(ang) * 35;
  }
  return pts;
}
// 도시 바둑판: 세로 도로 x = (i+0.5)·B, 가로 도로 z = j·B, 도로 폭 STREET, 인도 SIDEWALK
const CITY = { B: 60, STREET: 18, SIDEWALK: 3, CORNER: 14 };
// (x,z)가 도로가 아닌 블록(인도) 위인지 — 교차로를 지나는 직선 구간 옆은 가로지르는 도로라서 제외
function cityOnLot(x, z, m = 0.6) {
  const { B, STREET } = CITY, h = STREET / 2 + m;
  const dx = Math.abs(x - (Math.round(x / B - 0.5) + 0.5) * B), dz = Math.abs(z - Math.round(z / B) * B);
  return dx > h && dz > h;
}
function buildCityPath() {
  const { B, CORNER: r } = CITY, target = mapDef().len[(race && race.len) || 'normal'] || 420;
  const segs = [];                                         // [방향 x, 방향 z, 길이]
  let total = 0;
  const add = (dx, dz, L) => { segs.push([dx, dz, L]); total += L; };
  add(1, 0, B * randInt(1, 2) + B / 2);                    // 출발 직선: 블록 한가운데서 출발 → 첫 교차로
  while (true) {
    const rem = target - total, L = B * randInt(1, 2);
    const [px] = segs[segs.length - 1];
    const turn = px ? (rng() < 0.5 ? [0, 1] : [0, -1]) : [1, 0];   // 동쪽 → 남/북, 남/북 → 동쪽
    if (rem - L < 70) {                                    // 마지막 직선(결승선은 블록 중간)
      if (rem < 45) segs[segs.length - 1][2] += rem; else add(turn[0], turn[1], rem);
      break;
    }
    add(turn[0], turn[1], L);
  }
  // 꺾이는 곳은 반경 CORNER 원호(90°)로
  class Arc90 extends THREE.Curve {
    constructor(a, din, dout) { super(); this.c = a.clone().addScaledVector(dout, r); this.din = din; this.dout = dout; }
    getPoint(t, o = new THREE.Vector3()) {
      const th = t * Math.PI / 2;
      return o.copy(this.c).addScaledVector(this.dout, -r * Math.cos(th)).addScaledVector(this.din, r * Math.sin(th));
    }
  }
  const path = new THREE.CurvePath(), P = new THREE.Vector3(0, 0, 0);
  let from = P.clone();
  segs.forEach(([dx, dz, L], k) => {
    const end = P.clone().add(new THREE.Vector3(dx * L, 0, dz * L));
    const nx = segs[k + 1];
    if (!nx) { path.add(new THREE.LineCurve3(from, end)); return; }
    const a = end.clone().add(new THREE.Vector3(-dx * r, 0, -dz * r));
    const b = end.clone().add(new THREE.Vector3(nx[0] * r, 0, nx[1] * r));
    path.add(new THREE.LineCurve3(from, a));
    path.add(new Arc90(a, new THREE.Vector3(dx, 0, dz), new THREE.Vector3(nx[0], 0, nx[1])));
    from = b; P.copy(end);
  });
  path.arcLengthDivisions = 2000;
  return path;
}
function buildLUT() {
  LUT_P = []; LUT_T = [];
  for (let i = 0; i <= LUT_N; i++) {
    LUT_P.push(curve.getPointAt(i / LUT_N));
    LUT_T.push(curve.getTangentAt(i / LUT_N));
  }
}
// 진행거리 d → 위치 p, 진행방향 t, 옆방향 s. 트랙 밖(d<0, d>len)은 직선 연장.
function frameAt(d, o) {
  const x = clamp(d / trackLen, 0, 1) * LUT_N;
  const i = Math.min(LUT_N - 1, Math.floor(x)), f = x - i;
  o.p.lerpVectors(LUT_P[i], LUT_P[i + 1], f);
  o.t.lerpVectors(LUT_T[i], LUT_T[i + 1], f).normalize();
  if (d > trackLen) o.p.addScaledVector(o.t, d - trackLen);
  else if (d < 0) o.p.addScaledVector(o.t, d);
  o.s.set(-o.t.z, 0, o.t.x).normalize();
  return o;
}

// 픽셀아트 흙길 텍스처: 가로 48px = 길 폭 전체, 세로로 반복. 흙 얼룩 · 바퀴 자국 · 자갈 · 가장자리 풀
function dirtTex() {
  const W = 48, H = 48, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), R = Math.random;
  const px = (x, y, col) => { if (x < 0 || x >= W) return; g.fillStyle = col; g.fillRect(x, ((y % H) + H) % H, 1, 1); };
  const BASE = ['#c18a55', '#b9824f', '#c99561', '#b47c49'];
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) px(x, y, BASE[(R() * BASE.length) | 0]);
  for (let k = 0; k < 16; k++) {                       // 밝은/어두운 흙 얼룩
    const cx = 4 + ((R() * (W - 8)) | 0), cy = (R() * H) | 0, r = 1.5 + R() * 2.5, col = R() < 0.5 ? '#d3a06a' : '#a46f40';
    for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) if (dx * dx + dy * dy <= r * r && R() < 0.8) px(cx + dx, cy + dy, col);
  }
  for (const rx of [Math.round(W * 0.3), Math.round(W * 0.7)])   // 바퀴 자국
    for (let y = 0; y < H; y++) if (R() < 0.82) { px(rx, y, '#9a6538'); if (R() < 0.45) px(rx + 1, y, '#a46f40'); }
  for (let k = 0; k < 45; k++) {                       // 자갈
    const x = 3 + ((R() * (W - 6)) | 0), y = (R() * H) | 0;
    px(x, y, R() < 0.5 ? '#9a9a95' : '#7d7d78'); if (R() < 0.3) px(x + 1, y, '#b0b0aa');
  }
  for (let y = 0; y < H; y++) {                        // 가장자리: 진한 흙 테두리 + 풀
    px(0, y, '#8f5f33'); px(W - 1, y, '#8f5f33');
    px(1, y, R() < 0.5 ? '#8f5f33' : '#a46f40'); px(W - 2, y, R() < 0.5 ? '#8f5f33' : '#a46f40');
    if (R() < 0.45) px(0, y, R() < 0.5 ? '#4cae3c' : '#5cc046');
    if (R() < 0.45) px(W - 1, y, R() < 0.5 ? '#4cae3c' : '#5cc046');
    if (R() < 0.15) px(1, y, '#3f9a33');
    if (R() < 0.15) px(W - 2, y, '#3f9a33');
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  return t;
}
// 도시 노면: 픽셀 아스팔트 + 흰 가장자리 실선 + 흰 차선 점선 3개 (가로 48px = 코스 폭)
function asphaltTex() {
  const W = 48, H = 48, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), R = Math.random;
  const BASE = ['#4a4d52', '#46494e', '#4f5257', '#43464b'];
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
    g.fillStyle = R() < 0.05 ? '#3a3c40' : R() < 0.04 ? '#5d6066' : BASE[(R() * BASE.length) | 0];
    g.fillRect(x, y, 1, 1);
  }
  g.fillStyle = '#ecebe4';
  g.fillRect(1, 0, 1, H); g.fillRect(W - 2, 0, 1, H);                     // 가장자리 실선
  for (const x of [12, 24, 35]) for (let y = 0; y < H; y += 12) g.fillRect(x, y, 1, 6);   // 차선 점선
  g.fillStyle = '#8a8f96'; g.fillRect(0, 0, 1, H); g.fillRect(W - 1, 0, 1, H);           // 연석
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  return t;
}
// 트랙 러닝 노면: 빨간 우레탄 + 흰 레인선 4개 레인 + 회색 연석 (가로 48px = 트랙 폭)
function trackTex() {
  const W = 48, H = 48, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), R = Math.random;
  const BASE = ['#c4513b', '#bd4a35', '#cb5a42', '#c04d38'];
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
    g.fillStyle = R() < 0.06 ? '#a8402c' : R() < 0.04 ? '#d86a50' : BASE[(R() * BASE.length) | 0];
    g.fillRect(x, y, 1, 1);
  }
  g.fillStyle = '#f4f4f0';
  for (const x of [1, 12, 24, 35, 46]) g.fillRect(x, 0, 1, H);   // 레인 경계선 (양끝 + 칸막이 3개 = 4레인)
  g.fillStyle = '#8a8f96'; g.fillRect(0, 0, 1, H); g.fillRect(W - 1, 0, 1, H);   // 연석
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  return t;
}
function buildTrackMesh() {
  // 출발 대기열(-65m, 200대 기준)부터 결승 후(+15m)까지 길을 깐다. 텍스처 1칸 = 길 폭 기준 정사각 픽셀
  // 트랙 러닝은 실제 경기 거리와 상관없이 트랙 한 바퀴를 한 번만 깐다(겹쳐 그리면 깜빡임)
  const loop = curve.loop;
  const D0 = loop ? 0 : -65, D1 = loop ? loop : trackLen + 15, N = loop ? 800 : Math.round(700 * Math.max(1, trackLen / 390));
  const pos = [], uv = [], idx = [], spos = [], scol = [], sk = new THREE.Color(0x8f5f33);
  let prevL, prevR, prevLg, prevRg;
  for (let i = 0; i <= N; i++) {
    const d = D0 + (D1 - D0) * i / N;
    if (loop) { curve.at(d, TF.p, TF.t); TF.s.set(-TF.t.z, 0, TF.t.x).normalize(); } else frameAt(d, TF);
    const L = TF.p.clone().addScaledVector(TF.s, trackW / 2).setY(TF.p.y + 0.02);
    const R = TF.p.clone().addScaledVector(TF.s, -trackW / 2).setY(TF.p.y + 0.02);
    pos.push(L.x, L.y, L.z, R.x, R.y, R.z);
    uv.push(0, d / trackW, 1, d / trackW);
    if (i > 0) { const a = 2 * (i - 1); idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const Lg = L.clone().setY(L.y - 0.6), Rg = R.clone().setY(R.y - 0.6);
    if (i > 0) for (const v of [prevLg, prevL, Lg, prevL, L, Lg, prevR, prevRg, R, prevRg, Rg, R]) { spos.push(v.x, v.y, v.z); scol.push(sk.r, sk.g, sk.b); }
    prevL = L; prevR = R; prevLg = Lg; prevRg = Rg;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  scene.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: mapDef().S ? trackTex() : mapDef().city ? nyTextures().course : dirtTex(), side: THREE.DoubleSide })));
  const sg = new THREE.BufferGeometry();   // 언덕 구간 옆면(흙 단면)
  sg.setAttribute('position', new THREE.Float32BufferAttribute(spos, 3));
  sg.setAttribute('color', new THREE.Float32BufferAttribute(scol, 3));
  sg.computeVertexNormals();
  scene.add(new THREE.Mesh(sg, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })));
}
function buildGate(d, finish) {
  frameAt(d, TF);
  const g = new THREE.Group();
  g.position.copy(TF.p); g.rotation.y = Math.atan2(-TF.t.z, TF.t.x);
  // 현수막 아래 바닥 선: 출발·결승 모두 빨간 선
  const line = new THREE.Mesh(new THREE.PlaneGeometry(1.2, trackW), new THREE.MeshBasicMaterial({ color: 0xe03131 }));
  line.rotation.x = -Math.PI / 2; line.position.y = 0.05; g.add(line);
  // 출발·결승 현수막 공통(3m): 전체 체커보드 + 가운데 검정 판에 REVOLT 로고
  const BANNER_H = 3, barY = 6.5;
  const postM = new THREE.MeshLambertMaterial({ color: 0xffffff });
  for (const z of [trackW / 2 + 0.5, -trackW / 2 - 0.5]) {
    const ph = barY + BANNER_H / 2;
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.4, ph, 0.4), postM); p.position.set(0, ph / 2, z); g.add(p);
  }
  let bar;
  {
    const len = trackW + 1.4, PPM = 80;                       // 1m = 80px
    const c = document.createElement('canvas'); c.width = Math.round(len * PPM); c.height = BANNER_H * PPM;
    const x = c.getContext('2d'), sq = 0.5 * PPM, W = c.width, H = c.height;
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8;
    const logo = new Image();
    const draw = () => {
      // 현수막 전체 체커보드 (0.5m 정사각)
      for (let i = 0; i * sq < W; i++) for (let j = 0; j * sq < H; j++) {
        x.fillStyle = (i + j) % 2 ? '#161616' : '#f7f6f1'; x.fillRect(i * sq, j * sq, sq, sq);
      }
      // 가운데: 검정 판 + REVOLT 로고 (체커 칸 경계에 맞춰 스냅)
      const lh = (H - 2 * sq) * 0.9, lw = lh * LOGO_ASPECT, pad = 0.4 * PPM;
      const x0 = Math.floor((W / 2 - lw / 2 - pad) / sq) * sq, x1 = Math.ceil((W / 2 + lw / 2 + pad) / sq) * sq;
      x.fillStyle = '#1c1e1f'; x.fillRect(x0, sq, x1 - x0, H - 2 * sq);
      if (logo.naturalWidth) x.drawImage(logo, W / 2 - lw / 2, H / 2 - lh / 2, lw, lh);
      tex.needsUpdate = true;
    };
    logo.onload = draw;
    logo.src = LOGO;
    draw();
    const face = new THREE.MeshLambertMaterial({ map: tex }), plain = new THREE.MeshLambertMaterial({ color: 0xf7f6f1 });
    // BoxGeometry 면 순서: +x, -x, +y, -y, +z, -z → 앞뒤(±x)에 현수막, 나머지는 흰색
    bar = new THREE.Mesh(new THREE.BoxGeometry(0.5, BANNER_H, len), [face, face, plain, plain, plain, plain]);
  }
  bar.position.y = barY; g.add(bar);
  scene.add(g);
}
/* =========================================================
 *  배경: 복셀 나무 4종 + 바위 더미 4종
 *  - 종류(변형)마다 지오메트리 하나로 합치고 InstancedMesh로 수백 그루를 한 번에 그린다.
 *  - 잎 복셀은 바깥으로 드러난 면만 만든다 (안쪽 면 제거 → 정점 수 대폭 감소).
 *  - 배치는 연출 전용 Math.random → 경기 결과(시드)와 무관.
 * ========================================================= */
const SC = { bark: '#7a4e2a', barkDark: '#5f3b1f' };
const LEAF   = ['#4cae3c', '#3f9a33', '#5cc046'];
const PINE   = ['#2f7a3a', '#276a32', '#3a8a44'];
const MAPLE  = ['#d8382a', '#ee7a1c', '#f4b623', '#c42d24'];
const GINKGO = ['#f7d21c', '#fbe04a', '#e8bd12'];
const ROCK   = ['#8d9196', '#a3a7ab', '#6f7377', '#8a7058', '#a28467'];
const pickCol = pal => pal[Math.floor(Math.random() * pal.length)];

class VoxBuilder {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; this.idx = []; this.c = new THREE.Color(); }
  addGeo(g, hex) {
    const off = this.pos.length / 3, n = g.attributes.position.count;
    this.pos.push(...g.attributes.position.array); this.nor.push(...g.attributes.normal.array); this.uv.push(...g.attributes.uv.array);
    this.c.set(hex); for (let k = 0; k < n; k++) this.col.push(this.c.r, this.c.g, this.c.b);
    for (const k of g.index.array) this.idx.push(k + off);
  }
  box(w, h, d, x, y, z, hex, rotY = 0) { // 모델 단위(×VOX_P)
    const g = new THREE.BoxGeometry(w * VOX_P, h * VOX_P, d * VOX_P);
    if (rotY) g.rotateY(rotY);
    g.translate(x * VOX_P, y * VOX_P, z * VOX_P);
    this.addGeo(g, hex); g.dispose();
  }
  // 복셀 구름: cells=[[i,j,k]], cell=칸 크기, 드러난 면만 추가
  voxels(cells, cell, pal, [ox, oy, oz]) {
    const set = new Set(cells.map(c => c.join(','))), hs = cell * VOX_P / 2;
    const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    for (const [i, j, k] of cells) {
      const cx = (ox + i * cell) * VOX_P, cy = (oy + j * cell) * VOX_P, cz = (oz + k * cell) * VOX_P;
      this.c.set(pickCol(pal));
      for (const n of DIRS) {
        if (set.has(`${i + n[0]},${j + n[1]},${k + n[2]}`)) continue;
        const a = n[0] ? 0 : n[1] ? 1 : 2, s = n[a], u = (a + 1) % 3, v = (a + 2) % 3;
        const corners = s > 0 ? [[-1, -1], [1, -1], [1, 1], [-1, 1]] : [[-1, -1], [-1, 1], [1, 1], [1, -1]];
        const off = this.pos.length / 3;
        for (const [cu, cv] of corners) {
          const p = [cx, cy, cz]; p[a] += s * hs; p[u] += cu * hs; p[v] += cv * hs;
          this.pos.push(...p); this.nor.push(...n); this.uv.push((cu + 1) / 2, (cv + 1) / 2);
          this.col.push(this.c.r, this.c.g, this.c.b);
        }
        this.idx.push(off, off + 1, off + 2, off, off + 2, off + 3);
      }
    }
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setIndex(this.idx); g.userData.keep = true;
    return g;
  }
}
function blobCells(rx, ry, rz, rough = 0.3) {
  const cells = [];
  for (let i = -Math.ceil(rx); i <= Math.ceil(rx); i++)
    for (let j = -Math.ceil(ry); j <= Math.ceil(ry); j++)
      for (let k = -Math.ceil(rz); k <= Math.ceil(rz); k++) {
        const v = (i / rx) ** 2 + (j / ry) ** 2 + (k / rz) ** 2;
        if (v <= 1 && !(v > 0.75 && Math.random() < rough)) cells.push([i, j, k]);
      }
  return cells;
}
// 나무 한 그루 지오메트리. R = 수관 반지름(모델 단위) → 코스와의 간격 계산용
function makeTree(type) {
  const b = new VoxBuilder();
  const trunk = (h, w = 4) => {
    b.box(w, h, w, 0, h / 2, 0, SC.bark);
    b.box(w + 2, 1.5, 2, 0, 0.75, 0, SC.barkDark);
    b.box(2, 1.5, w + 2, 0, 0.75, 0, SC.barkDark);
  };
  const fallen = (pal, r, n) => { for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, d = 4 + Math.random() * r;
    b.box(2, 0.4, 2, Math.cos(a) * d, 0.2, Math.sin(a) * d, pickCol(pal));
  } };
  let R;
  if (type === 'oak') {
    trunk(22); b.box(6, 2, 2, 3, 17, 0, SC.bark);
    b.voxels(blobCells(4.6, 3.4, 4.6), 3, LEAF, [0, 31, 0]); R = 15;
  } else if (type === 'pine') {
    trunk(12, 3);
    const cells = [];
    [4.3, 3.3, 3.6, 2.6, 2.8, 1.8, 1.9, 0.9, 0.9, 0.2].forEach((r, j) => {
      const Rr = Math.ceil(r);
      for (let i = -Rr; i <= Rr; i++) for (let k = -Rr; k <= Rr; k++) if (i * i + k * k <= r * r + 0.6) cells.push([i, j, k]);
    });
    b.voxels(cells, 3, PINE, [0, 10.5, 0]);
    b.box(2, 3, 2, 0, 41.5, 0, '#276a32'); R = 14;
  } else if (type === 'maple') {
    trunk(20); b.box(6, 2, 2, -3.5, 16, 0, SC.bark); b.box(2, 2, 6, 0, 18, 3.5, SC.bark);
    b.voxels(blobCells(5.2, 3.4, 4.8, 0.35), 3, MAPLE, [0, 30, 0]);
    fallen(MAPLE, 12, 10); R = 17;
  } else { // ginkgo
    trunk(20);
    const cells = [];
    for (let j = 0; j <= 6; j++) {
      const rx = 1.4 + j * 0.85, rz = rx * 0.7, cap = j === 6 ? 0.8 : 1;
      for (let i = -Math.ceil(rx); i <= Math.ceil(rx); i++)
        for (let k = -Math.ceil(rz); k <= Math.ceil(rz); k++)
          if ((i / (rx * cap)) ** 2 + (k / (rz * cap)) ** 2 <= 1 && !(j >= 5 && Math.abs(i) > rx - 1.2 && Math.random() < 0.5)) cells.push([i, j, k]);
    }
    b.voxels(cells, 3, GINKGO, [0, 17, 0]);
    fallen(GINKGO, 12, 9); R = 20;
  }
  return { geo: b.build(), R };
}
const ROCK_PILES = [
  [[8, 6, 7, 0, 0, 0, 0], [5, 4, 5, 6, 0, 3, 2], [4, 3, 4, -5, 0, 3, 1], [3, 3, 3, 1, 6, 0, 1]],
  [[6, 4, 6, 0, 0, 0, 3], [4, 3, 4, 5, 0, -1, 4], [3, 2, 3, -4, 0, 2, 0]],
  [[10, 7, 8, 0, 0, 0, 2], [6, 5, 6, 7, 0, 2, 0], [4, 4, 4, -6, 0, 3, 3], [5, 3, 5, 0, 7, 0, 1], [2, 2, 2, 9, 0, 6, 4]],
  [[4, 3, 4, 0, 0, 0, 0], [3, 2, 3, 4, 0, 2, 4], [5, 4, 4, -4, 0, -2, 3], [2, 2, 2, -1, 3, 0, 1]],
];
function makeRocks(spec) {
  const b = new VoxBuilder();
  for (const [w, h, d, x, y, z, ci] of spec) b.box(w, h, d, x, y + h / 2, z, ROCK[ci], (Math.random() - 0.5) * 0.5);
  return { geo: b.build(), R: 11 };
}
// 템플릿은 한 번만 생성: 나무 종류마다 수관 모양이 다른 변형 2개, 바위 더미 4개
let SCENERY = null;
function sceneryTemplates() {
  if (SCENERY) return SCENERY;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: pixelNoise(4, 4) });
  const trees = [];
  for (const [type, w] of [['pine', 0.34], ['oak', 0.28], ['maple', 0.2], ['ginkgo', 0.18]])
    for (let v = 0; v < 2; v++) trees.push({ ...makeTree(type), w: w / 2 });
  const rocks = ROCK_PILES.map(makeRocks);
  return (SCENERY = { mat, trees, rocks });
}

/* ---------- 지형: 길 옆은 길 높이를 따라가고, 멀어질수록 완만한 언덕으로 이어짐 ---------- */
let TERRAIN = null;
let grassTexture = null;
function grassTex() { // 길과 같은 픽셀 크기(약 0.25m)의 풀 텍스처, 4m마다 반복
  if (grassTexture) return grassTexture;
  const N = 16, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'), COLS = ['#5cc046', '#56b842', '#4cae3c', '#62c64c'];
  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) {
    g.fillStyle = Math.random() < 0.07 ? '#3f9a33' : Math.random() < 0.05 ? '#7fd45f' : COLS[(Math.random() * COLS.length) | 0];
    g.fillRect(x, y, 1, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  PERSIST.add(t);
  return (grassTexture = t);
}
// 코스 중심선 샘플 [x, z, y, ...]: 트랙은 한 바퀴 전체 + 경기 구간(출발 대기열·결승 후 포함)
function courseSamples(step) {
  const out = [];
  if (curve.loop) for (let s = 0; s < curve.loop; s += step) { curve.at(s, TF.p, TF.t); out.push(TF.p.x, TF.p.z, TF.p.y); }
  for (let d = -70; d <= trackLen + 20; d += step) { frameAt(d, TF); out.push(TF.p.x, TF.p.z, TF.p.y); }
  return out;
}
// 코스 위 임의 지점 (나무 배치용)
function randomCourseFrame(o) {
  if (curve.loop) { curve.at(Math.random() * curve.loop, o.p, o.t); o.s.set(-o.t.z, 0, o.t.x).normalize(); return o; }
  return frameAt(-25 + Math.random() * (trackLen + 40), o);
}
function buildTerrain() {
  // 코스 중심선 샘플(출발 대기열·결승 후 포함)을 20m 격자에 담아 가까운 점만 빠르게 찾는다
  const pts = [];
  pts.push(...courseSamples(1));
  const CELL = 20, grid = new Map(), key = (i, j) => i * 100003 + j;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let k = 0; k < pts.length; k += 3) {
    const kk = key(Math.floor(pts[k] / CELL), Math.floor(pts[k + 1] / CELL));
    if (!grid.has(kk)) grid.set(kk, []); grid.get(kk).push(k);
    minX = Math.min(minX, pts[k]); maxX = Math.max(maxX, pts[k]); minZ = Math.min(minZ, pts[k + 1]); maxZ = Math.max(maxZ, pts[k + 1]);
  }
  const M = 170; minX -= M; maxX += M; minZ -= M; maxZ += M;
  const nearest = (x, z) => {
    const i = Math.floor(x / CELL), j = Math.floor(z / CELL);
    let best = Infinity, y = 0;
    for (let di = -2; di <= 2; di++) for (let dj = -2; dj <= 2; dj++) {
      const a = grid.get(key(i + di, j + dj)); if (!a) continue;
      for (const k of a) { const dx = pts[k] - x, dz = pts[k + 1] - z, q = dx * dx + dz * dz; if (q < best) { best = q; y = pts[k + 2]; } }
    }
    return [Math.sqrt(best), y];
  };
  const ph = [0, 0, 0, 0].map(() => Math.random() * 6.28);
  const hills = (x, z) => 1.3 + 1.7 * Math.sin(x * 0.031 + ph[0]) * Math.cos(z * 0.027 + ph[1])
    + 1.0 * Math.sin(x * 0.071 + z * 0.043 + ph[2]) + 0.55 * Math.cos(z * 0.093 - x * 0.052 + ph[3]);
  const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const [ti, to] = mapDef().terrain, inner = trackW / 2 + ti, outer = trackW / 2 + to;
  const OUTER_Y = -2;   // 바깥 평지는 길(최저 약 -0.3m)보다 충분히 낮게 → 길을 덮지 않음
  const height = (x, z) => {
    const [d, y] = nearest(x, z);
    const w = sstep(inner, outer, d);                                   // 0 = 길 높이, 1 = 자연 언덕
    const edge = Math.min(x - minX, maxX - x, z - minZ, maxZ - z);
    const fe = sstep(0, 70, edge);
    const far = hills(x, z) * fe + OUTER_Y * (1 - fe);                 // 지형 바깥 경계에선 바깥 평지 높이로
    return (y - 0.25) * (1 - w) + far * w;
  };
  TERRAIN = { height };

  const STEP = 2, nx = Math.ceil((maxX - minX) / STEP), nz = Math.ceil((maxZ - minZ) / STEP);
  const pos = new Float32Array((nx + 1) * (nz + 1) * 3), uv = new Float32Array((nx + 1) * (nz + 1) * 2);
  const col = new Float32Array((nx + 1) * (nz + 1) * 3), idx = [];
  for (let j = 0, v = 0; j <= nz; j++) for (let i = 0; i <= nx; i++, v++) {
    const x = minX + i * STEP, z = minZ + j * STEP, h = height(x, z);
    pos[v * 3] = x; pos[v * 3 + 1] = h; pos[v * 3 + 2] = z;
    uv[v * 2] = x / 4; uv[v * 2 + 1] = z / 4;
    const k = clamp(0.9 + h * 0.03, 0.82, 1.06);                        // 높은 곳은 살짝 밝게
    col[v * 3] = k; col[v * 3 + 1] = k; col[v * 3 + 2] = k;
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const ground = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: grassTex(), vertexColors: true })); ground.userData.ground = true; scene.add(ground);
  // 지형 바깥: 같은 풀 텍스처의 평지 (경계 높이 OUTER_Y와 맞물림)
  const outerTex = grassTex().clone(); outerTex.needsUpdate = true; outerTex.repeat.set(1000, 1000);
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshLambertMaterial({ map: outerTex, color: 0xe6e6e6 }));
  plane.rotation.x = -Math.PI / 2; plane.position.y = OUTER_Y - 0.03; scene.add(plane);
}
// 인필드: 잔디 줄무늬 + 축구장 라인 (픽셀아트)
function buildInfield(S, R) {
  const Ri = R - trackW / 2 - 0.2;
  const shape = new THREE.Shape();
  shape.moveTo(0, -Ri); shape.lineTo(S, -Ri); shape.absarc(S, 0, Ri, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(0, Ri); shape.absarc(0, 0, Ri, Math.PI / 2, Math.PI * 1.5, false);
  const g = new THREE.ShapeGeometry(shape, 32); g.rotateX(-Math.PI / 2);
  const BW = S + 2 * Ri, BH = 2 * Ri, pa = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < pa.count; i++) uv.setXY(i, (pa.getX(i) + Ri) / BW, (pa.getZ(i) + Ri) / BH);
  const PX = 1.0, W = Math.round(BW / PX), H = Math.round(BH / PX);     // 1px ≈ 1m
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) {             // 잔디 깎은 줄무늬
    const band = Math.floor(i / 8) % 2, r = Math.random();
    x.fillStyle = band ? (r < 0.1 ? '#4a9e3b' : '#55ad44') : (r < 0.1 ? '#5fbd4c' : '#63c450');
    x.fillRect(i, j, 1, 1);
  }
  const P = (wx, wz) => [Math.round((wx + Ri) / PX), Math.round((wz + Ri) / PX)];
  x.fillStyle = '#f4f4f0';
  const rect = (x0, z0, x1, z1) => { const [a, b] = P(x0, z0), [c2, d] = P(x1, z1);
    x.fillRect(a, b, c2 - a + 1, 1); x.fillRect(a, d, c2 - a + 1, 1); x.fillRect(a, b, 1, d - b + 1); x.fillRect(c2, b, 1, d - b + 1); };
  const L0 = -10, L1 = S + 10, HW = 24, mid = S / 2;
  rect(L0, -HW, L1, HW);                                                 // 터치라인·골라인
  // 한가운데 REVOLT 로고 크기 (센터서클 대신, 하프라인은 로고 위아래만)
  const LW = 40, LH = LW / LOGO_ASPECT;
  for (const [z0, z1] of [[-HW, -LH / 2 - 1], [LH / 2 + 1, HW]]) { const [a, b] = P(mid, z0), [, d] = P(mid, z1); x.fillRect(a, b, 1, d - b + 1); }
  rect(L0, -16, L0 + 16.5, 16); rect(L1 - 16.5, -16, L1, 16);           // 페널티 박스
  rect(L0, -8, L0 + 5.5, 8); rect(L1 - 5.5, -8, L1, 8);                 // 골 박스
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: t })); m.position.y = -0.05; scene.add(m);
  // 운동장 한가운데 대형 REVOLT 로고: 잔디 위 흰 페인트 (관중석 쪽에서 바로 읽힘)
  const logoImg = new Image(); logoImg.src = LOGO;
  const lc = document.createElement('canvas'); lc.width = 720; lc.height = 287;
  const lt = new THREE.CanvasTexture(lc);
  lt.magFilter = THREE.NearestFilter; lt.minFilter = THREE.LinearMipmapLinearFilter; lt.anisotropy = 8;
  const paintLogo = () => {
    const q = lc.getContext('2d');
    q.clearRect(0, 0, lc.width, lc.height);
    q.drawImage(logoImg, 0, 0, lc.width, lc.height);
    q.globalCompositeOperation = 'source-in'; q.fillStyle = '#f4f4f0'; q.fillRect(0, 0, lc.width, lc.height);
    q.globalCompositeOperation = 'source-over';
    lt.needsUpdate = true;
  };
  if (logoImg.complete && logoImg.naturalWidth) paintLogo(); else logoImg.addEventListener('load', paintLogo, { once: true });
  const lg = new THREE.PlaneGeometry(LW, LH); lg.rotateX(-Math.PI / 2);
  const lm = new THREE.Mesh(lg, new THREE.MeshLambertMaterial({ map: lt, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  lm.position.set(mid, -0.04, 0); scene.add(lm);
  // 골대 (흰 복셀)
  const gm = new THREE.MeshLambertMaterial({ color: 0xf4f4f0 });
  for (const gx of [L0, L1]) {
    for (const gz of [-3.66, 3.66]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.44, 0.2), gm); p.position.set(gx, 1.17, gz); scene.add(p); }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 7.52), gm); bar.position.set(gx, 2.39, 0); scene.add(bar);
  }
}
// 관중석: 백 직선 바깥 5단 계단 (콘크리트 + 파랑/노랑 좌석 줄)
function buildStands(S, R) {
  const z0 = R + trackW / 2 + 3, len = S - 6, base = -0.25;
  const noise = pixelNoise(4, 4);
  const conc = new THREE.MeshLambertMaterial({ color: 0xc3c8cf, map: noise });
  const seatC = [0x1c7ed6, 0xf7cc1e];
  for (let k = 0; k < 5; k++) {
    const h = 0.6 * (k + 1), z = z0 + k * 1.6 + 0.8;
    const step = new THREE.Mesh(new THREE.BoxGeometry(len, h, 1.6), conc); step.position.set(S / 2, base + h / 2, z); scene.add(step);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(len, 0.35, 0.5), new THREE.MeshLambertMaterial({ color: seatC[k % 2], map: noise }));
    seat.position.set(S / 2, base + h + 0.17, z - 0.25); scene.add(seat);
  }
  const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 4.2, 0.4), conc); wall.position.set(S / 2, base + 2.1, z0 + 8.2); scene.add(wall);
}
/* ---------- 광고판 (F1 경기장식 코스 옆 펜스 보드) ----------
 * 28m × 2.5m 판, 코스를 향해 서 있음. 앞면: 어두운 바탕에 REVOLT 로고 4칸 (한 칸 7m × 2.5m). */
const AD_W = 28, AD_H = 2.5, AD_LIFT = 0.7, AD_PANELS = 4;
let adTexture = null;
function adBoardTex() {
  if (adTexture) return adTexture;
  const logo = new Image();
  const PW = 560, W = PW * AD_PANELS, H = Math.round(W * AD_H / AD_W);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; PERSIST.add(t);
  const draw = () => {
    for (let i = 0; i < AD_PANELS; i++) {
      x.fillStyle = i % 2 ? '#26282a' : '#1c1e1f'; x.fillRect(i * PW, 0, PW, H);
      if (!logo.naturalWidth) continue;
      const h = H * 0.8, w = h * LOGO_ASPECT;
      x.drawImage(logo, i * PW + (PW - w) / 2, (H - h) / 2, w, h);
    }
    x.fillStyle = '#e2452f'; x.fillRect(0, 0, W, 7); x.fillRect(0, H - 7, W, 7);   // 위아래 빨간 띠
    t.needsUpdate = true;
  };
  logo.onload = draw;
  logo.src = LOGO;
  draw();
  return (adTexture = t);
}
// 광고판 하나: (x,z)에 세우고 앞면이 (tx,tz)를 향하게
function addAdBoard(x, z, tx, tz, W = AD_W) {
  const g = new THREE.Group();
  const gy = TERRAIN.height(x, z);
  g.position.set(x, gy, z);
  g.lookAt(tx, gy, tz);                                     // 그룹의 +z(앞면)가 코스를 향함
  const face = new THREE.MeshLambertMaterial({ map: adBoardTex() });
  const dark = new THREE.MeshLambertMaterial({ color: 0x2b3242 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(W, AD_H, 0.2), [dark, dark, dark, dark, face, dark]);
  board.position.y = AD_LIFT + AD_H / 2; g.add(board);
  const nLeg = Math.round(W / 4.5) + 1;                     // 다리: 약 4.5m마다
  for (let k = 0; k < nLeg; k++) {
    const lx = -W / 2 + 0.6 + (W - 1.2) * k / (nLeg - 1);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, AD_LIFT + 0.1, 0.2), dark); leg.position.set(lx, (AD_LIFT + 0.1) / 2, -0.05); g.add(leg);
  }
  scene.add(g);
  return { x, z };
}
// 곡선 광고판: 중심 c, 반지름 R, 각도 a0 → a1 을 따라 휘어진 판 (앞면이 중심 쪽 = 코스 쪽)
// 길이에 맞춰 로고 칸(7m)을 정수 개 이어 붙임
function addCurvedAdBoard(c, R, a0, a1) {
  if (a1 < a0) [a0, a1] = [a1, a0];               // 각도가 커지는 쪽 = 안에서 볼 때 오른쪽 → 글자가 뒤집히지 않게
  const L = Math.abs(a1 - a0) * R;
  const uMax = Math.max(1, Math.round(L / (AD_W / AD_PANELS))) / AD_PANELS;       // 로고 칸 수를 길이에 맞춤 (u 1 = 판 한 장 = 4칸)
  const seg = Math.ceil(L / 0.8), y0 = AD_LIFT, y1 = AD_LIFT + AD_H;
  const fp = [], fu = [], fn = [], bp = [], bn = [];
  const at = k => { const a = a0 + (a1 - a0) * k / seg; return [Math.cos(a), Math.sin(a)]; };
  // 사각형 하나(삼각형 2개). inward=true면 법선이 중심 쪽(앞면), false면 바깥쪽(뒷면). 감는 순서는 법선에 맞춰 자동
  const pushQuad = (arr, nrm, P, Q, r, inward, uv, ua, ub) => {
    const v = (d, y) => [c.x + d[0] * r, y, c.z + d[1] * r];
    const sg = inward ? -1 : 1;
    let V = [[v(P, y0), [ua, 0], P], [v(Q, y0), [ub, 0], Q], [v(Q, y1), [ub, 1], Q], [v(P, y1), [ua, 1], P]];
    const e1 = [V[1][0][0] - V[0][0][0], V[1][0][2] - V[0][0][2]], m = [(P[0] + Q[0]) / 2 * sg, (P[1] + Q[1]) / 2 * sg];
    // (B-A) × 위쪽 의 수평 성분 = (-e1.z, e1.x) → 원하는 법선과 반대면 순서를 뒤집음
    if (-e1[1] * m[0] + e1[0] * m[1] < 0) V = [V[1], V[0], V[3], V[2]];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const [pt, t, d] = V[i];
      arr.push(...pt); nrm.push(d[0] * sg, 0, d[1] * sg);
      if (uv) uv.push(...t);
    }
  };
  for (let k = 0; k < seg; k++) {
    const P = at(k), Q = at(k + 1);
    const u0 = uMax * k / seg, u1 = uMax * (k + 1) / seg;
    // 텍스처 경계(u=1)를 넘는 칸은 둘로 쪼갬 (반복 없이 0~1 안에서만)
    if (Math.floor(u0) !== Math.floor(u1 - 1e-6)) {
      const bd = Math.floor(u1 - 1e-6), f = (bd - u0) / (u1 - u0);
      const aM = a0 + (a1 - a0) * (k + f) / seg, Mv = [Math.cos(aM), Math.sin(aM)];
      pushQuad(fp, fn, P, Mv, R, true, fu, u0 - Math.floor(u0), 1);
      pushQuad(fp, fn, Mv, Q, R, true, fu, 0, u1 - bd);
    } else {
      const fl = Math.floor(u0);
      pushQuad(fp, fn, P, Q, R, true, fu, u0 - fl, u1 - fl);
    }
    pushQuad(bp, bn, P, Q, R + 0.2, false, null);
  }
  const mk = (pos, nrm, uv) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return g;
  };
  const dark = new THREE.MeshLambertMaterial({ color: 0x2b3242 });
  const g = new THREE.Group();
  g.add(new THREE.Mesh(mk(fp, fn, fu), new THREE.MeshLambertMaterial({ map: adBoardTex() })));
  g.add(new THREE.Mesh(mk(bp, bn), dark));
  const nLeg = Math.max(2, Math.round(L / 4.5) + 1);
  for (let k = 0; k < nLeg; k++) {
    const a = a0 + (a1 - a0) * (0.02 + 0.96 * k / (nLeg - 1));
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, AD_LIFT + 0.1, 0.2), dark);
    leg.position.set(c.x + Math.cos(a) * (R + 0.1), (AD_LIFT + 0.1) / 2, c.z + Math.sin(a) * (R + 0.1)); g.add(leg);
  }
  scene.add(g);
  const am = (a0 + a1) / 2;
  return { x: c.x + Math.cos(am) * R, z: c.z + Math.sin(am) * R, curved: true };
}
function buildAdBoards() {
  const M = mapDef(), edge = trackW / 2, boards = [];
  // 결승 카메라 자리에서 결승선까지의 시야를 가리는 판은 세우지 않음
  const camA = new THREE.Vector3(), camB = new THREE.Vector3(); finishCamPose(camA, camB);
  const inCamView = (x, z) => {
    const vx = camB.x - camA.x, vz = camB.z - camA.z;
    const t = clamp(((x - camA.x) * vx + (z - camA.z) * vz) / (vx * vx + vz * vz), 0, 1);
    return Math.hypot(x - (camA.x + vx * t), z - (camA.z + vz * t)) < AD_W / 2 + 3;
  };
  if (M.S) {
    // 트랙 러닝: 양쪽 곡선 바깥에만, 꼭짓점을 가운데로 곡선 판 (56m, 로고 8칸)
    const { S, R } = M, o = R + edge + 2.2, half = AD_W / o;                    // 판 길이 2×AD_W
    boards.push(addCurvedAdBoard(new THREE.Vector3(S, 0, 0), o, -half, half));                  // 동
    boards.push(addCurvedAdBoard(new THREE.Vector3(0, 0, 0), o, Math.PI - half, Math.PI + half)); // 서
  } else if (M.city) {
    const T0 = mkFrame(), T1 = mkFrame(), r = CITY.CORNER, Rb = r + CITY.STREET / 2 + 0.5;
    const turnAt = d => { frameAt(d, T0); frameAt(d + 1, T1); return Math.abs(T0.t.x * T1.t.z - T0.t.z * T1.t.x) > 0.01; };
    // 1) 코스가 꺾이는 코너마다 곡선 광고판 — 코너 원호 바깥쪽, 교차로 바깥 연석까지
    const corners = [];
    let inC = false, c0 = 0;
    for (let d = 0; d <= trackLen; d += 1) {
      const turning = turnAt(d);
      if (turning && !inC) { inC = true; c0 = d; }
      if (!turning && inC) { inC = false; corners.push([c0, d + 1]); }
    }
    for (const [d0, d1] of corners) {
      frameAt(d0, T0); frameAt(d1, T1);
      const inSide = (T1.t.x * T0.s.x + T1.t.z * T0.s.z) > 0 ? 1 : -1;            // 꺾는 쪽 = 원호 중심 쪽
      const cen = T0.p.clone().addScaledVector(T0.s, inSide * r);
      const a0 = Math.atan2(T0.p.z - cen.z, T0.p.x - cen.x);
      let da = Math.atan2(T1.p.z - cen.z, T1.p.x - cen.x) - a0;
      while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      const ext = 0.12 * Math.sign(da);                                          // 원호보다 양끝을 조금 더 감쌈
      const mid = a0 + da / 2;
      if (!inCamView(cen.x + Math.cos(mid) * Rb, cen.z + Math.sin(mid) * Rb)) boards.push(addCurvedAdBoard(cen, Rb, a0 - ext, a0 + da + ext));
    }
    // 2) 직선 구간에서 건물 없이 뚫린 옆길(교차로를 곧장 지나가는 곳)을 광고판으로 막음 — 양쪽 모두
    const nearCorner = d => corners.some(([a, b]) => d > a - 20 && d < b + 20);
    const off = CITY.STREET / 2 + CITY.SIDEWALK / 2, W = CITY.STREET + CITY.SIDEWALK * 2;   // 인도 선에 맞춰, 옆길 + 양쪽 인도 폭
    let run = null;
    for (let d = 8; d <= trackLen - 8; d += 1) {
      frameAt(d, TF);
      const open = [1, -1].every(sd => !cityOnLot(TF.p.x + TF.s.x * sd * off, TF.p.z + TF.s.z * sd * off, 0));
      if (open && !run) run = [d, d];
      else if (open) run[1] = d;
      if ((!open || d + 1 > trackLen - 8) && run) {
        const dc = (run[0] + run[1]) / 2; run = null;
        if (nearCorner(dc)) continue;
        frameAt(dc, TF);
        for (const sd of [1, -1]) {
          const x = TF.p.x + TF.s.x * sd * off, z = TF.p.z + TF.s.z * sd * off;
          if (!inCamView(x, z)) boards.push(addAdBoard(x, z, TF.p.x, TF.p.z, W));
        }
      }
    }
  } else {
    // 트래킹: 좌우 번갈아, 판 사이 최소 2 × (판 길이 + 10m). 출발·결승 구간과 결승 카메라 시야는 피함
    // 굽은 구간에선 긴 판 끝이 길로 들어갈 수 있음 → 판 양끝이 길 밖인지 확인
    const smp = courseSamples(2);
    const offRoad = (x, z) => {
      for (let i = 0; i < smp.length; i += 3) if (Math.hypot(smp[i] - x, smp[i + 1] - z) < edge + 0.6) return false;
      return true;
    };
    let k = 0, last = -Infinity;
    const off = edge + 2.2, hw = AD_W / 2 + 0.2;
    for (let d = 30; d < trackLen - 20; d += 4) {
      if (d - last < 2 * (AD_W + 10)) continue;
      frameAt(d, TF);
      for (const side of k % 2 ? [1, -1] : [-1, 1]) {           // 좌우 번갈아, 안 되면 반대편
        const x = TF.p.x + TF.s.x * side * off, z = TF.p.z + TF.s.z * side * off;
        if (!(offRoad(x + TF.t.x * hw, z + TF.t.z * hw) && offRoad(x - TF.t.x * hw, z - TF.t.z * hw))) continue;
        if (inCamView(x, z) || boards.some(b => Math.hypot(b.x - x, b.z - z) < AD_W + 2)) continue;
        boards.push(addAdBoard(x, z, TF.p.x, TF.p.z)); k++; last = d; break;
      }
    }
  }
  return boards;
}
/* ---------- 도시: 바둑판 도로 · 인도 블록 · 건물 · 육교 · 가로등 · 가로수 ----------
 * 모두 축 정렬 상자라 종류별로 지오메트리 하나로 합친다 (건물 = 창문 텍스처 1장, 나머지 = 정점 색).
 * 배치는 연출 전용 Math.random → 경기 결과(시드)와 무관. */
let cityTexCache = null;
function cityTex() {
  if (cityTexCache) return cityTexCache;
  const mk = (W, H, paint, rep) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    paint(g, W, H);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
    PERSIST.add(t); return t;
  };
  const R = Math.random;
  // 건물 외벽 한 칸(가로 4m × 한 층 3.5m): 벽 + 창문 (정점 색으로 건물마다 벽색을 곱함)
  const facade = mk(16, 14, (g, W, H) => {
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { const n = 225 + (R() * 30 | 0); g.fillStyle = `rgb(${n},${n},${n})`; g.fillRect(x, y, 1, 1); }
    g.fillStyle = '#6f8fae'; g.fillRect(3, 3, 10, 8);                 // 유리
    g.fillStyle = '#9fbad3'; g.fillRect(3, 3, 10, 2); g.fillRect(3, 3, 2, 8);   // 반사
    g.fillStyle = '#58738f'; g.fillRect(8, 3, 1, 8);                  // 창살
    g.fillStyle = '#b8b8b8'; g.fillRect(2, 11, 12, 1);                // 창턱
  }, true);
  // 일반 도로 한 블록(폭 18m × 길이 42m, 4px/m): 아스팔트 + 노란 중앙선 + 양끝 횡단보도
  const street = mk(72, 168, (g, W, H) => {
    const B = ['#4a4d52', '#46494e', '#4f5257', '#43464b'];
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { g.fillStyle = R() < 0.05 ? '#3a3c40' : B[(R() * B.length) | 0]; g.fillRect(x, y, 1, 1); }
    g.fillStyle = '#f2c230'; g.fillRect(34, 22, 1, H - 44); g.fillRect(37, 22, 1, H - 44);
    g.fillStyle = '#ecebe4';
    for (let x = 4; x < W - 4; x += 6) { g.fillRect(x, 3, 3, 14); g.fillRect(x, H - 17, 3, 14); }
    g.fillRect(4, 19, W - 8, 1); g.fillRect(4, H - 20, W - 8, 1);    // 정지선
  }, false);
  // 교차로 / 인도
  const plain = mk(16, 16, (g, W, H) => {
    const B = ['#4a4d52', '#46494e', '#4f5257', '#43464b'];
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { g.fillStyle = B[(R() * B.length) | 0]; g.fillRect(x, y, 1, 1); }
  }, true);
  const walk = mk(16, 16, (g, W, H) => {          // 보도블록 (1칸 = 1m, 4px)
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { const n = 196 + (R() * 22 | 0); g.fillStyle = `rgb(${n},${n - 2},${n - 8})`; g.fillRect(x, y, 1, 1); }
    g.fillStyle = 'rgba(120,115,105,.45)'; for (let k = 0; k < W; k += 4) { g.fillRect(k, 0, 1, H); g.fillRect(0, k, W, 1); }
  }, true);
  return (cityTexCache = { facade, street, plain, walk });
}
// 사각 면을 모으는 작은 도우미 (위치·uv·정점색)
function quadSink() {
  const pos = [], uv = [], col = [], idx = [];
  return {
    quad(a, b, c, d, uva, uvb, uvc, uvd, rgb = [1, 1, 1]) {
      const n = pos.length / 3;
      for (const v of [a, b, c, d]) pos.push(...v);
      for (const u of [uva, uvb, uvc, uvd]) uv.push(...u);
      for (let k = 0; k < 4; k++) col.push(...rgb);
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    },
    mesh(mat) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx); g.computeVertexNormals();
      return new THREE.Mesh(g, mat);
    },
  };
}
/* ---------- 도시 건물: Voxel City Props 19종 ----------
 * 원본 함수(b·pair·bld 호출)를 그대로 쓰고, 상자 기록만 모아서
 * 종류마다 [지오메트리 1개 + 면 텍스처를 모은 아틀라스 1장]으로 굽는다 → InstancedMesh로 수백 채를 가볍게.
 * 원본 단위 1칸 = 5cm(장난감 크기) → 도시에선 1칸 = BS m. */
const CITYP = (() => {
  const P = 0.05, BS = 0.45, rnd = Math.random;
  const GRAY = '#8d9196', LGRAY = '#c3c8cf', DARK = '#2b2b2e', GLASS = '#2f4a63', WHITE = '#f2f1ec', HEAD = '#fbf6dc';
  function faceTex(w, h, paint) {
    w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
      let v = 0.89 + rnd() * 0.11; if (y === h - 1 && h > 2) v *= 0.93;
      const n = Math.round(v * 255); g.fillStyle = `rgb(${n},${n},${n})`; g.fillRect(x, y, 1, 1);
    }
    if (paint) paint(g, w, h);
    return c;
  }
  function facadeTex(wu, hu, o) {
    const W = Math.min(256, Math.max(4, Math.round(wu * 2))), H = Math.min(512, Math.max(4, Math.round(hu * 2)));
    const sx = W / wu, sy = H / hu;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = o.base; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 2) for (let y = 0; y < H; y += 2) {
      const v = rnd(); g.fillStyle = v < 0.5 ? `rgba(0,0,0,${v * 0.1})` : `rgba(255,255,255,${(v - 0.5) * 0.1})`; g.fillRect(x, y, 2, 2);
    }
    if (o.win && !o.blank) {
      const fh = o.fh * sy, wh = (o.wh ?? o.fh * 0.55) * sy, ww = o.ww * sx, gp = o.gap * sx;
      const bot = (o.bottom || 0) * sy, top = (o.top || 0) * sy;
      const floors = Math.floor((H - bot - top) / fh);
      const cols = Math.max(1, Math.floor((W - gp) / (ww + gp)));
      const ox = (W - (cols * ww + (cols - 1) * gp)) / 2;
      for (let f = 0; f < floors; f++) {
        const y = H - bot - (f + 1) * fh + (fh - wh) / 2;
        if (o.sill) { g.fillStyle = o.sill; g.fillRect(0, Math.round(y + wh), W, Math.max(1, Math.round(sy * 0.9))); }
        for (let k = 0; k < cols; k++) {
          g.fillStyle = rnd() < (o.lit ?? 0) ? (o.litCol || '#fde9a6') : o.win;
          g.fillRect(Math.round(ox + k * (ww + gp)), Math.round(y), Math.round(ww), Math.round(wh));
        }
      }
    }
    return c;
  }
  // 상자 기록: 크기(칸), 위치(원본 m, P배), 면 6개 [캔버스, 곱할 색]  (면 순서 +x −x +y −y +z −z)
  function box(t, color, [w, h, d], [x, y, z], paints = {}, res = 1) {
    const dims = { px: [d, h], nx: [d, h], py: [w, d], ny: [w, d], pz: [w, h], nz: [w, h] };
    const faces = ['px', 'nx', 'py', 'ny', 'pz', 'nz'].map(f => [faceTex(Math.min(32, dims[f][0]) * res, Math.min(32, dims[f][1]) * res, paints[f]), color]);
    const m = { size: [w, h, d], position: { x: x * P, y: y * P, z: z * P }, faces };
    t.children.push(m); return m;
  }
  const b = (t, n, col, s, p, paints, res) => box(t, col, s, p, paints, res);
  const pair = (t, n, col, s, [x, y, z], axis = 'z') => [1, -1].forEach(k => b(t, n, col, s, axis === 'z' ? [x, y, k * z] : [k * x, y, z]));
  function bld(t, n, [w, h, d], [x, y, z], o, roof = '#8d9196') {
    const side = o.side ? { ...o, ...o.side } : o, rf = () => [faceTex(8, 8), roof];
    const faces = [[facadeTex(d, h, side), '#ffffff'], [facadeTex(d, h, side), '#ffffff'], rf(), rf(), [facadeTex(w, h, o), '#ffffff'], [facadeTex(w, h, o), '#ffffff']];
    const m = { size: [w, h, d], position: { x: x * P, y: y * P, z: z * P }, faces };
    t.children.push(m); return m;
  }
  const glyphs = (col, rows = 1, pad = 2) => (g, w, h) => {
    g.fillStyle = col;
    const rh = Math.max(1, Math.floor((h - pad * 2) / (rows * 2 - 1)));
    for (let r = 0; r < rows; r++) {
      let x = pad; const y = pad + r * rh * 2;
      while (x < w - pad - 1) { const gw = 1 + Math.floor(rnd() * 3); if (x + gw > w - pad) break; g.fillRect(x, y, gw, rh); x += gw + 1; }
    }
  };
  function towerGlass(t) {
    bld(t, 'podium', [42, 16, 42], [0, 8, 0], { base: '#3a3d42', win: '#5b7fa3', fh: 16, wh: 11, ww: 6, gap: 1.5 });
    bld(t, 'tower', [32, 150, 32], [0, 91, 0], { base: '#4b7db4', win: '#2c5a8e', fh: 7, wh: 5.6, ww: 2.6, gap: 0.6, lit: 0.06, litCol: '#9cc9ee' });
    bld(t, 'setback', [24, 26, 24], [0, 179, 0], { base: '#4b7db4', win: '#2c5a8e', fh: 7, wh: 5.6, ww: 2.6, gap: 0.6 });
    b(t, 'crown', '#dfe4ea', [26, 2, 26], [0, 193, 0]);
    b(t, 'mech', GRAY, [14, 6, 14], [0, 197, 0]);
    b(t, 'antenna', LGRAY, [1, 22, 1], [0, 211, 0]);
    b(t, 'beacon', '#d8322a', [2, 2, 2], [0, 223, 0]);
  }
  function towerDark(t) {
    bld(t, 'tower', [34, 190, 28], [0, 95, 0], { base: '#33363b', win: '#7fa9cf', fh: 8, wh: 6.4, ww: 2, gap: 2, lit: 0.12 });
    b(t, 'lobby', '#c9a55a', [36, 4, 30], [0, 12, 0]);
    b(t, 'crown_1', '#d6b05a', [30, 6, 24], [0, 193, 0]);
    b(t, 'crown_2', '#c9a24a', [22, 8, 18], [0, 200, 0]);
    b(t, 'crown_3', '#d6b05a', [12, 10, 10], [0, 209, 0]);
    b(t, 'spire', '#e3c77a', [2, 24, 2], [0, 226, 0]);
  }
  function towerOffice(t) {
    bld(t, 'tower', [38, 120, 30], [0, 60, 0], { base: '#e8e6df', win: '#4a6a8a', fh: 9, wh: 5, ww: 4, gap: 2, bottom: 12, lit: 0.08 });
    b(t, 'entrance', GLASS, [16, 9, 0.6], [0, 4.5, 15.2]);
    b(t, 'canopy', GRAY, [20, 1, 5], [0, 10, 17]);
    b(t, 'parapet', '#d6d3cb', [39, 2, 31], [0, 121, 0]);
    b(t, 'hvac', GRAY, [10, 5, 8], [-8, 124.5, -4]);
    b(t, 'hvac_fan', DARK, [6, 0.4, 6], [-8, 127.2, -4]);
    b(t, 'water_tank', '#5a8fc8', [8, 8, 8], [10, 126, 5]);
    b(t, 'tank_lid', '#3d6fa8', [8.4, 1, 8.4], [10, 130.5, 5]);
  }
  function apartment(t, accent, floors = 15) {
    const FH = 7, W = 46, D = 13, H = floors * FH + 4;
    bld(t, 'slab', [W, H, D], [0, H / 2, 0], {
      base: '#f2efe6', win: '#3e5a75', sill: '#d7d2c4', fh: FH, wh: 4, ww: 3.6, gap: 1.6, bottom: 4, lit: 0.1,
      side: { ww: 2, gap: 3, fh: FH, wh: 3.6 }
    });
    b(t, 'pilotis', '#b9b4a8', [W + 0.4, 4, D + 0.4], [0, 2, 0]);
    b(t, 'crown', accent, [W + 1, 4, D + 1], [0, H + 2, 0]);
    [-10, 10].forEach(x => {
      b(t, 'machine_room', '#e3dfd3', [10, 6, 8], [x, H + 7, 0]);
      b(t, 'machine_cap', accent, [11, 1, 9], [x, H + 10.5, 0]);
    });
    pair(t, 'side_stripe', accent, [0.5, H * 0.55, 4.5], [W / 2 + 0.2, H * 0.68, -2.5], 'x');
    pair(t, 'side_stripe_2', accent, [0.5, H * 0.4, 2.2], [W / 2 + 0.2, H * 0.6, 2.8], 'x');
    [-15, 0, 15].forEach(x => b(t, 'entrance', GLASS, [4, 3, 0.4], [x, 1.5, D / 2 + 0.3]));
  }
  function shopBlock(t) {
    bld(t, 'body', [44, 40, 26], [0, 20, 0], { base: '#d9cdb8', win: '#3e5a75', fh: 10, wh: 6, ww: 5, gap: 2, bottom: 10, side: { ww: 4, gap: 3 } });
    b(t, 'parapet', '#c4b79e', [45, 2, 27], [0, 41, 0]);
    b(t, 'storefront', GLASS, [42, 7, 0.4], [0, 4, 13.2]);
    [-14.5, 0, 14.5].forEach(x => b(t, 'mullion', DARK, [0.8, 7, 0.6], [x + 7.2, 4, 13.3]));
    const signCols = [['#d8322a', '#ffffff'], ['#2f6fd1', '#ffffff'], ['#f7cc1e', '#1d1d1f'], ['#2fa35a', '#ffffff'], ['#f27a1a', '#ffffff'], ['#ffffff', '#d8322a']];
    [[-14.5, 9, 13, 3], [0, 9, 13, 3], [14.5, 9, 13, 3], [-12, 19.5, 18, 3.4], [11, 19.5, 16, 3.4], [-8, 29.5, 24, 3.4], [14, 29.5, 10, 3.4]].forEach(([x, y, w, h], i) => {
      const [bg, fg] = signCols[i % signCols.length];
      b(t, 'sign', bg, [w, h, 0.8], [x, y, 13.6], { pz: glyphs(fg) }, 2);
    });
    b(t, 'blade_sign', '#d8322a', [1, 22, 5], [22.6, 25, 10], { px: glyphs('#ffffff', 5, 1), nx: glyphs('#ffffff', 5, 1) }, 1);
    b(t, 'water_tank', '#4f8fd6', [6, 5, 6], [-14, 44.5, -6]);
    b(t, 'roof_door', '#c4b79e', [8, 6, 6], [12, 45, -6]);
  }
  function cafe(t) {
    bld(t, 'body', [26, 22, 20], [0, 11, 0], { base: '#b4573a', win: '#3e5a75', fh: 11, wh: 6, ww: 5, gap: 3, bottom: 11, sill: '#e2d6c2', side: { ww: 4, gap: 4 } });
    b(t, 'cornice', '#e2d6c2', [27, 1.4, 21], [0, 22.7, 0]);
    b(t, 'storefront', GLASS, [22, 7, 0.4], [-1, 4, 10.2]);
    b(t, 'door', '#6a4020', [4, 7, 0.5], [8, 4, 10.3]);
    const stripes = (g, w, h) => { for (let x = 0; x < w; x += 4) { g.fillStyle = 'rgba(255,255,255,0.95)'; g.fillRect(x, 0, 2, h); } };
    b(t, 'awning', '#2fa35a', [24, 1, 5], [0, 9.5, 12.5], { py: (g, w, h) => { g.fillStyle = 'rgba(255,255,255,0.95)'; for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 2, h); } }, 2);
    b(t, 'valance', '#2fa35a', [24, 1.6, 0.4], [0, 8.4, 15], { pz: stripes }, 2);
    b(t, 'sign', WHITE, [12, 2.6, 0.6], [0, 11.6, 10.4], { pz: glyphs('#2fa35a') }, 2);
    // (원본의 앞 인도 화분·테이블은 도시에선 덩어리처럼 보여서 뺌)
  }
  function convenience(t) {
    bld(t, 'body', [32, 13, 22], [0, 6.5, 0], { base: WHITE, blank: true });
    b(t, 'band_green', '#2fa35a', [32.4, 2, 22.4], [0, 11.2, 0]);
    b(t, 'band_blue', '#2f6fd1', [32.4, 1, 22.4], [0, 9.7, 0]);
    b(t, 'band_orange', '#f27a1a', [32.4, 0.6, 22.4], [0, 12.5, 0]);
    b(t, 'glass_front', GLASS, [26, 7, 0.4], [-2, 4.5, 11.2]);
    b(t, 'door', '#4a6a8a', [5, 7, 0.5], [8, 4.5, 11.3]);
    [-9, 0].forEach(x => b(t, 'mullion', LGRAY, [0.6, 7, 0.6], [x + 2.5, 4.5, 11.4]));
    b(t, 'ac_unit', LGRAY, [5, 3, 4], [-8, 14.5, -4]); b(t, 'ac_unit', LGRAY, [5, 3, 4], [2, 14.5, -4]);
    b(t, 'ice_box', '#3d8fe0', [5, 4, 3], [-12.5, 2, 13]);
  }
  function twinTowers(t) {
    const o = { base: '#c9ced4', win: '#45627f', fh: 7, wh: 5, ww: 2, gap: 1.2, lit: 0.05, litCol: '#bfe0f7' };
    [-16, 16].forEach(x => {
      bld(t, 'tower', [22, 170, 22], [x, 85, 0], o);
      b(t, 'top_1', '#dfe4ea', [16, 10, 16], [x, 175, 0]);
      b(t, 'top_2', '#c9ced4', [10, 8, 10], [x, 184, 0]);
      b(t, 'spire', LGRAY, [1.4, 26, 1.4], [x, 201, 0]);
    });
    bld(t, 'skybridge', [12, 8, 10], [0, 104, 0], { base: '#8d9196', win: '#45627f', fh: 8, wh: 4, ww: 2, gap: 1 });
    pair(t, 'brace', '#8d9196', [1, 12, 1], [3, 96, 3]);
  }
  function octTower(t) {
    const o = { base: '#3fa39a', win: '#1f6f6a', fh: 7, wh: 5.5, ww: 2.4, gap: 0.8, lit: 0.05, litCol: '#b8f0e6' };
    bld(t, 'core_x', [32, 160, 18], [0, 80, 0], o);
    bld(t, 'core_z', [18, 160, 32], [0, 80, 0], o);
    b(t, 'crown_x', '#e6efe9', [34, 3, 20], [0, 161.5, 0]);
    b(t, 'crown_z', '#e6efe9', [20, 3, 34], [0, 161.5, 0]);
    const H = (g, w, hh) => { g.fillStyle = '#f7cc1e'; g.fillRect(2, 2, w - 4, 1); g.fillRect(2, hh - 3, w - 4, 1); g.fillRect(2, 2, 1, hh - 4); g.fillRect(w - 3, 2, 1, hh - 4); g.fillStyle = '#fff'; g.fillRect(5, 5, 1, hh - 10); g.fillRect(w - 6, 5, 1, hh - 10); g.fillRect(5, Math.floor(hh / 2), w - 10, 1); };
    b(t, 'helipad', '#3a3d42', [16, 0.6, 16], [0, 163.3, 0], { py: H }, 1);
  }
  function zigTower(t) {
    const o = { base: '#e3d3b2', win: '#4a5f74', fh: 8, wh: 5, ww: 3, gap: 2, sill: '#cdbb94', lit: 0.06 };
    let y = 0;
    [[40, 40], [33, 36], [26, 32], [19, 26], [12, 18]].forEach(([s, hh], i) => {
      bld(t, 'tier_' + i, [s, hh, s], [0, y + hh / 2, 0], o);
      y += hh;
      b(t, 'band_' + i, '#2f8f8a', [s + 1, 1.6, s + 1], [0, y - 0.8, 0]);
    });
    b(t, 'mast', LGRAY, [1.2, 18, 1.2], [0, y + 9, 0]);
    b(t, 'mast_tip', '#d8322a', [2, 2, 2], [0, y + 18.5, 0]);
  }
  function hotel(t) {
    bld(t, 'slab', [44, 110, 20], [0, 55, 0], { base: '#e78a6e', win: '#3e5a75', sill: '#fbeee6', fh: 9, wh: 5.5, ww: 5, gap: 2, bottom: 14, lit: 0.12, side: { ww: 3, gap: 3 } });
    b(t, 'lobby', GLASS, [30, 10, 0.4], [0, 5, 10.2]);
    b(t, 'porte_cochere', '#f2efe6', [24, 1.4, 10], [0, 12, 15]);
    pair(t, 'cochere_post', '#f2efe6', [1.2, 11, 1.2], [11, 5.5, 19.4], 'x');
    b(t, 'roof_deck', '#d9d4c8', [45, 1.6, 21], [0, 110.8, 0]);
    b(t, 'pool_rim', WHITE, [22, 1.6, 12], [-8, 112.4, 0]);
    b(t, 'pool', '#4fc3e8', [20, 1.8, 10], [-8, 112.6, 0]);
    b(t, 'roof_sign', '#c7357a', [20, 8, 1], [10, 117, -6], { pz: glyphs('#ffffff', 1, 2) }, 2);
    pair(t, 'sign_leg', DARK, [1, 4, 1], [16, 112, -6], 'z');
  }
  function officetel(t) {
    bld(t, 'podium', [50, 20, 36], [0, 10, 0], { base: '#3a3d42', win: '#6f93b8', fh: 10, wh: 7, ww: 7, gap: 1.2, lit: 0.2 });
    [['#2f6fd1', -15], ['#f27a1a', 0], ['#2fa35a', 15]].forEach(([c, x]) => b(t, 'sign', c, [12, 3, 0.8], [x, 9, 18.4], { pz: glyphs('#ffffff') }, 2));
    bld(t, 'tower', [36, 90, 24], [0, 65, -4], { base: '#d8dde3', win: '#2f4a63', fh: 8, wh: 6.6, ww: 3, gap: 1, lit: 0.08 });
    pair(t, 'fin', '#9aa3ad', [2, 92, 2], [18.6, 65, 8.6], 'x');
    b(t, 'roof_frame', '#9aa3ad', [36, 4, 24], [0, 112, -4]);
  }
  function hospital(t) {
    bld(t, 'main', [56, 50, 26], [0, 25, 0], { base: '#f4f4f1', win: '#4f7fa8', fh: 10, wh: 5.5, ww: 6, gap: 2, bottom: 10, lit: 0.08 });
    bld(t, 'wing', [22, 30, 30], [-30, 15, 4], { base: '#e6eaed', win: '#4f7fa8', fh: 10, wh: 5.5, ww: 5, gap: 2.4 });
    b(t, 'lobby', GLASS, [26, 8, 0.4], [6, 4, 13.2]);
    b(t, 'cross_panel', WHITE, [12, 12, 0.6], [16, 42, 13.3]);
    b(t, 'cross_v', '#d8322a', [3, 9, 0.8], [16, 42, 13.6]);
    b(t, 'cross_h', '#d8322a', [9, 3, 0.8], [16, 42, 13.6]);
    b(t, 'er_canopy', '#d8322a', [16, 1.2, 8], [-30, 9, 23]);
    pair(t, 'er_post', '#f4f4f1', [1, 8.4, 1], [7, 4.2, 26.4], 'x');
    t.children.slice(-2).forEach(m => m.position.x += -30 * P);
    b(t, 'er_sign', '#d8322a', [10, 2, 0.6], [-30, 11.4, 19.4], { pz: glyphs('#ffffff') }, 2);
    b(t, 'roof_unit', LGRAY, [12, 5, 10], [10, 52.5, -4]);
  }
  function school(t) {
    bld(t, 'main', [80, 30, 18], [0, 15, 0], { base: '#efe3c4', win: '#4a6a8a', sill: '#d9c9a2', fh: 10, wh: 6, ww: 5, gap: 3 });
    b(t, 'roof_trim', '#3f8f5a', [81, 1.6, 19], [0, 30.8, 0]);
    bld(t, 'clock_tower', [14, 44, 14], [0, 22, 4], { base: '#efe3c4', blank: true });
    b(t, 'tower_cap', '#3f8f5a', [16, 2, 16], [0, 45, 4]);
    b(t, 'tower_top', '#3f8f5a', [10, 3, 10], [0, 47.5, 4]);
    const clock = (g, w, h) => { g.fillStyle = '#1d1d1f'; const c = Math.floor(w / 2); g.fillRect(c, 2, 1, c - 1); g.fillRect(c, c, c - 2, 1); g.fillRect(0, 0, w, 1); g.fillRect(0, h - 1, w, 1); g.fillRect(0, 0, 1, h); g.fillRect(w - 1, 0, 1, h); };
    b(t, 'clock', WHITE, [7, 7, 0.4], [0, 36, 11.2], { pz: clock }, 2);
    b(t, 'entrance', GLASS, [8, 7, 0.4], [0, 3.5, 11.2]);
    b(t, 'flag_pole', LGRAY, [0.8, 30, 0.8], [-30, 15, 16]);
    b(t, 'flag', '#2f6fd1', [6, 4, 0.4], [-26.8, 27.8, 16]);
  }
  function villa(t) {
    b(t, 'parking_floor', '#5d636a', [30, 0.6, 20], [0, 0.3, 0]);
    [[-14, -9], [14, -9], [-14, 9], [14, 9], [0, 9]].forEach(([x, z]) => b(t, 'pilotis', '#d9cdb8', [2, 10, 2], [x, 5, z]));
    bld(t, 'upper', [30, 30, 20], [0, 25, 0], { base: '#a5503a', win: '#3e5a75', sill: '#e2d6c2', fh: 10, wh: 5.5, ww: 5, gap: 3, side: { ww: 3, gap: 4 } });
    b(t, 'rooftop_room', '#e2d6c2', [12, 7, 10], [-6, 43.5, -3]);
    b(t, 'rooftop_roof', '#2fa35a', [13, 1, 11], [-6, 47.5, -3]);
    b(t, 'water_tank', '#4f8fd6', [5, 5, 5], [8, 42.5, -4]);
    b(t, 'parked_car', '#d8322a', [8, 4, 6], [-6, 2.6, 4]);
    b(t, 'parked_car', '#3d8fe0', [8, 4, 6], [6, 2.6, 4]);
  }
  function fireStation(t) {
    bld(t, 'body', [44, 24, 24], [0, 12, 0], { base: '#ece8dd', win: '#3e5a75', fh: 12, wh: 6, ww: 6, gap: 3, bottom: 12 });
    b(t, 'band', '#d8322a', [44.4, 2, 24.4], [0, 12.6, 0]);
    const door = (g, w, h) => { g.fillStyle = 'rgba(255,255,255,0.85)'; for (let y = 2; y < h; y += 3) g.fillRect(0, y, w, 1); };
    [-13, 0, 13].forEach(x => b(t, 'garage_door', '#d8322a', [10, 10, 0.4], [x, 5.2, 12.2], { pz: door }, 2));
    bld(t, 'hose_tower', [9, 42, 9], [-20, 21, -6], { base: '#c43a2e', win: '#3e5a75', fh: 10, wh: 4, ww: 2, gap: 3 });
    b(t, 'tower_cap', '#ece8dd', [10, 2, 10], [-20, 43, -6]);
    b(t, 'siren', '#f7cc1e', [3, 2, 3], [-20, 45, -6]);
    b(t, 'sign', '#d8322a', [14, 3, 0.6], [6, 19.5, 12.3], { pz: glyphs('#ffffff') }, 2);
  }
  function parking(t) {
    const cols = ['#d8322a', '#f7cc1e', '#3d8fe0', '#f2f1ec', '#2fa35a', '#3a3d42'];
    [0, 8, 16, 24].forEach((y, l) => {
      b(t, 'deck', '#a8acb0', [44, 1.4, 30], [0, y + 0.7, 0]);
      if (l) { pair(t, 'parapet', '#d0d4d8', [44, 2.4, 0.8], [0, y + 2.6, 14.6]); pair(t, 'stripe', '#f7cc1e', [44.1, 0.5, 0.9], [0, y + 3.3, 14.6]); }
      [-14, 0, 14].forEach((x, i) => { if (rnd() < 0.7) b(t, 'car', cols[(l * 3 + i) % cols.length], [8, 3.4, 5], [x, y + 3.1, -6]); });
    });
    b(t, 'roof_deck', '#a8acb0', [44, 1.4, 30], [0, 32.7, 0]);
    [-21, 0, 21].forEach(x => pair(t, 'column', '#d0d4d8', [2, 32, 2], [x, 16, 14], 'z'));
    b(t, 'sign_P', '#2f6fd1', [6, 6, 0.6], [16, 38, 14], { pz: (g) => { g.fillStyle = '#fff'; g.fillRect(4, 2, 2, 8); g.fillRect(6, 2, 2, 1); g.fillRect(8, 3, 1, 2); g.fillRect(6, 5, 2, 1); } }, 2);
    b(t, 'sign_pole', GRAY, [0.8, 5, 0.8], [16, 34.5, 14]);
  }
  function gasStation(t) {
    b(t, 'apron', '#c3c8cf', [40, 0.4, 40], [0, 0.2, 0]);
    b(t, 'canopy', WHITE, [34, 2, 22], [0, 16, 6]);
    b(t, 'canopy_band', '#d8322a', [34.4, 1.2, 22.4], [0, 15.4, 6]);
    [[-12, -1], [12, -1], [-12, 13], [12, 13]].forEach(([x, z]) => b(t, 'column', WHITE, [1.6, 15, 1.6], [x, 7.5, z]));
    [-8, 8].forEach(x => {
      b(t, 'island', '#8d9196', [8, 1, 4], [x, 0.9, 6]);
      b(t, 'pump', '#d8322a', [3, 6, 2.4], [x, 4.4, 6]);
      b(t, 'pump_screen', '#2f4a63', [2, 1.4, 0.3], [x, 5.8, 7.3]);
      b(t, 'pump_top', WHITE, [3.2, 1, 2.6], [x, 7.9, 6]);
    });
    bld(t, 'kiosk', [18, 10, 10], [0, 5, -14], { base: WHITE, blank: true });
    b(t, 'kiosk_glass', GLASS, [14, 6, 0.4], [0, 4, -8.8]);
    b(t, 'kiosk_band', '#d8322a', [18.4, 1.4, 10.4], [0, 9, -14]);
    b(t, 'pylon', WHITE, [6, 20, 1.6], [17, 10, 17]);
    b(t, 'pylon_top', '#d8322a', [6.4, 5, 2], [17, 18, 17]);
    b(t, 'pylon_price', '#1d1d1f', [4.6, 8, 1.8], [17, 10, 17], { pz: glyphs('#f7cc1e', 3, 1) }, 2);
  }
  function house(t, body, roof) {
    bld(t, 'body', [20, 10, 16], [0, 5, 0], { base: body, blank: true });
    for (let i = 0; i < 5; i++) b(t, 'roof_' + i, roof, [22, 1.8, 18 - i * 3.6], [0, 10.9 + i * 1.8, 0]);
    b(t, 'chimney', '#8b5a2f', [2.4, 6, 2.4], [6, 17, -3]);
    b(t, 'door', '#6a4020', [3, 6, 0.4], [-4, 3, 8.2]);
    pair(t, 'window', '#4a6a8a', [3.4, 3, 0.4], [4, 5.6, 8.2], 'z');
    t.children.slice(-1)[0].position.z = -8.2 * P;
    b(t, 'window_r', '#4a6a8a', [3.4, 3, 0.4], [-4, 5.6, -8.2]);
    b(t, 'step', LGRAY, [5, 0.8, 2], [-4, 0.4, 9]);
  }

  // 굽기: 면 캔버스를 아틀라스 한 장에 선반식으로 모으고(가장자리 2px 번짐 방지 여백), 상자들을 지오메트리 하나로
  function bake(fn, sc = 1) {
    const BS2 = BS * sc;
    const t = { children: [] }; fn(t);
    const PAD = 2, AW = 512, tiles = [];
    let x = 0, y = 0, rowH = 0;
    for (const m of t.children) for (const [c] of m.faces) {
      const w = c.width + PAD * 2, h = c.height + PAD * 2;
      if (x + w > AW) { x = 0; y += rowH; rowH = 0; }
      tiles.push([x + PAD, y + PAD]); x += w; rowH = Math.max(rowH, h);
    }
    const AH = y + rowH;
    const atlas = document.createElement('canvas'); atlas.width = AW; atlas.height = AH;
    const g = atlas.getContext('2d'); g.imageSmoothingEnabled = false;
    let ti = 0;
    const pos = [], nor = [], uv = [], idx = [];
    for (const m of t.children) {
      const [w, h, d] = m.size, bx = new THREE.BoxGeometry(w * BS2, h * BS2, d * BS2);
      bx.translate(m.position.x / P * BS2, m.position.y / P * BS2, m.position.z / P * BS2);
      const U = bx.attributes.uv.array, off = pos.length / 3;
      m.faces.forEach(([c, col], f) => {
        const [tx, ty] = tiles[ti++], cw = c.width, ch = c.height;
        for (const [dx, dy] of [[-PAD, -PAD], [PAD, -PAD], [-PAD, PAD], [PAD, PAD], [0, -PAD], [0, PAD], [-PAD, 0], [PAD, 0], [0, 0]]) g.drawImage(c, tx + dx, ty + dy);
        if (col.toLowerCase() !== '#ffffff') {                  // 원본 재질 색 × 텍스처
          g.globalCompositeOperation = 'multiply'; g.fillStyle = col; g.fillRect(tx - PAD, ty - PAD, cw + PAD * 2, ch + PAD * 2);
          g.globalCompositeOperation = 'source-over';
        }
        for (let v = f * 4; v < f * 4 + 4; v++) {
          const u0 = U[v * 2], v0 = U[v * 2 + 1];
          U[v * 2] = (tx + u0 * cw) / AW; U[v * 2 + 1] = 1 - (ty + (1 - v0) * ch) / AH;
        }
      });
      pos.push(...bx.attributes.position.array); nor.push(...bx.attributes.normal.array); uv.push(...U);
      for (const k of bx.index.array) idx.push(k + off);
      bx.dispose();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeBoundingBox(); geo.userData.keep = true;
    const tex = new THREE.CanvasTexture(atlas);
    tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearMipmapNearestFilter; tex.anisotropy = 4; PERSIST.add(tex);
    const bb = geo.boundingBox;
    return { geo, mat: new THREE.MeshLambertMaterial({ map: tex }), w: bb.max.x - bb.min.x, d: bb.max.z - bb.min.z, h: bb.max.y,
             cx: (bb.max.x + bb.min.x) / 2, cz: (bb.max.z + bb.min.z) / 2 };
  }
  const KINDS = {
    towerGlass, towerDark, towerOffice, twinTowers, octTower, zigTower, hotel, officetel,
    apt15b: t => apartment(t, '#3d8fe0', 15), apt13o: t => apartment(t, '#f27a1a', 13), apt11g: t => apartment(t, '#2fa35a', 11),
    apt9r: t => apartment(t, '#d8322a', 9), apt9b: t => apartment(t, '#3d8fe0', 9),
    shopBlock, cafe, convenience, villa, fireStation, parking, gasStation, hospital, school,
    houseB: t => house(t, '#f2efe6', '#3a5a8a'), houseR: t => house(t, '#efe3c4', '#a5503a'),
  };
  // 종류별 크기 비율: 원본은 집·카페가 주유소만큼 커서, 작은 건물은 줄임
  const KSCALE = { houseB: 0.55, houseR: 0.55, cafe: 0.8, convenience: 0.85, villa: 0.9 };
  const cache = {};
  const get = k => cache[k] || (cache[k] = bake(KINDS[k], KSCALE[k] || 1));
  // 비중: front = 코스에 붙은 블록(높이 36m 이하만), inner = 안쪽 블록
  const WEIGHTS = {
    front: [['shopBlock', 20], ['cafe', 12], ['convenience', 11], ['villa', 11], ['apt9r', 6], ['apt9b', 6], ['parking', 6],
            ['gasStation', 4], ['fireStation', 3], ['houseB', 3], ['houseR', 3], ['school', 3], ['hospital', 3]],
    inner: [['towerGlass', 6], ['towerDark', 5], ['towerOffice', 7], ['twinTowers', 4], ['octTower', 4], ['zigTower', 5],
            ['hotel', 5], ['officetel', 7], ['apt15b', 11], ['apt13o', 9], ['apt11g', 8], ['shopBlock', 8], ['villa', 4],
            ['hospital', 3], ['school', 2], ['parking', 2]],
  };
  return { get, WEIGHTS };
})();
/* ---------- 공원 에셋: Voxel City Park 23종 ----------
 * 원본 함수가 만드는 three.js 객체(그룹·회전·크기·숨김 포함)를 그대로 만든 뒤,
 * 보이는 상자들을 지오메트리 1개 + 면 텍스처 아틀라스 1장으로 굽는다 (종류당 InstancedMesh 1개).
 * 크기: 원본 1칸(5cm) → 도시 PK m. 건물(0.45m/칸)보다 작게 잡아 벤치·놀이기구가 건물만 해지지 않게. */
const PARK = (() => {
  const P = 0.05, PK = 0.18, rnd = Math.random;
  const nearest = t => { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; return t; };
  function faceTex(w, h, paint) {
    w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
      let v = 0.89 + rnd() * 0.11;
      if (y === h - 1 && h > 2) v *= 0.93;
      const n = Math.round(v * 255);
      g.fillStyle = `rgb(${n},${n},${n})`; g.fillRect(x, y, 1, 1);
    }
    if (paint) paint(g, w, h);
    return nearest(new THREE.CanvasTexture(c));
  }
  function box(name, matName, color, [w, h, d], [x, y, z], parent, paints = {}, res = 1) {
    const dims = { px: [d, h], nx: [d, h], py: [w, d], ny: [w, d], pz: [w, h], nz: [w, h] };
    const mats = ['px', 'nx', 'py', 'ny', 'pz', 'nz'].map(f => {
      const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0,
        map: faceTex(Math.min(32, dims[f][0]) * res, Math.min(32, dims[f][1]) * res, paints[f]) });
      m.name = matName; return m;
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w * P, h * P, d * P), mats);
    mesh.name = name; mesh.position.set(x * P, y * P, z * P);
    parent.add(mesh); return mesh;
  }
  const grp = (name, [x, y, z], parent) => { const g = new THREE.Group(); g.name = name; g.position.set(x * P, y * P, z * P); parent.add(g); return g; };
  let cnt = 0;
  const b = (t, n, col, s, p, paints, res) => box(`${t.name}_${n}_${cnt++}`, `${t.name}_${n}`, col, s, p, t, paints, res);
  const pair = (t, n, col, s, [x, y, z], axis = 'z') => [1, -1].forEach(k => b(t, n, col, s, axis === 'z' ? [x, y, k * z] : [k * x, y, z]));

  const geoC = {}, matC = {};
  const getGeo = s => geoC[s] ??= new THREE.BoxGeometry(s * P, s * P, s * P);
  const getMat = (col, name) => matC[col] ??= Object.assign(new THREE.MeshStandardMaterial({ color: col, roughness: 0.9, metalness: 0, map: faceTex(4, 4) }), { name });
  function cloud(t, n, cells, cell, palette, [ox, oy, oz]) {
    const g = grp(`${t.name}_${n}`, [ox, oy, oz], t);
    const set = new Set(cells.map(c => c.join(',')));
    const N = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    cells.forEach(([i, j, k]) => {
      if (N.every(([a, bb, c]) => set.has(`${i+a},${j+bb},${k+c}`))) return;
      const [col, mn] = palette[Math.floor(rnd() * palette.length)];
      const m = new THREE.Mesh(getGeo(cell), getMat(col, mn));
      m.name = `${g.name}_${cnt++}`; m.position.set(i * cell * P, j * cell * P, k * cell * P); g.add(m);
    });
  }
  function blob(rx, ry, rz, rough = 0.3) {
    const c = [];
    for (let i = -Math.ceil(rx); i <= Math.ceil(rx); i++) for (let j = -Math.ceil(ry); j <= Math.ceil(ry); j++) for (let k = -Math.ceil(rz); k <= Math.ceil(rz); k++) {
      const v = (i / rx) ** 2 + (j / ry) ** 2 + (k / rz) ** 2;
      if (v <= 1 && !(v > 0.7 && rnd() < rough)) c.push([i, j, k]);
    }
    return c;
  }

  const GRAY = '#8d9196', LGRAY = '#c3c8cf', DARK = '#2b2b2e', WHITE = '#f2f1ec', WOOD = '#a7703c', WOODD = '#7a4e2a', BARK = '#7a4e2a', STONE = '#b6b2a8', WATER = '#4fb3e8', WATERL = '#8fd3f4', HEAD = '#fbf6dc';
  const LEAF = [['#4cae3c', 'leaf_green'], ['#3f9a33', 'leaf_green_mid'], ['#5cc046', 'leaf_green_light']];
  const CHERRY = [['#f6b6cf', 'cherry_pink'], ['#f39ac0', 'cherry_mid'], ['#fbd3e2', 'cherry_light']];
  const HEDGE = [['#3f9a33', 'hedge_green'], ['#368a2c', 'hedge_dark'], ['#4cae3c', 'hedge_light']];

  /* ---------- greenery ---------- */
  function roundTree(t) {
    b(t, 'trunk', BARK, [3, 16, 3], [0, 8, 0]);
    cloud(t, 'canopy', blob(4, 3.4, 4), 3, LEAF, [0, 24, 0]);
  }
  function poplar(t) {
    b(t, 'trunk', BARK, [2.4, 10, 2.4], [0, 5, 0]);
    cloud(t, 'canopy', blob(2.2, 6, 2.2, 0.2), 3, [['#3f9a33', 'poplar_green'], ['#2f7a3a', 'poplar_dark'], ['#4cae3c', 'poplar_light']], [0, 26, 0]);
  }
  function cherry(t) {
    b(t, 'trunk', '#5f3b1f', [3, 13, 3], [0, 6.5, 0]);
    b(t, 'branch_L', '#5f3b1f', [6, 2, 2], [-3, 12, 0]);
    b(t, 'branch_R', '#5f3b1f', [2, 2, 6], [0, 14, 3]);
    cloud(t, 'canopy', blob(5, 3, 4.6, 0.4), 3, CHERRY, [0, 22, 0]);
    for (let i = 0; i < 10; i++) { const a = rnd() * 6.28, d = 6 + rnd() * 10; b(t, 'petal', CHERRY[i % 3][0], [1.4, 0.3, 1.4], [Math.cos(a) * d, 0.15, Math.sin(a) * d]); }
  }
  function bush(t) { cloud(t, 'bush', blob(2.6, 1.6, 2.2, 0.25), 2.5, HEDGE, [0, 4, 0]); }
  function hedge(t) {
    b(t, 'hedge', '#3f9a33', [30, 6, 5], [0, 3, 0]);
    b(t, 'hedge_top', '#4cae3c', [29, 0.8, 4.4], [0, 6.4, 0]);
  }
  function flowerBed(t) {
    b(t, 'border', STONE, [22, 2.4, 12], [0, 1.2, 0]);
    b(t, 'soil', '#6a4020', [20, 2.6, 10], [0, 1.3, 0]);
    const cols = ['#e0382a', '#f7cc1e', '#f39ac0', '#ffffff', '#b06ad8', '#f27a1a'];
    for (let i = -4; i <= 4; i++) for (let k = -1; k <= 1; k++) {
      const x = i * 2.1, z = k * 2.8, hh = 1.6 + rnd() * 1.6;
      b(t, 'stem', '#3f9a33', [0.6, hh, 0.6], [x, 2.6 + hh / 2, z]);
      b(t, 'flower', cols[Math.floor(rnd() * cols.length)], [1.6, 1.2, 1.6], [x, 2.6 + hh + 0.6, z]);
    }
  }
  function grassTile(t) {
    b(t, 'grass', '#5cb84a', [60, 1, 60], [0, 0.5, 0]);
    b(t, 'path_x', '#d9cdb0', [60, 1.2, 8], [0, 0.6, 0]);
    b(t, 'path_z', '#d9cdb0', [8, 1.2, 60], [0, 0.6, 0]);
    b(t, 'plaza', '#cbbd9c', [16, 1.3, 16], [0, 0.65, 0]);
    for (let i = 0; i < 18; i++) b(t, 'tuft', rnd() < 0.5 ? '#4cae3c' : '#6cc456', [1.4, 0.8, 1.4], [(rnd() - 0.5) * 56, 1.4, (rnd() - 0.5) * 56]);
  }

  /* ---------- water ---------- */
  function fountain(t) {
    b(t, 'basin_wall', STONE, [28, 3, 28], [0, 1.5, 0]);
    b(t, 'basin_wall_2', STONE, [22, 3, 32], [0, 1.5, 0]);
    b(t, 'basin_wall_3', STONE, [32, 3, 22], [0, 1.5, 0]);
    b(t, 'water', WATER, [26, 2.8, 26], [0, 1.6, 0]);
    b(t, 'water_2', WATER, [20, 2.8, 30], [0, 1.6, 0]);
    b(t, 'water_3', WATER, [30, 2.8, 20], [0, 1.6, 0]);
    b(t, 'pillar', STONE, [4, 9, 4], [0, 4.5, 0]);
    b(t, 'bowl', STONE, [12, 1.6, 12], [0, 9.8, 0]);
    b(t, 'bowl_water', WATER, [10, 1.7, 10], [0, 9.9, 0]);
    b(t, 'pillar_top', STONE, [2.4, 5, 2.4], [0, 13, 0]);
    b(t, 'top_bowl', STONE, [6, 1.2, 6], [0, 15.8, 0]);
    b(t, 'jet', WATERL, [1.4, 5, 1.4], [0, 19, 0]);
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, z]) => {
      b(t, 'spray', WATERL, [1, 1, 1], [x * 2, 21, z * 2]);
      b(t, 'drip', WATERL, [1, 4, 1], [x * 5.5, 7.8, z * 5.5]);
    });
  }
  function pond(t) {
    const cells = [];
    for (let i = -8; i <= 8; i++) for (let k = -5; k <= 5; k++) if ((i / 8.4) ** 2 + (k / 5.4) ** 2 <= 1) cells.push([i, k]);
    const set = new Set(cells.map(c => c.join(',')));
    cells.forEach(([i, k]) => b(t, 'water', (i + k) % 3 ? WATER : '#45a6dc', [3, 1, 3], [i * 3, 0.4, k * 3]));
    cells.forEach(([i, k]) => [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a, c]) => {
      if (!set.has(`${i+a},${k+c}`)) b(t, 'edge', rnd() < 0.5 ? STONE : '#9c988e', [3, 1.6 + rnd(), 3], [(i + a) * 3, 0.9, (k + c) * 3]);
    }));
    [[-12, -4], [-6, 6], [9, -3], [14, 5]].forEach(([x, z]) => { b(t, 'lily', '#3f9a33', [2.6, 0.4, 2.6], [x, 1.1, z]); });
    b(t, 'lily_flower', '#f6b6cf', [1, 1, 1], [-6, 1.6, 6]);
    // wooden bridge across
    b(t, 'bridge', WOOD, [8, 1, 22], [4, 3.4, 0]);
    [-1, 1].forEach(s => { b(t, 'bridge_step', WOOD, [8, 1, 3], [4, 2, s * 12.5]); });
    pair(t, 'bridge_rail', WOODD, [0.8, 0.8, 22], [7.6, 6.6, 0], 'x'); t.children.slice(-2).forEach((m, i) => m.position.x = (i ? 0.4 : 7.6) * P);
    for (let z = -10; z <= 10; z += 5) [0.4, 7.6].forEach(x => b(t, 'bridge_post', WOODD, [0.8, 3.4, 0.8], [x, 5.2, z]));
    b(t, 'duck', '#f7cc1e', [2, 1.6, 1.4], [-10, 1.6, 2]); b(t, 'duck_head', '#46b23c', [1, 1, 1], [-9, 2.8, 2]); b(t, 'duck_beak', '#f2861a', [0.8, 0.4, 0.6], [-8.2, 2.6, 2]);
  }

  /* ---------- playground ---------- */
  function slide(t) {
    pair(t, 'post', '#3d8fe0', [1.2, 14, 1.2], [-4, 7, 3.4]); pair(t, 'post_b', '#3d8fe0', [1.2, 14, 1.2], [-11, 7, 3.4]);
    b(t, 'deck', '#f7cc1e', [8, 1, 8], [-7.5, 9.5, 0]);
    b(t, 'roof', '#e0382a', [10, 1.2, 10], [-7.5, 15, 0]);
    b(t, 'roof_top', '#e0382a', [6, 1.2, 6], [-7.5, 16.2, 0]);
    pair(t, 'guard', '#f7cc1e', [8, 3, 0.6], [-7.5, 11.5, 3.7]);
    for (let i = 0; i < 6; i++) b(t, 'slide', '#2fa35a', [3, 1, 6], [-1.5 + i * 2.4, 9 - i * 1.6, 0]);
    pair(t, 'slide_lip', '#26874a', [14.6, 1.4, 0.6], [4.5, 0, 3.1]); t.children.slice(-2).forEach(m => m.visible = false);
    for (let i = 0; i < 6; i++) pair(t, 'slide_side', '#26874a', [2.6, 1.2, 0.5], [-1.5 + i * 2.4, 10 - i * 1.6, 3.2]);
    for (let i = 0; i < 5; i++) b(t, 'ladder_rung', '#f7cc1e', [0.6, 0.6, 5], [-12.8, 1.8 + i * 1.8, 0]);
    pair(t, 'ladder_rail', '#3d8fe0', [0.8, 10, 0.8], [-12.8, 5, 2.6]);
  }
  function swings(t) {
    const F = '#e0382a';
    pair(t, 'leg_a', F, [1.2, 16, 1.2], [12, 8, 3], 'z'); pair(t, 'leg_b', F, [1.2, 16, 1.2], [-12, 8, 3], 'z');
    b(t, 'beam', F, [26, 1.4, 1.4], [0, 16.4, 0]);
    [-5, 5].forEach((x, i) => {
      pair(t, 'chain', GRAY, [0.4, 11, 0.4], [x, 10.4, 1.4]);
      b(t, 'seat', i ? '#3d8fe0' : '#f7cc1e', [4, 0.8, 3.4], [x, 4.6, 0]);
    });
  }
  function seesaw(t) {
    b(t, 'pivot', GRAY, [2.4, 4, 2.4], [0, 2, 0]);
    const g = grp('seesaw_plank', [0, 4.4, 0], t); g.rotation.z = 0.2;
    box('plank', 'seesaw_plank', '#f27a1a', [24, 1, 3], [0, 0, 0], g);
    [-10, 10].forEach(x => { box(`seat_${x}`, 'seesaw_seat', '#f7cc1e', [3, 1, 3.4], [x, 1, 0], g); box(`handle_${x}`, 'seesaw_handle', '#3d8fe0', [0.6, 3, 3], [x + (x > 0 ? -2.4 : 2.4), 2, 0], g); });
  }
  function sandbox(t) {
    [[0, 9.2, 20, 1.6], [0, -9.2, 20, 1.6]].forEach(([x, z, w, d]) => b(t, 'frame', WOOD, [w, 2, d], [x, 1, z]));
    pair(t, 'frame_side', WOOD, [1.6, 2, 17], [9.2, 1, 0], 'x');
    b(t, 'sand', '#ecd59a', [17, 1.4, 17], [0, 0.9, 0]);
    b(t, 'bucket', '#e0382a', [2, 2, 2], [-3, 2.6, 2]); b(t, 'shovel', '#3d8fe0', [3, 0.4, 1], [3, 1.8, -3]);
    b(t, 'castle', '#dcc386', [4, 2.4, 4], [3, 2.8, 3]); b(t, 'castle_top', '#dcc386', [2, 1.6, 2], [3, 4.8, 3]);
  }
  function jungleGym(t) {
    const cols = ['#e0382a', '#f7cc1e', '#3d8fe0', '#2fa35a'];
    for (let i = 0; i <= 3; i++) for (let k = 0; k <= 2; k++) b(t, 'post', cols[(i + k) % 4], [0.8, 12, 0.8], [-9 + i * 6, 6, -6 + k * 6]);
    [4, 8, 12].forEach(y => {
      for (let k = 0; k <= 2; k++) b(t, 'bar_x', GRAY, [18.8, 0.6, 0.6], [0, y, -6 + k * 6]);
      for (let i = 0; i <= 3; i++) b(t, 'bar_z', GRAY, [0.6, 0.6, 12.8], [-9 + i * 6, y, 0]);
    });
  }

  /* ---------- structures ---------- */
  function pavilion(t) {
    const W = '#6a3a22', R = '#3a3d42', RT = '#4a4e54', C = '#c43a2e';
    b(t, 'platform', STONE, [26, 2, 22], [0, 1, 0]);
    b(t, 'floor', WOOD, [22, 1.4, 18], [0, 2.7, 0]);
    [[-9, -7], [9, -7], [-9, 7], [9, 7]].forEach(([x, z]) => b(t, 'pillar', C, [1.6, 12, 1.6], [x, 9.4, z]));
    pair(t, 'beam_x', '#2f8a5a', [20, 1.4, 1.4], [0, 15.4, 7]); pair(t, 'beam_z', '#2f8a5a', [1.4, 1.4, 16], [9, 15.4, 0], 'x');
    pair(t, 'rail', W, [18, 0.8, 0.8], [0, 6, 7]); pair(t, 'rail_z', W, [0.8, 0.8, 14], [9, 6, 0], 'x');
    [[30, 26, 16.8], [26, 22, 18], [21, 17, 19.2], [15, 11, 20.4], [8, 5, 21.6]].forEach(([w, d, y], i) => b(t, 'roof_' + i, i % 2 ? RT : R, [w, 1.2, d], [0, y, 0]));
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => b(t, 'eave_tip', R, [2, 1.2, 2], [sx * 15.4, 17.6, sz * 13.4]));
    b(t, 'ridge', R, [10, 1, 1.6], [0, 22.7, 0]);
    [[-14, 0], [14, 0]].forEach(([x]) => b(t, 'step', STONE, [4, 1, 6], [x, 0.5, 0]));
  }
  function bench(t) {
    pair(t, 'leg', DARK, [1, 3.2, 3.6], [6, 1.6, 0], 'x');
    [-1, 0, 1].forEach(k => b(t, 'slat', WOOD, [15, 0.6, 1.1], [0, 3.4, k * 1.3]));
    pair(t, 'back_post', DARK, [1, 4, 0.8], [6, 5.6, -1.8], 'x');
    [5, 6.6].forEach(y => b(t, 'back_slat', WOOD, [15, 1, 0.6], [0, y, -2]));
    pair(t, 'arm', DARK, [0.8, 0.6, 3.4], [6.6, 5.2, 0], 'x');
  }
  function picnicTable(t) {
    b(t, 'top', WOOD, [16, 1, 8], [0, 7, 0]);
    pair(t, 'seat', WOODD, [16, 0.8, 3], [0, 4, 6.4]);
    [-6, 6].forEach(x => { b(t, 'leg', WOODD, [1, 7, 12], [x, 3.5, 0]); });
    t.children.filter(m => m.name.includes('_leg_')).forEach(m => { m.scale.z = 0.12; });
    [-6, 6].forEach(x => pair(t, 'leg_foot', WOODD, [1, 6.6, 1], [x, 3.3, 3.2]));
    b(t, 'umbrella_pole', WHITE, [0.6, 14, 0.6], [0, 11, 0]);
    [[11, 17.4], [7, 18.4], [3, 19.4]].forEach(([s, y], i) => b(t, 'umbrella_' + i, i % 2 ? WHITE : '#e0382a', [s, 1, s], [0, y, 0]));
  }
  function trashBin(t) {
    b(t, 'bin', '#2fa35a', [4, 6, 4], [-2.6, 3, 0]);
    b(t, 'bin_lid', '#26874a', [4.4, 0.8, 4.4], [-2.6, 6.4, 0]);
    b(t, 'bin_rec', '#3d8fe0', [4, 6, 4], [2.6, 3, 0]);
    b(t, 'bin_rec_lid', '#2f74bf', [4.4, 0.8, 4.4], [2.6, 6.4, 0]);
    [-2.6, 2.6].forEach(x => b(t, 'slot', DARK, [2.4, 0.6, 0.3], [x, 5.4, 2.1]));
  }
  function drinkingFountain(t) {
    b(t, 'base', STONE, [4, 1, 4], [0, 0.5, 0]);
    b(t, 'column', '#9aa0a6', [2.4, 7, 2.4], [0, 4.5, 0]);
    b(t, 'bowl', LGRAY, [4.4, 1.2, 4.4], [0, 8.6, 0]);
    b(t, 'water', WATERL, [3, 0.4, 3], [0, 9.3, 0]);
    b(t, 'spout', GRAY, [0.6, 1.4, 0.6], [0, 9.8, -1]);
  }
  function parkLamp(t) {
    b(t, 'base', DARK, [2.6, 2, 2.6], [0, 1, 0]);
    b(t, 'pole', '#3a3d42', [1, 18, 1], [0, 10, 0]);
    b(t, 'cage', '#3a3d42', [3.4, 0.6, 3.4], [0, 19.3, 0]);
    b(t, 'globe', HEAD, [2.8, 3.4, 2.8], [0, 21.3, 0]);
    b(t, 'cap', '#3a3d42', [3.6, 0.8, 3.6], [0, 23.4, 0]);
    b(t, 'finial', '#3a3d42', [1, 1.2, 1], [0, 24.4, 0]);
  }
  function bikeRack(t) {
    b(t, 'rail', GRAY, [20, 0.6, 0.6], [0, 0.3, 0]);
    for (let x = -8; x <= 8; x += 4) { pair(t, 'hoop', GRAY, [0.6, 4, 0.6], [x, 2.3, 1]); b(t, 'hoop_top', GRAY, [0.6, 0.6, 2.6], [x, 4.3, 0]); }
    const bike = (x, col) => {
      const g = grp('bicycle', [x, 0, 0], t);
      [-3, 3].forEach(dx => { box(`wheel_${dx}`, 'bike_tire', DARK, [4, 4, 0.6], [dx, 2, 1.8], g); box(`wheel_h_${dx}`, 'bike_hub', LGRAY, [2.4, 2.4, 0.7], [dx, 2, 1.8], g); });
      box('frame', 'bike_frame_' + col, col, [6, 0.6, 0.5], [0, 3.6, 1.8], g);
      box('frame_post', 'bike_frame_' + col, col, [0.6, 2.6, 0.5], [-1, 4.4, 1.8], g);
      box('saddle', 'bike_saddle', DARK, [1.6, 0.5, 0.8], [-1, 5.8, 1.8], g);
      box('bar_post', 'bike_frame_' + col, col, [0.6, 2.6, 0.5], [2.6, 4.6, 1.8], g);
      box('handlebar', 'bike_saddle', DARK, [0.6, 0.6, 2.4], [2.6, 6, 1.8], g);
    };
    bike(-6, '#e0382a'); bike(4, '#3d8fe0');
  }
  function fence(t) {
    for (let x = -14; x <= 14; x += 3.5) { b(t, 'picket', WHITE, [1.6, 6, 0.6], [x, 3, 0]); b(t, 'picket_tip', WHITE, [0.8, 0.8, 0.6], [x, 6.4, 0]); }
    [2, 4.6].forEach(y => b(t, 'rail', '#e2e0d8', [30, 0.8, 0.5], [0, y, -0.5]));
  }
  function mapBoard(t) {
    pair(t, 'post', WOODD, [1.2, 10, 1.2], [6, 5, 0], 'x');
    const map = (g, w, h) => {
      g.fillStyle = '#5cb84a'; g.fillRect(1, 1, w - 2, h - 2);
      g.fillStyle = '#d9cdb0'; g.fillRect(1, Math.floor(h / 2), w - 2, 1); g.fillRect(Math.floor(w / 2), 1, 1, h - 2);
      g.fillStyle = '#4fb3e8'; g.fillRect(3, 2, 4, 3);
      g.fillStyle = '#e0382a'; g.fillRect(w - 5, h - 4, 2, 2);
      g.fillStyle = '#3f9a33'; [[3, 8], [5, 9], [w - 6, 3], [w - 4, 5]].forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    };
    b(t, 'board', WOOD, [12, 8, 1], [0, 11, 0], { pz: map }, 2);
    b(t, 'roof', WOODD, [14, 1, 3], [0, 15.5, 0]);
  }


  function bakeObj(root, k) {
    root.updateMatrixWorld(true);
    const meshes = [];
    root.traverse(o => {
      if (!o.isMesh) return;
      for (let q = o; q; q = q.parent) if (q.visible === false) return;
      meshes.push(o);
    });
    // 같은 캔버스·같은 색 면은 타일 하나를 같이 씀 (잎 덩어리 등)
    const byCanvas = new Map(), list = [];
    const tileOf = m => {
      const c = m.map.image, hex = m.color.getHexString();
      if (!byCanvas.has(c)) byCanvas.set(c, new Map());
      const mm = byCanvas.get(c);
      if (!mm.has(hex)) { const t = { c, hex }; mm.set(hex, t); list.push(t); }
      return mm.get(hex);
    };
    const faceTiles = meshes.map(o => [0, 1, 2, 3, 4, 5].map(f => tileOf(Array.isArray(o.material) ? o.material[f] : o.material)));
    const PAD = 2, AW = 512;
    list.sort((a, b) => b.c.height - a.c.height);
    let x = 0, y = 0, rowH = 0;
    for (const t of list) {
      const w = t.c.width + PAD * 2, h = t.c.height + PAD * 2;
      if (x + w > AW) { x = 0; y += rowH; rowH = 0; }
      t.x = x + PAD; t.y = y + PAD; x += w; rowH = Math.max(rowH, h);
    }
    const AH = Math.max(1, y + rowH);
    const atlas = document.createElement('canvas'); atlas.width = AW; atlas.height = AH;
    const g = atlas.getContext('2d'); g.imageSmoothingEnabled = false;
    for (const t of list) {
      for (const [dx, dy] of [[-PAD, -PAD], [PAD, -PAD], [-PAD, PAD], [PAD, PAD], [0, -PAD], [0, PAD], [-PAD, 0], [PAD, 0], [0, 0]]) g.drawImage(t.c, t.x + dx, t.y + dy);
      if (t.hex !== 'ffffff') {
        g.globalCompositeOperation = 'multiply'; g.fillStyle = '#' + t.hex;
        g.fillRect(t.x - PAD, t.y - PAD, t.c.width + PAD * 2, t.c.height + PAD * 2); g.globalCompositeOperation = 'source-over';
      }
    }
    const pos = [], nor = [], uv = [], idx = [];
    meshes.forEach((o, mi) => {
      const gg = o.geometry.clone(); gg.applyMatrix4(o.matrixWorld); gg.scale(k, k, k);
      const U = gg.attributes.uv.array, off = pos.length / 3;
      for (let f = 0; f < 6; f++) {
        const t = faceTiles[mi][f], cw = t.c.width, ch = t.c.height;
        for (let v = f * 4; v < f * 4 + 4; v++) {
          const u0 = U[v * 2], v0 = U[v * 2 + 1];
          U[v * 2] = (t.x + u0 * cw) / AW; U[v * 2 + 1] = 1 - (t.y + (1 - v0) * ch) / AH;
        }
      }
      pos.push(...gg.attributes.position.array); nor.push(...gg.attributes.normal.array); uv.push(...U);
      for (const q of gg.index.array) idx.push(q + off);
      gg.dispose();
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeBoundingBox(); geo.userData.keep = true;
    const tex = new THREE.CanvasTexture(atlas);
    tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearMipmapNearestFilter; tex.anisotropy = 4; PERSIST.add(tex);
    const bb = geo.boundingBox;
    return { geo, mat: new THREE.MeshLambertMaterial({ map: tex }), w: bb.max.x - bb.min.x, d: bb.max.z - bb.min.z, h: bb.max.y,
             cx: (bb.max.x + bb.min.x) / 2, cz: (bb.max.z + bb.min.z) / 2 };
  }
  const KINDS = { roundTree, poplar, cherry, bush, hedge, flowerBed, fountain, pond, slide, swings, seesaw, sandbox, jungleGym,
                  pavilion, bench, picnicTable, trashBin, drinkingFountain, parkLamp, bikeRack, fence, mapBoard };
  const cache = {};
  const get = name => cache[name] || (cache[name] = (() => {
    const t = new THREE.Group(); t.name = name; KINDS[name](t);
    const r = bakeObj(t, PK / P);
    t.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) { if (m.map) m.map.dispose(); m.dispose(); } });
    return r;
  })());
  return { get };
})();
/* =========================================================
 *  도시 v2 — 맨해튼풍 시가지 (복셀 건물 대신 창문 격자 건물 · 매끈한 도로 · 가로등 · 가로수)
 *  - 건물: 상자 덩어리에 창문 타일 텍스처(8칸 × 8층)를 반복, 불 켜진 창은 발광 텍스처 → 해질녘·밤에 켜짐
 *  - 코스 옆 블록은 36m 이하(전체 보기 카메라가 그 위를 지나감), 그 뒤로 갈수록 고층
 *  - 전부 연출 전용(Math.random) → 경기 결과와 무관
 * ========================================================= */
const NY_BAY = 3.2, NY_FLOOR = 3.4, NY_GROUND = 4.6, NY_TILE = 8;
let nyTexCache = null;
function nyTextures() {
  if (nyTexCache) return nyTexCache;
  const R = Math.random;
  const mk = (W, H, paint, o = {}) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H; paint(c.getContext('2d'), W, H);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    if (o.clampS) t.wrapS = THREE.ClampToEdgeWrapping;
    t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; PERSIST.add(t); return t;
  };
  const speckle = (g, W, H, n, cols) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[(R() * cols.length) | 0]; g.fillRect(R() * W, R() * H, 1 + R() * 1.6, 1 + R() * 1.6); } };
  // 창문 타일: 8 × 8칸 (한 칸 = 한 베이 × 한 층). 스타일마다 벽 · 유리 · 불빛 비율이 다름
  const facade = st => {
    const C = 64, W = C * NY_TILE, H = C * NY_TILE, lit = [];
    for (let i = 0; i < NY_TILE * NY_TILE; i++) lit.push(R() < st.lit ? 0.35 + R() * 0.65 : 0);
    const map = mk(W, H, g => {
      g.fillStyle = st.wall; g.fillRect(0, 0, W, H);
      if (st.brick) { g.fillStyle = 'rgba(0,0,0,.10)'; for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1); speckle(g, W, H, 2600, ['rgba(0,0,0,.10)', 'rgba(255,255,255,.07)']); }
      else speckle(g, W, H, 900, ['rgba(0,0,0,.05)', 'rgba(255,255,255,.05)']);
      for (let j = 0; j < NY_TILE; j++) for (let i = 0; i < NY_TILE; i++) {
        const x = i * C, y = j * C, [wx, wy, ww, wh] = st.win;
        if (st.band) { g.fillStyle = st.band; g.fillRect(x, y + C - 5, C, 5); }                // 층 사이 띠
        const gr = g.createLinearGradient(0, y + wy, 0, y + wy + wh);
        gr.addColorStop(0, st.glass[0]); gr.addColorStop(1, st.glass[1]);
        g.fillStyle = gr; g.fillRect(x + wx, y + wy, ww, wh);
        g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(x + wx, y + wy, ww * 0.45, wh * 0.35);   // 유리 반사
        g.strokeStyle = st.frame; g.lineWidth = st.curtain ? 2 : 3; g.strokeRect(x + wx, y + wy, ww, wh);
        if (!st.curtain) { g.fillStyle = st.frame; g.fillRect(x + wx + ww / 2 - 1, y + wy, 2, wh); g.fillRect(x + wx, y + wy + wh * 0.5, ww, 2); g.fillStyle = st.sill; g.fillRect(x + wx - 3, y + wy + wh, ww + 6, 4); }
        if (R() < 0.3 && !st.curtain) { g.fillStyle = 'rgba(235,225,205,.5)'; g.fillRect(x + wx + 2, y + wy + 2, ww - 4, wh * (0.2 + R() * 0.5)); }   // 블라인드
      }
    });
    const em = mk(W, H, g => {
      g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      for (let j = 0; j < NY_TILE; j++) for (let i = 0; i < NY_TILE; i++) {
        const v = lit[j * NY_TILE + i]; if (!v) continue;
        const [wx, wy, ww, wh] = st.win, x = i * C, y = j * C, warm = R() < st.warm;
        const b = Math.round(255 * v);
        g.fillStyle = warm ? `rgb(${b},${Math.round(b * 0.78)},${Math.round(b * 0.48)})` : `rgb(${Math.round(b * 0.8)},${Math.round(b * 0.9)},${b})`;
        g.fillRect(x + wx + 2, y + wy + 2, ww - 4, wh - 4);
        g.fillStyle = 'rgba(0,0,0,.35)'; if (R() < 0.5) g.fillRect(x + wx + 2, y + wy + 2, ww - 4, (wh - 4) * R() * 0.5);
      }
    });
    return { map, em };
  };
  const STYLES = {
    brick:  { wall: '#8c4a3a', brick: 1, win: [16, 12, 32, 40], glass: ['#27313f', '#3d4b5e'], frame: '#e9e2d2', sill: '#d8cfbd', lit: 0.36, warm: 0.9 },
    brown:  { wall: '#7a5a48', brick: 1, win: [17, 10, 30, 42], glass: ['#232c38', '#394656'], frame: '#3a2a22', sill: '#5d4435', lit: 0.34, warm: 0.9 },
    cream:  { wall: '#d6cab2', win: [15, 12, 34, 38], glass: ['#2a3442', '#445468'], frame: '#f4efe2', sill: '#b9ad94', band: 'rgba(0,0,0,.08)', lit: 0.33, warm: 0.85 },
    stone:  { wall: '#9a9c9f', win: [14, 10, 36, 42], glass: ['#222b36', '#3b495a'], frame: '#5b5e63', sill: '#7d8085', band: 'rgba(0,0,0,.10)', lit: 0.4, warm: 0.6 },
    office: { wall: '#b9bcc0', curtain: 1, win: [4, 14, 56, 34], glass: ['#2a3a4c', '#4b6078'], frame: '#8f949a', sill: '#8f949a', band: 'rgba(0,0,0,.12)', lit: 0.5, warm: 0.35 },
    glassD: { wall: '#1c232c', curtain: 1, win: [3, 3, 58, 58], glass: ['#1f2d3d', '#3a5068'], frame: '#10151b', sill: '#10151b', lit: 0.45, warm: 0.4, glassy: 1 },
    glassB: { wall: '#35556e', curtain: 1, win: [3, 3, 58, 58], glass: ['#3d6584', '#6c9bbd'], frame: '#294258', sill: '#294258', lit: 0.4, warm: 0.3, glassy: 1 },
  };
  const tex = { styles: {} };
  for (const k in STYLES) tex.styles[k] = Object.assign(facade(STYLES[k]), { glassy: !!STYLES[k].glassy });
  // 1층 상가 띠: 4칸 (쇼윈도 · 차양 · 문)
  { const C = 128, W = C * 4, H = 184, cols = ['#b23a2e', '#2f5d8c', '#2f6b46', '#c7922b'];
    tex.store = mk(W, H, g => {
      g.fillStyle = '#2a2c30'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) {
        const x = i * C;
        g.fillStyle = '#3b3e44'; g.fillRect(x, 0, C, 26);                                   // 간판 띠
        g.fillStyle = cols[i]; g.fillRect(x + 6, 30, C - 12, 22);                           // 차양
        g.fillStyle = 'rgba(255,255,255,.25)'; for (let k = 0; k < 6; k++) g.fillRect(x + 6 + k * 20, 30, 10, 22);
        const gr = g.createLinearGradient(0, 56, 0, 168); gr.addColorStop(0, '#2b3948'); gr.addColorStop(1, '#4c5f73');
        g.fillStyle = gr; g.fillRect(x + 10, 56, C - 20, 108);
        g.fillStyle = '#17191c'; g.fillRect(x + C / 2 - 1, 56, 3, 108); g.fillRect(x + 10, 164, C - 20, 6);
        g.fillStyle = '#e8e2d0'; g.font = 'bold 15px sans-serif'; g.textAlign = 'center';
        g.fillText(['DELI', 'CAFE', 'BOOKS', 'PIZZA'][i], x + C / 2, 19);
      }
    });
    tex.storeEm = mk(W, H, g => {
      g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) { const x = i * C; g.fillStyle = ['#ffd9a0', '#ffe9c4', '#fff0d8', '#ffcf8f'][i]; g.fillRect(x + 12, 60, C - 24, 100); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x + 12, 120, C - 24, 40); g.fillStyle = '#ffe9b8'; g.fillRect(x + 20, 6, C - 40, 16); }
    }); }
  // 도로(블록 사이 18m × 42m): 아스팔트 · 노란 중앙선 · 차선 · 횡단보도
  const asphalt = (g, W, H, base) => { g.fillStyle = base; g.fillRect(0, 0, W, H); speckle(g, W, H, W * H / 9, ['rgba(255,255,255,.05)', 'rgba(0,0,0,.10)', 'rgba(255,255,255,.03)']); };
  tex.street = mk(432, 1008, (g, W, H) => {
    asphalt(g, W, H, '#54575c');
    g.fillStyle = 'rgba(0,0,0,.10)'; for (const x of [W * 0.14, W * 0.36, W * 0.64, W * 0.86]) g.fillRect(x - 12, 0, 24, H);      // 바퀴 자국
    const px = W / CITY.STREET;
    g.fillStyle = '#d9a91e'; g.fillRect(W / 2 - 4, 6.5 * px, 2.5, H - 13 * px); g.fillRect(W / 2 + 1.5, 6.5 * px, 2.5, H - 13 * px);
    g.fillStyle = 'rgba(232,230,222,.9)';
    for (const x of [W * 0.25, W * 0.75]) for (let y = 7 * px; y < H - 9 * px; y += 6 * px) g.fillRect(x - 1.5, y, 3, 3 * px);
    for (const y0 of [1.2 * px, H - 4.7 * px]) for (let x = 0.6 * px; x < W - 1 * px; x += 1.2 * px) g.fillRect(x, y0, 0.6 * px, 3.5 * px);   // 횡단보도
    g.fillRect(0.5 * px, 5.6 * px, W / 2 - 1 * px, 0.4 * px); g.fillRect(W / 2 + 0.5 * px, H - 6 * px, W / 2 - 1 * px, 0.4 * px);            // 정지선
    for (let i = 0; i < 3; i++) { g.fillStyle = '#26282b'; g.beginPath(); g.arc(R() * W, 200 + R() * (H - 400), 9, 0, 7); g.fill(); }        // 맨홀
  }, { clamp: 1 });
  tex.plain = mk(256, 256, (g, W, H) => asphalt(g, W, H, '#54575c'));
  tex.walk = mk(256, 256, (g, W, H) => {
    g.fillStyle = '#b3b1aa'; g.fillRect(0, 0, W, H); speckle(g, W, H, 5000, ['rgba(0,0,0,.06)', 'rgba(255,255,255,.07)']);
    g.fillStyle = 'rgba(0,0,0,.22)'; for (let k = 0; k <= 2; k++) { g.fillRect(k * 128 - 1, 0, 2, H); g.fillRect(0, k * 128 - 1, W, 2); }
  });
  // 코스 노면 (폭 = 텍스처 가로): 새 아스팔트 + 흰 가장자리선 + 차선
  tex.course = mk(384, 384, (g, W, H) => {
    asphalt(g, W, H, '#484b50');
    g.fillStyle = '#ecebe4'; g.fillRect(8, 0, 5, H); g.fillRect(W - 13, 0, 5, H);
    g.fillStyle = 'rgba(236,235,228,.85)'; for (const x of [W * 0.25, W * 0.5, W * 0.75]) for (let y = 0; y < H; y += 96) g.fillRect(x - 2, y, 4, 48);
  }, { clampS: 1 });
  // 가로등 불빛 · 바닥에 번지는 빛
  tex.glow = mk(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,236,190,1)'); gr.addColorStop(0.25, 'rgba(255,214,150,.55)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }, { clamp: 1 });
  return (nyTexCache = tex);
}
// 여러 사각형을 한 지오메트리로 (위치 · 법선 · UV · 색)
function nySink() {
  const pos = [], nor = [], uv = [], col = [], idx = [];
  return {
    quad(a, b, c, d, n, u0, v0, u1, v1, rgb = [1, 1, 1]) {   // a→b 가로(u), a→d 세로(v)
      const k = pos.length / 3;
      pos.push(...a, ...b, ...c, ...d);
      for (let i = 0; i < 4; i++) { nor.push(...n); col.push(...rgb); }
      uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
      idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
    },
    get empty() { return !idx.length; },
    mesh(mat) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx);
      return new THREE.Mesh(g, mat);
    },
  };
}
function buildCity(camA, camB, boards) {
  const { B, STREET, SIDEWALK } = CITY, H2 = STREET / 2, T = nyTextures(), R = Math.random, rr = (a, b) => a + R() * (b - a);
  TERRAIN = { height: () => 0 };
  const sm = courseSamples(4);
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let k = 0; k < sm.length; k += 3) { x0 = Math.min(x0, sm[k]); x1 = Math.max(x1, sm[k]); z0 = Math.min(z0, sm[k + 1]); z1 = Math.max(z1, sm[k + 1]); }
  const M = 200, I0 = Math.floor((x0 - M) / B), I1 = Math.ceil((x1 + M) / B), J0 = Math.floor((z0 - M) / B), J1 = Math.ceil((z1 + M) / B);
  const vx = i => (i + 0.5) * B, hz = j => j * B;           // 세로 도로 x, 가로 도로 z
  const distCourse = (x, z) => { let m = Infinity; for (let k = 0; k < sm.length; k += 3) { const q = (sm[k] - x) ** 2 + (sm[k + 1] - z) ** 2; if (q < m) m = q; } return Math.sqrt(m); };
  const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.9, metalness: 0 }, o));

  // 바닥 · 도로
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), std({ color: 0x505358 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.12; ground.userData.ground = true; scene.add(ground);
  const st = quadSink(), ix = quadSink(), Y = -0.04, L = B - STREET;
  for (let i = I0; i <= I1; i++) for (let j = J0; j <= J1; j++) {
    const cx = vx(i), cz = hz(j);
    ix.quad([cx - H2, Y, cz - H2], [cx - H2, Y, cz + H2], [cx + H2, Y, cz + H2], [cx + H2, Y, cz - H2], [0, 0], [0, 2], [2, 2], [2, 0]);
    if (i < I1) { const a = cx + H2, b = a + L; st.quad([a, Y, cz - H2], [a, Y, cz + H2], [b, Y, cz + H2], [b, Y, cz - H2], [0, 0], [1, 0], [1, 1], [0, 1]); }
    if (j < J1) { const a = cz + H2, b = a + L; st.quad([cx - H2, Y, a], [cx - H2, Y, b], [cx + H2, Y, b], [cx + H2, Y, a], [0, 0], [0, 1], [1, 1], [1, 0]); }
  }
  for (const [sk, tx] of [[st, T.street], [ix, T.plain]]) { const m = sk.mesh(std({ map: tx, roughness: 0.82 })); m.userData.ground = true; scene.add(m); }

  // 결승 카메라 시야 · 광고판 자리는 비움
  const ax = camA.x, az = camA.z, cvx = camB.x - ax, cvz = camB.z - az;
  const blocked = (x, z, r) => {
    const t = clamp(((x - ax) * cvx + (z - az) * cvz) / (cvx * cvx + cvz * cvz), 0, 1);
    if (Math.hypot(x - (ax + cvx * t), z - (az + cvz * t)) < r + 3) return true;
    for (const b of boards) if (Math.hypot(b.x - x, b.z - z) < (b.curved ? 6 : AD_W / 2) + 1 + r) return true;
    return false;
  };
  const rectBlocked = (cx, cz, w, d) => {
    const hit = (px, pz, m) => Math.abs(px - cx) < w / 2 + m && Math.abs(pz - cz) < d / 2 + m;
    for (let k = 0; k <= 30; k++) if (hit(ax + cvx * k / 30, az + cvz * k / 30, 3)) return true;
    for (const b of boards) if (hit(b.x, b.z, 1.5)) return true;
    return false;
  };

  // 건물: 스타일별 벽 · 1층 상가 · 지붕
  const walls = {}, store = nySink(), roof = nySink(), walk = nySink();
  for (const k in T.styles) walls[k] = nySink();
  const CURB = 0.18;
  // 상자 한 덩어리의 네 벽. 창문 칸 수는 길이에 맞춰 정수로 (칸 너비가 조금 늘거나 줄어듦)
  const mass = (sink, cx, cz, w, d, y0, y1, tint, vTile, uPer) => {
    const xa = cx - w / 2, xb = cx + w / 2, za = cz - d / 2, zb = cz + d / 2, v0 = y0 / vTile, v1 = y1 / vTile;
    const nu = len => Math.max(1, Math.round(len / NY_BAY)) / uPer, uo = (R() * uPer | 0) / uPer;
    sink.quad([xa, y0, zb], [xb, y0, zb], [xb, y1, zb], [xa, y1, zb], [0, 0, 1], uo, v0, uo + nu(w), v1, tint);
    sink.quad([xb, y0, za], [xa, y0, za], [xa, y1, za], [xb, y1, za], [0, 0, -1], uo, v0, uo + nu(w), v1, tint);
    sink.quad([xb, y0, zb], [xb, y0, za], [xb, y1, za], [xb, y1, zb], [1, 0, 0], uo, v0, uo + nu(d), v1, tint);
    sink.quad([xa, y0, za], [xa, y0, zb], [xa, y1, zb], [xa, y1, za], [-1, 0, 0], uo, v0, uo + nu(d), v1, tint);
  };
  const top = (cx, cz, w, d, y, c) => roof.quad([cx - w / 2, y, cz + d / 2], [cx + w / 2, y, cz + d / 2], [cx + w / 2, y, cz - d / 2], [cx - w / 2, y, cz - d / 2], [0, 1, 0], 0, 0, 1, 1, c);
  const slab = (cx, cz, w, d, y0, y1, c) => {                // 창 없는 덩어리 (난간 · 옥탑 · 물탱크)
    const xa = cx - w / 2, xb = cx + w / 2, za = cz - d / 2, zb = cz + d / 2;
    roof.quad([xa, y0, zb], [xb, y0, zb], [xb, y1, zb], [xa, y1, zb], [0, 0, 1], 0, 0, 1, 1, c);
    roof.quad([xb, y0, za], [xa, y0, za], [xa, y1, za], [xb, y1, za], [0, 0, -1], 0, 0, 1, 1, c);
    roof.quad([xb, y0, zb], [xb, y0, za], [xb, y1, za], [xb, y1, zb], [1, 0, 0], 0, 0, 1, 1, c);
    roof.quad([xa, y0, za], [xa, y0, zb], [xa, y1, zb], [xa, y1, za], [-1, 0, 0], 0, 0, 1, 1, c);
    top(cx, cz, w, d, y1, c);
  };
  const LOW = ['brick', 'brick', 'brown', 'cream', 'stone'], TALL = ['glassD', 'glassB', 'office', 'cream', 'stone', 'glassD'];
  const building = (cx, cz, w, d, floors, style, tower) => {
    if (rectBlocked(cx, cz, w, d)) return;
    const t = 0.82 + R() * 0.26, tint = [t * rr(0.96, 1.04), t, t * rr(0.96, 1.04)], dark = [0.16, 0.17, 0.19];
    const vT = NY_FLOOR * NY_TILE;
    let y = CURB + NY_GROUND, W = w, D = d, left = floors;
    mass(store, cx, cz, w, d, CURB, y, [1, 1, 1], NY_GROUND, 4);                   // 1층 상가
    slab(cx, cz, w + 0.5, d + 0.5, y - 0.35, y, [0.3, 0.3, 0.32]);                // 1층 위 띠
    const tiers = tower ? 1 + (R() * 3 | 0) : 1;
    for (let k = 0; k < tiers; k++) {
      const f = k === tiers - 1 ? left : Math.max(3, Math.round(left * rr(0.35, 0.6))), y1 = y + f * NY_FLOOR;
      mass(walls[style], cx, cz, W, D, y, y1, tint, vT, NY_TILE);
      slab(cx, cz, W + 0.6, D + 0.6, y1, y1 + 0.7, T.styles[style].glassy ? dark : [tint[0] * 0.55, tint[1] * 0.52, tint[2] * 0.5]);   // 난간 · 처마
      y = y1; left -= f;
      if (left <= 0) break;
      W = Math.max(NY_BAY * 3, W - NY_BAY * 2); D = Math.max(NY_BAY * 3, D - NY_BAY * 2);          // 위로 갈수록 좁아짐
    }
    // 옥상: 옥탑 · 물탱크 · 안테나
    if (R() < 0.8) slab(cx + rr(-W / 5, W / 5), cz + rr(-D / 5, D / 5), W * rr(0.25, 0.45), D * rr(0.25, 0.45), y + 0.7, y + 0.7 + rr(2.5, 5), dark);
    if (!tower && R() < 0.45) { const tx = cx + rr(-W / 3, W / 3), tz = cz + rr(-D / 3, D / 3); slab(tx, tz, 0.3, 0.3, y + 0.7, y + 3.4, dark); slab(tx, tz, 2.6, 2.6, y + 3.4, y + 6.4, [0.36, 0.25, 0.18]); }
    if (tower && R() < 0.5) slab(cx, cz, 0.5, 0.5, y + 0.7, y + 0.7 + rr(14, 34), dark);
  };
  const props = { lamp: [], tree: [] };
  for (let i = I0; i < I1; i++) for (let j = J0; j < J1; j++) {
    const cx = vx(i) + B / 2, cz = hz(j) + B / 2, dC = distCourse(cx, cz);
    if (dC > 330) continue;
    // 인도 단 + 연석
    const hs = L / 2, c1 = [0.9, 0.9, 0.9];
    walk.quad([cx - hs, CURB, cz + hs], [cx + hs, CURB, cz + hs], [cx + hs, CURB, cz - hs], [cx - hs, CURB, cz - hs], [0, 1, 0], 0, 0, L / 3, L / 3);
    walk.quad([cx - hs, Y, cz + hs], [cx + hs, Y, cz + hs], [cx + hs, CURB, cz + hs], [cx - hs, CURB, cz + hs], [0, 0, 1], 0, 0, L / 3, 0.1, c1);
    walk.quad([cx + hs, Y, cz - hs], [cx - hs, Y, cz - hs], [cx - hs, CURB, cz - hs], [cx + hs, CURB, cz - hs], [0, 0, -1], 0, 0, L / 3, 0.1, c1);
    walk.quad([cx + hs, Y, cz + hs], [cx + hs, Y, cz - hs], [cx + hs, CURB, cz - hs], [cx + hs, CURB, cz + hs], [1, 0, 0], 0, 0, L / 3, 0.1, c1);
    walk.quad([cx - hs, Y, cz - hs], [cx - hs, Y, cz + hs], [cx - hs, CURB, cz + hs], [cx - hs, CURB, cz - hs], [-1, 0, 0], 0, 0, L / 3, 0.1, c1);
    // 건물: 블록 안쪽(인도 3m 뺀 36m × 36m)을 1~4필지로
    const S = L - 2 * SIDEWALK, front = dC < 52, mid = dC < 115;
    const fl = () => front ? 4 + (R() * 5 | 0) : mid ? 10 + (R() * 22 | 0) : 16 + (R() * 50 | 0);
    const pickStyle = f => (f <= 9 ? LOW : TALL)[(R() * (f <= 9 ? LOW.length : TALL.length)) | 0];
    const lot = (ox, oz, w, d) => { const f = fl(); building(cx + ox, cz + oz, w - 0.3, d - 0.3, f, pickStyle(f), f > 9); };
    const u = R(), q = S / 4, h = S / 2;
    if (!front && u < 0.3) lot(0, 0, S, S);
    else if (u < 0.6) { lot(-q, -q, h, h); lot(q, -q, h, h); lot(-q, q, h, h); lot(q, q, h, h); }
    else if (u < 0.8) { lot(0, -q, S, h); lot(-q, q, h, h); lot(q, q, h, h); }
    else { lot(-q, 0, h, S); lot(q, -q, h, h); lot(q, q, h, h); }
    // 인도 가장자리: 가로수 · 가로등 (코스에서 가까운 블록만)
    if (dC < 130) for (let e = 0; e < 4; e++) {
      const ex = [0, 1, 0, -1][e], ez = [1, 0, -1, 0][e], tx = -ez, tz = ex, off = hs - 1.1;
      for (let k = 0, t = -hs + 5; t <= hs - 5; t += 8, k++) {
        const x = cx + ex * off + tx * t, z = cz + ez * off + tz * t;
        if (blocked(x, z, 1.2)) continue;
        (k % 3 === 1 ? props.lamp : props.tree).push([x, z, Math.atan2(-ex, -ez)]);
      }
    }
  }
  // 재질: 창문 불빛(emissive)은 시간대에 따라 세기만 바꿈
  for (const k in walls) {
    if (walls[k].empty) continue;
    const st2 = T.styles[k];
    const m = std({ map: st2.map, emissiveMap: st2.em, emissive: 0xffffff, emissiveIntensity: 0, vertexColors: true, roughness: st2.glassy ? 0.22 : 0.88, metalness: st2.glassy ? 0.75 : 0, envMapIntensity: 1.1 });
    NYC.mats.push(m); if (st2.glassy) NYC.glass.push(m);
    scene.add(walls[k].mesh(m));
  }
  if (!store.empty) { const m = std({ map: T.store, emissiveMap: T.storeEm, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.7 }); m.userData.winK = 0.8; NYC.mats.push(m); scene.add(store.mesh(m)); }
  if (!roof.empty) scene.add(roof.mesh(std({ vertexColors: true, roughness: 0.95 })));
  { const m = walk.mesh(std({ map: T.walk, vertexColors: true, roughness: 0.95 })); m.userData.ground = true; scene.add(m); }

  // 가로등: 기둥 · 팔 · 등 + 불빛(스프라이트) + 바닥에 번지는 빛
  const dummy = new THREE.Object3D(), put = (im, i, x, y, z, ry, sx = 1, sy = 1, sz = 1) => { dummy.position.set(x, y, z); dummy.rotation.set(0, ry, 0); dummy.scale.set(sx, sy, sz); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); };
  const nL = props.lamp.length, metal = std({ color: 0x25282c, roughness: 0.5, metalness: 0.6 });
  if (nL) {
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.13, 7.4, 8), metal, nL);
    const arm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.1, 2.2), metal, nL);
    const head = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.14, 0.8), std({ color: 0x1b1d20, emissive: 0xffe2a8, emissiveIntensity: 0 }), nL);
    head.material.userData.winK = 2.2; NYC.mats.push(head.material);
    NYC.lampGlow = new THREE.SpriteMaterial({ map: T.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false });
    NYC.lampPool = new THREE.MeshBasicMaterial({ map: T.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.5 });
    const pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), NYC.lampPool, nL);
    pool.userData.noShadow = true; pool.renderOrder = 2;
    props.lamp.forEach(([x, z, ry], i) => {
      const fx = Math.sin(ry), fz = Math.cos(ry);                               // 도로 쪽
      put(pole, i, x, CURB + 3.7, z, 0); put(arm, i, x + fx * 1.0, CURB + 7.3, z + fz * 1.0, ry);
      put(head, i, x + fx * 2.0, CURB + 7.22, z + fz * 2.0, ry);
      put(pool, i, x + fx * 2.6, 0.03, z + fz * 2.6, 0, 13, 1, 13);
      const sp = new THREE.Sprite(NYC.lampGlow); sp.position.set(x + fx * 2.0, CURB + 7.05, z + fz * 2.0); sp.scale.setScalar(2.4); sp.userData.noShadow = true; scene.add(sp);
    });
    scene.add(pole, arm, head, pool);
  }
  // 가로수: 줄기 + 둥근 잎 덩어리 2개
  const nT = props.tree.length;
  if (nT) {
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.17, 3.2, 7), std({ color: 0x4a382b }), nT);
    const leafG = new THREE.IcosahedronGeometry(1, 2);
    const leaf = new THREE.InstancedMesh(leafG, std({ color: 0xffffff, roughness: 1 }), nT * 2);
    const c = new THREE.Color();
    props.tree.forEach(([x, z], i) => {
      const s = rr(0.85, 1.25);
      put(trunk, i, x, CURB + 1.6, z, R() * 6);
      put(leaf, i * 2, x, CURB + 4.1 * s, z, R() * 6, 1.9 * s, 1.7 * s, 1.9 * s);
      put(leaf, i * 2 + 1, x + rr(-0.6, 0.6), CURB + 5.3 * s, z + rr(-0.6, 0.6), R() * 6, 1.35 * s, 1.25 * s, 1.35 * s);
      c.setHSL(rr(0.25, 0.33), rr(0.4, 0.55), rr(0.2, 0.3)); leaf.setColorAt(i * 2, c); leaf.setColorAt(i * 2 + 1, c.offsetHSL(0, 0, 0.04));
    });
    scene.add(trunk, leaf);
  }
}
function buildScenery() {
  if (mapDef().city) {                       // 도시: 지형·숲 대신 시가지
    TERRAIN = { height: () => 0 };
    const camA = new THREE.Vector3(), camB = new THREE.Vector3(); finishCamPose(camA, camB);
    buildCity(camA, camB, buildAdBoards());
    return;
  }
  buildTerrain();
  const { mat, trees, rocks } = sceneryTemplates();
  const camA = new THREE.Vector3(), camB = new THREE.Vector3(); finishCamPose(camA, camB);
  const M = mapDef();
  let blocked = () => false;
  if (M.S) {
    const { S, R } = M, out = R + trackW / 2;
    buildInfield(S, R); buildStands(S, R);
    // 경기장 = 선분 (0,0)-(S,0) 에서 거리 R 이내 → 트랙 바깥 6m까지 비움, 백 직선 바깥은 관중석 자리
    blocked = (x, z, r) => Math.hypot(x - clamp(x, 0, S), z) < out + 6 + r
      || (x > -4 && x < S + 4 && z > out && z < out + 16 + r);
  }
  const boards = buildAdBoards();

  // 코스 중심선 샘플 (출발 대기열 · 결승 후 구간 포함)
  const samples = [];
  samples.push(...courseSamples(1.5));
  const distToTrack2 = (x, z) => {
    let m = Infinity;
    for (let i = 0; i < samples.length; i += 3) { const dx = samples[i] - x, dz = samples[i + 1] - z, q = dx * dx + dz * dz; if (q < m) m = q; }
    return m;
  };
  const placed = [], perTpl = new Map();
  const put = (tpl, x, z, s, minGap, overlap) => {
    const r = tpl.R * VOX_P * s;
    const clear = trackW / 2 + minGap + r;
    if (distToTrack2(x, z) < clear * clear) return false;                           // 코스 침범 금지
    if (blocked(x, z, r)) return false;                                               // 운동장 안·관중석
    { // 결승 카메라 자리와 결승선까지의 시야는 비워 둠
      const ax = camA.x, az = camA.z, bx = camB.x, bz = camB.z, vx = bx - ax, vz = bz - az;
      const t = clamp(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz), 0, 1);
      if (Math.hypot(x - (ax + vx * t), z - (az + vz * t)) < r + 4) return false;
    }
    for (const b of boards) if (Math.hypot(b.x - x, b.z - z) < AD_W / 2 + 2 + r) return false;    // 광고판 가리지 않게
    for (const q of placed) { const k = (q.r + r) * overlap; if ((q.x - x) ** 2 + (q.z - z) ** 2 < k * k) return false; }
    placed.push({ x, z, r });
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, TERRAIN.height(x, z) - 0.15, z),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * Math.PI * 2),
      new THREE.Vector3(s, s, s));
    if (!perTpl.has(tpl)) perTpl.set(tpl, []);
    perTpl.get(tpl).push(m);
    return true;
  };
  const pickTree = () => { let u = Math.random(); for (const t of trees) { if ((u -= t.w) <= 0) return t; } return trees[0]; };
  const around = (maxOff, bias) => { // 코스 옆으로 갈수록 성기게
    randomCourseFrame(TF);
    const off = trackW / 2 + 1 + Math.pow(Math.random(), bias) * maxOff, side = Math.random() < 0.5 ? -1 : 1;
    return [TF.p.x + TF.s.x * off * side, TF.p.z + TF.s.z * off * side];
  };
  const f = clamp((curve.loop || trackLen) / 390, 0.6, 1.8);       // 코스가 길면 숲도 넓게
  // 바위: 코스 가장자리 가까이에도
  for (let k = 0, n = 0; k < 1500 * f && n < 150 * f; k++) {
    const [x, z] = around(55, 1.4);
    if (put(rocks[k % rocks.length], x, z, 1.4 + Math.random() * 1.8, 0.8, 0.9)) n++;
  }
  // 나무: 코스 옆 숲 + 바깥 숲 (수관끼리 살짝 겹치도록 촘촘하게)
  for (let k = 0, n = 0; k < 6000 * f && n < 650 * f; k++) {
    const [x, z] = around(85, 1.35);
    if (put(pickTree(), x, z, 2.3 + Math.random() * 1.1, 1.5, 0.72)) n++;
  }
  for (const [tpl, mats] of perTpl) {
    const im = new THREE.InstancedMesh(tpl.geo, mat, mats.length);
    mats.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
    im.frustumCulled = false; // 인스턴스가 넓게 퍼져 있어 템플릿 기준 컬링이 틀림
    scene.add(im);
  }
}

/* =========================================================
 *  아이템
 * ========================================================= */
const texCache = {};
function emojiTex(type) {
  if (texCache[type]) return texCache[type];
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = ITEM_TYPES[type].bg; x.fillRect(0, 0, 64, 64);
  x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 6; x.strokeRect(3, 3, 58, 58);
  x.drawImage(pxCanvas(ITEM_TYPES[type].px, 4), 8, 8);          // 픽셀아트 아이콘 (48px)
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
  return (texCache[type] = t);
}
function spawnItems(count) {
  items = [];
  const used = [], gap = count ? trackLen * 0.84 / count * 0.5 : 0;
  for (let k = 0; k < count; k++) {
    let d, tries = 0;
    do { d = rand(0.08, 0.92) * trackLen; tries++; } while (tries < 25 && used.some(x => Math.abs(x - d) < gap));
    used.push(d);
    const type = ITEM_KEYS[randInt(0, ITEM_KEYS.length - 1)];
    const lat = rand(-(trackW / 2 - 1.5), trackW / 2 - 1.5);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshBasicMaterial({ map: emojiTex(type) }));
    frameAt(d, TF);
    mesh.position.copy(TF.p).addScaledVector(TF.s, lat); mesh.position.y += 1;
    scene.add(mesh);
    items.push({ d, lat, type, mesh, taken: false, ph: Math.random() * 6 });
  }
}

/* =========================================================
 *  러너
 * ========================================================= */
let G = null;
function initGeos() {
  if (G) return;
  G = { ball: new THREE.SphereGeometry(0.32, 14, 10), fuse: new THREE.CylinderGeometry(0.04, 0.04, 0.16, 6),
        spark: new THREE.SphereGeometry(0.08, 8, 6), blast: new THREE.SphereGeometry(1, 18, 12),
        ring: new THREE.RingGeometry(0.88, 1, 40),
        bombMat: new THREE.MeshLambertMaterial({ color: 0x222831 }), fuseMat: new THREE.MeshLambertMaterial({ color: 0xc8a165 }),
        sparkMat: new THREE.MeshBasicMaterial({ color: 0xffb703 }),
        waterMat: new THREE.MeshLambertMaterial({ color: 0x4dabf7, transparent: true, opacity: 0.85 }) };
}

const PERSIST = new Set();          // 경기 사이에 재사용하는 텍스처 (dispose 제외)
function shade(hex, f) { // f>0 밝게, f<0 어둡게
  const n = parseInt(hex.slice(1), 16), t = f < 0 ? 0 : 255, k = Math.abs(f);
  const ch = v => Math.round(v + (t - v) * k);
  return `rgb(${ch(n >> 16)},${ch(n >> 8 & 255)},${ch(n & 255)})`;
}
const VOX_P = 0.05;                // 복셀 모델 단위(1칸 = 5cm)
let voxNoise = null;
function pixelNoise(w, h, paint) { // 원본 faceTex와 같은 회색 픽셀 노이즈 (곱해서 색을 냄)
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
    const n = Math.round((0.88 + Math.random() * 0.12) * 255);
    g.fillStyle = `rgb(${n},${n},${n})`; g.fillRect(x, y, 1, 1);
  }
  if (paint) paint(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
  PERSIST.add(t);
  return t;
}
// 박스 목록 → 정점 색이 들어간 지오메트리 하나
function mergeBoxes(list) {
  const pos = [], nor = [], uv = [], col = [], idx = [], c = new THREE.Color();
  let off = 0;
  for (const [w, h, d, x, y, z, hex] of list) {
    const g = new THREE.BoxGeometry(w * VOX_P, h * VOX_P, d * VOX_P);
    g.translate(x * VOX_P, y * VOX_P, z * VOX_P);
    const n = g.attributes.position.count;
    pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...g.attributes.uv.array);
    c.set(hex);
    for (let k = 0; k < n; k++) col.push(c.r, c.g, c.b);
    for (const k of g.index.array) idx.push(k + off);
    off += n; g.dispose();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx); geo.userData.keep = true;
  return geo;
}

/* =========================================================
 *  리볼트 자동차: Voxel Cars 14종 (박스 구성 그대로, 차체 색만 바꿔 씀)
 *  - 차 한 대 = 정점 색 지오메트리 1개 (차종·색 조합마다 한 번만 만들어 공유) → 200대도 가벼움
 *  - 1~14번째 주자: 차종 14가지 원래 색 / 15번째부터: 같은 차종을 다른 색으로
 *    차종마다 색 20가지 → 탱크(국방색 고정, 중복 허용)를 뺀 13종은 200대까지 (차종, 색) 조합이 겹치지 않음
 *  - 모델 정면 = +x (러너 정면과 같음), 바닥 = y 0
 * ========================================================= */
const CAR_SCALE = 1.1;
const CAR = (() => {
  const GLASS = '#2f4a63', TIRE = '#1f1f22', DARK = '#2b2b2e', CHROME = '#d9dde2', HEAD = '#fbf6dc', TAIL = '#c0231c', AMBER = '#f5a21c', WHITE = '#f2f1ec';
  let L = null;                                                   // 지금 만드는 차의 박스 목록
  const b = (col, [w, h, d], [x, y, z]) => L.push([w, h, d, x, y, z, col]);   // (원본의 면 그림 인자는 무시)
  const pair = (col, s, [x, y, z]) => [1, -1].forEach(k => b(col, s, [x, y, k * z]));
  function wheels(xs, hz, r, tw, { hub = '#a3a7ab', white = false } = {}) {
    xs.forEach(x => [1, -1].forEach(s => {
      b(TIRE, [2 * r, 2 * r - 2, tw], [x, r, s * hz]);
      b(TIRE, [2 * r - 2, 2 * r, tw], [x, r, s * hz]);
      if (white) b(WHITE, [r * 1.35, r * 1.35, tw + 0.2], [x, r, s * hz]);
      b(hub, [r * 0.8, r * 0.8, tw + 0.4], [x, r, s * hz]);
    }));
  }
  function cabin(col, { x, len, y, h, w, roofLen, roofX, pillars }) {
    b(GLASS, [len, h, w - 0.6], [x, y + h / 2, 0]);
    b(col, [roofLen, 1.2, w], [roofX, y + h + 0.6, 0]);
    pillars.forEach(px => [1, -1].forEach(s => b(col, [1.2, h, 0.8], [px, y + h / 2, s * (w / 2 - 0.3)])));
  }
/* ---------- cars (front = +x) ---------- */
function f1(C) {
  const R = C;
  wheels([13], 10, 4, 4, { hub: DARK });
  wheels([-13], 10, 4.6, 5.4, { hub: DARK });
  b(DARK, [34, 1, 14], [0, 1.5, 0]);
  b(R, [20, 4, 8], [2, 4, 0]);
  b(R, [12, 2.6, 4], [17, 4, 0]);
  b(R, [3, 2, 4], [24, 3.5, 0]);
  b(WHITE, [15, 0.3, 1.2], [18, 5.4, 0]);
  b(DARK, [4, 1, 22], [23, 1.5, 0]);
  pair(R, [4, 3, 1], [23, 2.5, 11]);
  b(R, [12, 4, 16], [-3, 4, 0]);
  pair(DARK, [0.4, 2, 3], [3.2, 4.5, 6.5]);
  b(R, [12, 4, 6], [-8, 8, 0]);
  b(DARK, [5, 0.6, 4], [4, 6.3, 0]);
  b('#f7cc1e', [3, 3, 3], [3, 7.5, 0]);
  b(DARK, [0.4, 1, 2.6], [4.6, 7.9, 0]);
  b(DARK, [6, 0.8, 4.4], [4, 9.6, 0]);
  b(DARK, [0.8, 3.4, 0.8], [7, 7.9, 0]);
  b(DARK, [3, 3, 4], [-0.5, 9.5, 0]);
  pair(R, [6, 7, 1], [-19, 8.5, 8]);
  b(DARK, [5, 1.2, 15], [-19, 11, 0]);
  b(DARK, [4, 1, 15], [-19, 7, 0]);
  b(TAIL, [0.4, 1, 2], [-21.7, 4, 0]);
}
function gt(C) {
  const W = C, B = C === '#2f6fd1' ? WHITE : '#2f6fd1';
  wheels([13, -13], 8.4, 4, 4, { hub: DARK });
  b(W, [42, 4, 17], [0, 4, 0]);
  pair(W, [10, 4.6, 1.4], [13, 5.5, 8.7]);
  pair(W, [10, 4.6, 1.4], [-13, 5.5, 8.7]);
  b(W, [14, 1.5, 16], [13, 6.75, 0]);
  b(W, [12, 1.5, 16], [-15, 6.75, 0]);
  cabin(W, { x: -2, len: 16, y: 6, h: 5, w: 15, roofLen: 9, roofX: -4, pillars: [5.4, -9.4] });
  [1.6, -1.6].forEach(z => {
    b(B, [14, 0.3, 2], [13, 7.65, z]);
    b(B, [9, 0.3, 2], [-4, 12.35, z]);
    b(B, [12, 0.3, 2], [-15, 7.65, z]);
  });
  const seven = (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(3, 1, 6, 1.5); g.fillRect(7, 2.5, 2, 1.5); g.fillRect(6, 4, 2, 1.5); g.fillRect(5, 5.5, 2, 2); };
  [1, -1].forEach(s => b(B, [6, 4.2, 0.3], [-1, 4.4, s * 8.65], { pz: seven, nz: seven }, 2));
  b(DARK, [4, 0.8, 19], [20, 1.9, 0]);
  b(DARK, [3, 1.6, 15], [-21.2, 2.6, 0]);
  pair(DARK, [1, 4, 1], [-18, 9.5, 4]);
  b(DARK, [5, 1, 20], [-18.5, 12, 0]);
  pair(DARK, [5, 3, 0.6], [-18.5, 12, 10]);
  pair(HEAD, [0.4, 1.2, 3], [21.1, 5.2, 5.8]);
  pair(TAIL, [0.4, 1.2, 4], [-21.1, 5.4, 5.6]);
}
function sports(C) {
  const Y = C, YD = shade(C, -0.15);
  wheels([11, -11], 6.8, 3.5, 3.4);
  b(Y, [36, 4, 15], [0, 4.5, 0]);
  b(Y, [12, 1, 14], [11, 7, 0]);
  pair(Y, [8, 1.4, 2.2], [11, 7.2, 6.4]);
  pair(Y, [8, 1.4, 2.2], [-11, 7.2, 6.4]);
  b(Y, [11, 1, 14], [-12.5, 7, 0]);
  b(GLASS, [0.8, 3.4, 12.4], [3.2, 8.7, 0]);
  b(DARK, [1.2, 0.8, 13], [3.2, 10.8, 0]);
  pair(DARK, [1.2, 3.4, 0.6], [3.2, 8.7, 6.4]);
  b(DARK, [10, 0.6, 12], [-2, 6.8, 0]);
  pair('#8b5a2f', [3, 2, 4], [-3, 7.8, 3]);
  pair('#8b5a2f', [1.4, 4, 4], [-5, 8.8, 3]);
  pair(YD, [2, 2.6, 4], [-8, 8.6, 3]);
  b(DARK, [0.6, 2, 2], [1, 8.2, 3]);
  pair(HEAD, [0.4, 1.4, 3], [18.1, 5.6, 5]);
  pair(TAIL, [0.4, 1.2, 3.4], [-18.1, 5.6, 5]);
  pair('#8d9196', [1.4, 1, 1], [-18.4, 2.8, 3]);
  pair(DARK, [36.2, 0.5, 0.2], [0, 4.5, 7.55]);
}
function supercar(C) {
  const O = C;
  wheels([12.5, -12], 8, 3.8, 4.4, { hub: DARK });
  b(O, [40, 3.5, 18], [0, 3.8, 0]);
  b(O, [12, 1, 17], [12, 6.05, 0]);
  b(O, [6, 1, 17], [8, 7.05, 0]);
  b(GLASS, [3, 2, 13.4], [5.5, 8.5, 0]);
  cabin(O, { x: -1, len: 12, y: 7.5, h: 3.4, w: 14, roofLen: 7, roofX: -2, pillars: [4.4] });
  b(O, [14, 2.6, 16], [-12, 6.85, 0]);
  [-8, -11, -14].forEach(x => b(DARK, [1, 0.3, 12], [x, 8.2, 0]));
  pair(DARK, [6, 2.4, 0.4], [-5, 5.2, 9.2]);
  pair(DARK, [1, 1.6, 1], [-18.5, 8.9, 5]);
  b(DARK, [4, 0.8, 18], [-19, 10.1, 0]);
  b(DARK, [2, 0.8, 18], [20, 2.4, 0]);
  b(DARK, [1, 1.6, 14], [-20.3, 2.8, 0]);
  pair(HEAD, [0.4, 0.8, 4], [20.2, 5, 6]);
  pair(TAIL, [0.4, 0.8, 6], [-20.2, 5.4, 5.5]);
}
function sedan(C) {
  const S = C;
  wheels([12.5, -12.5], 7.4, 3.6, 3.4);
  b(S, [40, 5, 16], [0, 5, 0]);
  cabin(S, { x: -1, len: 18, y: 7.5, h: 5, w: 15, roofLen: 11, roofX: -1.5, pillars: [7.4, -1.5, -9.4] });
  pair(S, [1.4, 1, 1.2], [7, 8.3, 8.2]);
  b(DARK, [0.4, 1.6, 6], [20.1, 5.6, 0]);
  pair(HEAD, [0.4, 1.4, 3.4], [20.1, 6, 5.4]);
  pair(TAIL, [0.4, 1.4, 3.6], [-20.1, 6.2, 5.4]);
  b('#8d9196', [1, 1.6, 16.4], [20, 3.2, 0]);
  b('#8d9196', [1, 1.6, 16.4], [-20, 3.2, 0]);
  pair('#8d9196', [1.4, 0.4, 0.2], [2, 6.6, 8.05]);
  pair('#8d9196', [1.4, 0.4, 0.2], [-5, 6.6, 8.05]);
}
function cadillac(C) {
  const M = C, V = C === '#f2f1ec' ? '#7a1f2b' : '#ece2c6';
  wheels([15.5, -15], 8, 3.8, 3.6, { hub: CHROME, white: true });
  b(M, [50, 5.5, 18], [0, 5.25, 0]);
  b(CHROME, [50.2, 0.4, 18.3], [0, 6.2, 0]);
  b(CHROME, [1.5, 2, 18.6], [25.5, 3.5, 0]);
  b(CHROME, [1.5, 2, 18.6], [-25.5, 3.5, 0]);
  const slats = (g, w, h) => { g.fillStyle = 'rgba(30,30,32,0.9)'; for (let x = 1; x < w - 1; x += 2) g.fillRect(x, 1, 1, h - 2); };
  b(CHROME, [0.4, 3, 8], [25.1, 5.6, 0], { px: slats }, 2);
  pair(HEAD, [0.4, 1.3, 3.6], [25.1, 5.9, 6.6]);
  b(CHROME, [1, 1.2, 0.6], [23, 8.6, 0]);
  cabin(V, { x: -3, len: 20, y: 8, h: 4.5, w: 16.5, roofLen: 14, roofX: -5, pillars: [6.4] });
  b(V, [5, 4.5, 17], [-10.5, 10.25, 0]);
  b(GLASS, [0.4, 3, 12], [-13.2, 10.3, 0]);
  pair(CHROME, [1, 0.6, 0.2], [-10.5, 10.4, 8.6]);
  pair(TAIL, [0.4, 4, 2], [-25.1, 5.5, 8]);
}
function jeep(C) {
  const G = C, BK = DARK;
  wheels([11, -11], 8.4, 5, 4.4, { hub: '#8d9196' });
  b(G, [30, 6, 16], [0, 8, 0]);
  b(G, [11, 1, 15], [10, 11.5, 0]);
  const slots = (g, w, h) => { g.fillStyle = 'rgba(25,25,27,0.95)'; for (let i = 0; i < 7; i++) g.fillRect(4 + i * 3, 3, 2, 6); };
  b(G, [0.6, 6, 13], [15.3, 8.5, 0], { px: slots }, 2);
  pair(HEAD, [0.4, 2.4, 2.4], [15.7, 9.5, 5.2]);
  pair(BK, [9, 1, 2.6], [11, 10.6, 8.4]);
  pair(BK, [9, 1, 2.6], [-11, 10.6, 8.4]);
  b(BK, [1.6, 2, 18], [16.4, 5.6, 0]);
  b(BK, [1.4, 2, 17], [-15.6, 5.6, 0]);
  b(GLASS, [0.6, 5, 13.6], [4.5, 14.5, 0]);
  b(G, [1.2, 1, 16], [4.5, 17.5, 0]);
  pair(G, [1.2, 6, 1], [4.5, 14, 7.5]);
  b(BK, [18, 6, 16], [-6.5, 14, 0]);
  b(GLASS, [5.4, 3, 16.3], [-1.6, 14.4, 0]);
  b(GLASS, [6, 3, 16.3], [-9.6, 14.4, 0]);
  b(TIRE, [2.6, 8, 6], [-16.6, 11, 0]);
  b(TIRE, [2.6, 6, 8], [-16.6, 11, 0]);
  b('#8d9196', [2.9, 3.6, 3.6], [-16.6, 11, 0]);
  pair(BK, [1, 1.4, 1.4], [5, 12.6, 8.6]);
}
function hatchback(C) {
  const T = C;
  wheels([10.5, -10], 6.8, 3.4, 3.2);
  b(T, [32, 5, 15], [0, 4.9, 0]);
  b(T, [7, 0.8, 14], [12.5, 7.8, 0]);
  cabin(T, { x: -2.5, len: 21, y: 7.4, h: 5.2, w: 14, roofLen: 16, roofX: -5, pillars: [7.4, -2, -12.4] });
  pair(T, [1.4, 1, 1.2], [7, 8.2, 7.6]);
  b(DARK, [0.4, 1.4, 6], [16.1, 5.4, 0]);
  pair(HEAD, [0.4, 1.4, 3], [16.1, 6, 5]);
  pair(TAIL, [0.4, 2, 2], [-16.1, 7, 6]);
  b(DARK, [1, 1.6, 15.4], [16, 3.1, 0]);
  b(DARK, [1, 1.6, 15.4], [-16, 3.1, 0]);
  b(T, [2, 0.8, 13], [-12.6, 13.6, 0]);
}
function suv(C) {
  const N = C;
  wheels([13, -13], 8.2, 4.4, 4);
  b(N, [40, 7, 18], [0, 6.5, 0]);
  b(DARK, [40.2, 2, 18.2], [0, 3.8, 0]);
  pair(DARK, [11, 1.2, 1], [13, 9.4, 8.8]);
  pair(DARK, [11, 1.2, 1], [-13, 9.4, 8.8]);
  b(N, [10, 1, 17], [14.5, 10.5, 0]);
  cabin(N, { x: -3.5, len: 25, y: 10, h: 5.5, w: 17, roofLen: 23, roofX: -4.5, pillars: [8.4, -2, -9, -15.4] });
  pair(DARK, [21, 0.8, 1], [-4.5, 17.2, 7.4]);
  b(DARK, [0.4, 3, 9], [20.1, 7.6, 0]);
  pair(HEAD, [0.4, 1.2, 3.4], [20.1, 8.6, 6.6]);
  pair(TAIL, [0.4, 2.4, 2.4], [-20.1, 8.6, 7.4]);
  pair(N, [1.4, 1.2, 1.4], [8, 11, 9.4]);
}
function bus(C) {
  const Y = C;
  wheels([21, -19], 9, 4.2, 4, { hub: DARK });
  b(Y, [54, 18, 20], [-5, 12.5, 0]);
  b(Y, [10, 6, 16], [27, 7.5, 0]);
  b(WHITE, [54, 1, 20], [-5, 22, 0]);
  b(GLASS, [50, 5, 20.3], [-6, 15.5, 0]);
  for (let x = -30; x <= 18; x += 5) b(Y, [1, 5, 20.4], [x, 15.5, 0]);
  b(GLASS, [0.4, 6, 17], [22.1, 15.5, 0]);
  b(GLASS, [0.4, 5, 14], [-32.1, 15.5, 0]);
  [6, 9, 11.6].forEach(y => b(DARK, [54.2, 0.6, 20.3], [-5, y, 0]));
  b(GLASS, [4, 11, 0.3], [18.5, 9.5, 10.15]);
  b(DARK, [0.4, 4, 7], [32.1, 7.5, 0]);
  pair(HEAD, [0.4, 1.6, 2], [32.1, 8, 5.4]);
  b(DARK, [1.5, 2, 18.4], [32.5, 4.4, 0]);
  b(DARK, [1.5, 2, 20.4], [-32.6, 4.4, 0]);
  pair(TAIL, [0.4, 1.2, 2], [22.1, 20.4, 7.4]);
  pair(AMBER, [0.4, 1.2, 2], [22.1, 20.4, 4.4]);
  pair(TAIL, [0.4, 2, 2], [-32.1, 8, 7.6]);
  b(TAIL, [3, 3, 0.4], [14, 15.5, 10.5]);
}
function police(C) {
  sedan(C);
  const ST = C === '#2f6fd1' || C === '#2c4a7a' ? '#d8322a' : '#2f6fd1';   // 차체가 파랑이면 띠는 빨강
  b(ST, [40.2, 1.6, 16.2], [0, 5.4, 0]);
  b('#f7cc1e', [40.2, 0.5, 16.2], [0, 4.3, 0]);
  b(ST, [9, 0.3, 16.1], [15.5, 7.6, 0]);
  b(DARK, [3, 0.8, 12], [-1.5, 14.1, 0]);
  b('#e0382a', [3, 1.4, 5], [-1.5, 15.1, 3.2]);
  b('#2f7ae0', [3, 1.4, 5], [-1.5, 15.1, -3.2]);
  b(DARK, [1.4, 3, 10], [20.6, 4.6, 0]);
}
function taxi(C) {
  sedan(C);
  for (let k = 0; k < 30; k++) b(k % 2 ? '#ffffff' : '#1d1d1f', [1, 1.2, 16.2], [-15.5 + k, 6, 0]);   // 체커 띠
  b(WHITE, [6, 2.4, 3], [-1.5, 15, 0]);
  b(DARK, [6.4, 0.6, 3.4], [-1.5, 13.9, 0]);
}
function fireTruck(C) {
  const R = C;
  wheels([20, -10, -18], 9, 4.4, 4, { hub: CHROME });
  b(R, [14, 14, 20], [21, 10.5, 0]);
  b(GLASS, [0.4, 5, 17], [28.1, 13.4, 0]);
  b(GLASS, [7, 4.4, 20.3], [23, 13.4, 0]);
  b(R, [40, 12, 20], [-8, 9.5, 0]);
  [-22, -12, 2].forEach(x => b(CHROME, [8, 8, 20.3], [x, 10.5, 0]));
  b(R === WHITE ? '#d8322a' : WHITE, [54.2, 1, 20.4], [1, 5.6, 0]);
  b(CHROME, [1.5, 2, 20], [28.6, 4.6, 0]);
  b(CHROME, [0.4, 4, 8], [28.1, 7.4, 0]);
  pair(HEAD, [0.4, 1.6, 2.6], [28.1, 7.4, 7]);
  b(DARK, [3, 0.8, 16], [24, 17.9, 0]);
  b('#e0382a', [3, 1.4, 6], [24, 18.9, 4]);
  b('#2f7ae0', [3, 1.4, 6], [24, 18.9, -4]);
  b('#8d9196', [7, 2, 7], [-22, 16.5, 0]);
  pair(CHROME, [44, 1, 1], [-2, 18.2, 4]);
  for (let x = -22; x <= 18; x += 3) b(CHROME, [0.8, 0.8, 8], [x, 18.2, 0]);
  b(DARK, [2, 3, 6], [16, 16.5, 0]);
  pair(TAIL, [0.4, 2, 2], [-28.1, 6.6, 8.6]);
  b('#f7cc1e', [3, 4, 4], [-6, 7, 10.6]);
}
function tank() {                 // 탱크는 항상 원래 국방색 (색 변형 없음)
  const O = '#5f6e3a', OD = '#46542a';
  pair('#2b2b2e', [44, 8, 6], [0, 4.5, 11]);
  for (let x = -16; x <= 16; x += 6.4) pair('#6f7377', [4.6, 4.6, 6.4], [x, 4, 11]);
  pair('#55585c', [4, 4, 6.4], [21, 5.4, 11]);
  pair(O, [46, 1, 7], [0, 9.2, 11]);
  b(O, [40, 7, 16], [0, 7.5, 0]);
  b(O, [6, 4, 16], [21, 7.5, 0]);
  b(O, [20, 6, 18], [-2, 14, 0]);
  b(OD, [14, 1.2, 14], [-3, 17.6, 0]);
  b('#3e4a26', [4, 1, 4], [-5, 18.6, 3.5]);
  b(OD, [4, 5, 8], [9.5, 14, 0]);
  b(O, [26, 2, 2], [24, 14.5, 0]);
  b(OD, [3, 3, 3], [37.5, 14.5, 0]);
  b(DARK, [0.6, 12, 0.6], [-10, 23, -5]);
  [[-12, 4], [8, -4], [-4, -5]].forEach(([x, z]) => b(OD, [8, 0.3, 5], [x, 11.15, z]));
  b('#7b8a4c', [6, 0.3, 5], [4, 17.15, -4]);
}


function bicycle(C) {           // 자전거 + 라이더 (프레임·저지 색 = C)
  const SKIN = '#e9b98f', r = 4.6;
  [9, -9].forEach(x => {          // 바퀴: 얇은 타이어 + 림 + 허브
    b(TIRE, [2 * r, 2 * r - 2.4, 1], [x, r, 0]); b(TIRE, [2 * r - 2.4, 2 * r, 1], [x, r, 0]);
    b(CHROME, [2 * r - 3, 2 * r - 3, 0.6], [x, r, 0]); b(DARK, [1.4, 1.4, 1.8], [x, r, 0]);
  });
  b(C, [14, 1.2, 1.2], [0, 8.4, 0]);           // 탑튜브
  b(C, [1.2, 6.4, 1.2], [-3, 6.2, 0]);         // 시트튜브
  b(C, [9, 1.2, 1.2], [-5.5, 4.8, 0]);         // 체인스테이
  b(C, [10, 1.2, 1.2], [2.5, 5.2, 0]);         // 다운튜브
  b(C, [1.2, 7.4, 1.2], [7.6, 7.4, 0]);        // 포크
  b(DARK, [4, 1, 2.4], [-3.6, 10.2, 0]);       // 안장
  b(DARK, [1, 1, 7], [7.6, 11.6, 0]);          // 핸들
  b(DARK, [3, 0.8, 1], [-0.4, 3.4, 1.5]); b(DARK, [3, 0.8, 1], [-0.4, 5.8, -1.5]);   // 페달
  b('#2d3a55', [2.2, 6.4, 1.8], [-1.6, 7.4, 1.5]); b('#2d3a55', [2.2, 5, 1.8], [-1.2, 8.4, -1.5]);   // 다리
  b(C, [7.4, 6.6, 4.4], [0.8, 14.2, 0]);       // 몸통 (앞으로 숙임)
  pair(C, [6, 1.6, 1.4], [5.2, 13.4, 2.7]);    // 팔
  b(SKIN, [3.4, 3.4, 3.4], [5, 18.8, 0]);      // 머리
  b(WHITE, [4.4, 1.8, 4], [4.8, 20.9, 0]);     // 헬멧
}
  const TYPES = [
    { name: 'F1', fn: f1, color: '#d8322a' },        { name: 'GT', fn: gt, color: '#f2f1ec' },
    { name: '스포츠카', fn: sports, color: '#f7cc1e' }, { name: '슈퍼카', fn: supercar, color: '#f27a1a' },
    { name: '세단', fn: sedan, color: '#c3c8cf' },     { name: '캐딜락', fn: cadillac, color: '#7a1f2b' },
    { name: '해치백', fn: hatchback, color: '#3fb5a3' }, { name: '지프', fn: jeep, color: '#5f7a3a' },
    { name: 'SUV', fn: suv, color: '#2c4a7a' },        { name: '스쿨버스', fn: bus, color: '#f5b81c' },
    { name: '경찰차', fn: police, color: '#f2f1ec' },   { name: '택시', fn: taxi, color: '#f5b81c' },
    { name: '소방차', fn: fireTruck, color: '#d8322a' }, { name: '탱크', fn: tank, color: '#5f6e3a', fixed: true },
    { name: '자전거', fn: bicycle, color: '#2f6fd1' },
  ];
  // 차체 색 20가지 (서로 잘 구분되게)
  const PALETTE = ['#d8322a', '#f2f1ec', '#f7cc1e', '#f27a1a', '#c3c8cf', '#7a1f2b', '#3fb5a3', '#5f7a3a', '#2c4a7a', '#2f6fd1',
                   '#2b2b2e', '#ef6fa3', '#7c4dcc', '#8fd14f', '#5bc0eb', '#8b5a2f', '#a8e6cf', '#ff7f6e', '#c9a227', '#1f8a70'];
  // 차종별 색 순서: 원래 색 먼저, 나머지는 차종마다 다른 지점부터 돌려서 같은 바퀴에 같은 색이 몰리지 않게
  const COLORS = TYPES.map((t, ti) => {
    if (t.fixed) return [t.color];                                  // 탱크: 색 고정 (유일하게 중복 허용)
    const rest = PALETTE.filter(c => c !== t.color), k = (ti * 3) % rest.length;
    return [t.color, ...rest.slice(k), ...rest.slice(0, k)];
  });
  const cache = new Map();
  function geo(ti, color) {
    const key = ti + color;
    if (!cache.has(key)) { L = []; TYPES[ti].fn(color); const g = mergeBoxes(L); g.computeBoundingBox(); g.userData.keep = true; cache.set(key, g); }
    return cache.get(key);
  }
  // i번째 주자의 차종·색
  function spec(i) {
    const ti = i % TYPES.length, cs = COLORS[ti];
    return { ti, type: TYPES[ti].name, color: cs[Math.floor(i / TYPES.length) % cs.length] };
  }
  return { TYPES, COLORS, spec, geo };
})();
function carMesh(ti, color, mat) {
  if (!voxNoise) voxNoise = pixelNoise(8, 8);
  const m = new THREE.Mesh(CAR.geo(ti, color), mat || new THREE.MeshLambertMaterial({ vertexColors: true, map: voxNoise }));
  m.scale.setScalar(CAR_SCALE);
  return m;
}

function makeRunner(name, i) {
  const sp = CAR.spec(race && race.cars ? race.cars[i] : i);   // 참가자 모드: 방장이 정해 준 차 번호
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  if (!voxNoise) voxNoise = pixelNoise(8, 8);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: voxNoise });   // 부스트·폭주 발광용 러너별 재질
  const car = carMesh(sp.ti, sp.color, mat); body.add(car);
  if (NYC.headGlow) { const hl = new THREE.Sprite(NYC.headGlow); hl.position.set(1.0, 0.5, 0); hl.scale.setScalar(1.7); hl.userData.noShadow = true; body.add(hl); }
  const label = document.createElement('div');
  label.className = 'lbl'; label.textContent = name;
  label.style.borderLeftColor = sp.color;
  $('labels').append(label);
  return {
    name, idx: i, color: new THREE.Color(sp.color).getHex(), car: sp.type + ' ' + sp.color, root, body, mats: [mat], label,
    labelY: CAR.geo(sp.ti, sp.color).boundingBox.max.y * CAR_SCALE + 0.55, spin: 0,
    d: 0, lat: 0, latTarget: 0, zNext: rand(0.5, 1.8),
    speed: 0, target: rand(7, 12), tNext: rand(0.3, 1.2), ms: 0,
    phase: rand(0, 6.28), state: 'run', downT: 0,
    fxBoost: 0, fxRage: 0, magnet: null,
    finished: false, finOrder: 0, stopD: 0, finSide: 1,
  };
}

/* =========================================================
 *  경기 시작 / 정리
 * ========================================================= */
function parseNames(s) { return s.split(/[\n,]+/).map(x => x.trim()).filter(Boolean); }

function startFromSetup() {
  cfg.names = $('names').value;
  cfg.mode = $('mode').value;
  cfg.map = 'city';
  cfg.len = $('len').value;
  cfg.items = clamp(parseInt($('items').value) || 0, 0, 60);
  const names = parseNames(cfg.names);
  $('msg').textContent = '';
  if (names.length < 2) { $('msg').textContent = '참가자를 2명 이상 입력하세요.'; return; }
  if (names.length > MAX_N) { $('msg').textContent = '최대 ' + MAX_N + '명까지 가능합니다.'; return; }
  $('items').value = cfg.items;
  // 순위 게임: 시상대(3위)까지 정해지면 경기 종료. 2명이면 2위까지
  const podiumN = Math.min(3, names.length - 1);
  saveCfg();
  const st = $('seed').value.trim();
  const sd = st === '' ? (Math.random() * 0xFFFFFFFF) >>> 0 : (/^\d+$/.test(st) ? (Number(st) >>> 0) : hashSeed(st));
  beginRace({ names, winN: podiumN, mode: cfg.mode, items: cfg.items, map: cfg.map, len: cfg.len }, sd);
}


/* =========================================================
 *  v2 그래픽: 하늘 · 햇빛 그림자 · 구름 · 파티클 (모두 화면 전용 → Math.random, 경기 결과와 무관)
 * ========================================================= */
const SUN_DIR = new THREE.Vector3(45, 70, 25).normalize();
const SHADOW_R = 80, SHADOW_MAP = 2048;                   // 카메라가 보는 곳 주변 ±80m만 그림자
let sunLight = null, hemiLight = null, skyDome = null, sunSprite = null, cloudMesh = null, camShake = 0;
let sunTexCache = null, composer = null, renderPass = null, bloomPass = null, envRT = null;
/* 시간대: 해 방향·색, 하늘, 안개, 노출, 창문·가로등 밝기, 빛 번짐 */
const TOD = {
  golden: { name: '노을',   sun: [-0.90, 0.30, 0.30], sunC: 0xffb26b, sunI: 3.4, skyC: 0xb9c8ee, gndC: 0x8a7466, hemiI: 2.0,  top: 0x3d68b8, hor: 0xffc890, glow: 0xff9a4a, fog: 0xe6b58e, fogN: 80,  fogF: 600, exp: 1.0,  win: 0.45, lamp: 0.45, bloom: 0.22 },
  midday: { name: '한낮',   sun: [0.42, 0.84, 0.30],  sunC: 0xfff2dc, sunI: 3.2, skyC: 0xcfe2ff, gndC: 0x8d9096, hemiI: 1.9,  top: 0x2f86e6, hor: 0xcfe6f7, glow: 0xffffff, fog: 0xcfe3f2, fogN: 120, fogF: 680, exp: 0.9,  win: 0,    lamp: 0,    bloom: 0.08 },
  blue:   { name: '해질녘', sun: [-0.85, 0.12, 0.35], sunC: 0x8e9be0, sunI: 1.0, skyC: 0x7f93d6, gndC: 0x45424f, hemiI: 1.7,  top: 0x162452, hor: 0x7d78b4, glow: 0xff8a66, fog: 0x4d5890, fogN: 70,  fogF: 520, exp: 1.1,  win: 0.8,  lamp: 0.9,  bloom: 0.3 },
  night:  { name: '밤',     sun: [0.35, 0.62, -0.45], sunC: 0x93a8ff, sunI: 0.7, skyC: 0x4a5c9e, gndC: 0x24242e, hemiI: 1.2,  top: 0x04060e, hor: 0x1a2142, glow: 0x30407a, fog: 0x121732, fogN: 60,  fogF: 460, exp: 1.15, win: 1.0,  lamp: 1.2,  bloom: 0.36 },
};
let tod = 'golden';
try { const t = localStorage.getItem('rv-tod'); if (TOD[t]) tod = t; } catch (e) {}
const NYC = { mats: [], glass: [], lampGlow: null, lampPool: null, headGlow: null, carEm: 0 };   // 시간대에 따라 바뀌는 도시 재질
function skyColors(T) {                                   // 하늘 돔 정점 색: 지평선 → 천정 + 해 쪽 지평선 물듦
  const pos = skyDome.geometry.attributes.position, col = skyDome.geometry.attributes.color;
  const cH = new THREE.Color(T.hor), cZ = new THREE.Color(T.top), cG = new THREE.Color(T.glow), c = new THREE.Color();
  const sx = SUN_DIR.x, sz = SUN_DIR.z, sl = Math.hypot(sx, sz) || 1;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), k = clamp(y / 700, 0, 1), hl = Math.hypot(x, z) || 1;
    c.copy(cH).lerp(cZ, Math.pow(k, 0.55));
    const toward = Math.max(0, (x * sx + z * sz) / (hl * sl));
    c.lerp(cG, Math.pow(toward, 3) * Math.pow(1 - k, 2.5) * 0.75);
    col.setXYZ(i, c.r, c.g, c.b);
  }
  col.needsUpdate = true;
}
function applyTOD(key) {
  if (TOD[key]) tod = key;
  try { localStorage.setItem('rv-tod', tod); } catch (e) {}
  const T = TOD[tod];
  if (!scene) return;
  SUN_DIR.set(...T.sun).normalize();
  sunLight.color.setHex(T.sunC); sunLight.intensity = T.sunI;
  hemiLight.color.setHex(T.skyC); hemiLight.groundColor.setHex(T.gndC); hemiLight.intensity = T.hemiI;
  scene.background.setHex(T.hor); scene.fog.color.setHex(T.fog); scene.fog.near = T.fogN; scene.fog.far = T.fogF;
  skyColors(T);
  sunSprite.material.color.setHex(tod === 'night' ? 0xcfd8ff : T.sunC); sunSprite.scale.setScalar(tod === 'night' ? 60 : tod === 'midday' ? 150 : 230);
  sunSprite.visible = tod !== 'blue';
  renderer.toneMappingExposure = T.exp;
  if (bloomPass) bloomPass.strength = T.bloom;
  for (const m of NYC.mats) m.emissiveIntensity = T.win * (m.userData.winK || 1);
  if (NYC.lampGlow) { NYC.lampGlow.opacity = Math.min(1, T.lamp); NYC.lampGlow.visible = T.lamp > 0; }
  if (NYC.headGlow) { NYC.headGlow.opacity = Math.min(1, T.lamp * 0.9); NYC.headGlow.visible = T.lamp > 0; }
  NYC.carEm = tod === 'night' ? 0x23232b : tod === 'blue' ? 0x14141a : 0x000000;   // 밤에 차가 새까맣게 묻히지 않게
  if (NYC.lampPool) { NYC.lampPool.opacity = 0.32 * Math.min(1.2, T.lamp); NYC.lampPool.visible = T.lamp > 0.3; }
  // 유리 건물에 비치는 하늘: 지금 하늘 색으로 다시 구움
  if (NYC.glass.length) {
    const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
    es.add(new THREE.Mesh(skyDome.geometry, skyDome.material));
    const rt = pm.fromScene(es, 0, 1, 2000);
    for (const m of NYC.glass) { m.envMap = rt.texture; m.needsUpdate = true; }
    if (envRT) envRT.dispose(); envRT = rt; pm.dispose();
  }
  PFX.tint({ golden: 0.85, midday: 1, blue: 0.5, night: 0.32 }[tod]);       // 먼지·조각이 밤에 하얗게 뜨지 않게
  document.querySelectorAll('#todBar button').forEach(b => b.classList.toggle('on', b.dataset.tod === tod));
}
function setupAtmosphere() {
  const T = TOD[tod];
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  scene.background = new THREE.Color(T.hor);
  scene.fog = new THREE.Fog(T.fog, T.fogN, T.fogF);
  hemiLight = new THREE.HemisphereLight(T.skyC, T.gndC, T.hemiI); scene.add(hemiLight);
  // 햇빛 + 그림자 (그림자 영역은 매 프레임 카메라 초점으로 옮김)
  sunLight = new THREE.DirectionalLight(T.sunC, T.sunI);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(SHADOW_MAP, SHADOW_MAP);
  const sc = sunLight.shadow.camera;
  sc.left = sc.bottom = -SHADOW_R; sc.right = sc.top = SHADOW_R; sc.near = 1; sc.far = 600; sc.updateProjectionMatrix();
  sunLight.shadow.bias = -0.0005; sunLight.shadow.normalBias = 0.06;
  scene.add(sunLight, sunLight.target);
  // 하늘 돔
  const sg = new THREE.SphereGeometry(700, 32, 18);
  sg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(sg.attributes.position.count * 3), 3));
  skyDome = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
  skyDome.renderOrder = -10; skyDome.frustumCulled = false; skyDome.userData.noShadow = true; scene.add(skyDome);
  // 해 / 달 (부드러운 빛 번짐)
  if (!sunTexCache) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.14, 'rgba(255,255,255,0.95)');
    gr.addColorStop(0.3, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    sunTexCache = new THREE.CanvasTexture(cv); sunTexCache.colorSpace = THREE.SRGBColorSpace; PERSIST.add(sunTexCache);
  }
  sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTexCache, fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
  sunSprite.renderOrder = -9; scene.add(sunSprite);
  NYC.mats = []; NYC.glass = []; NYC.lampGlow = NYC.lampPool = null;
  NYC.headGlow = new THREE.SpriteMaterial({ map: nyTextures().glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false });   // 전조등
}
// 후처리(빛 번짐): 컴퓨터에서만. 폰(참가자)은 가볍게 바로 그림
function setupPost() {
  const phone = document.body.classList.contains('player') || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  if (phone) { composer = null; return; }
  if (!composer) {
    const rt = new THREE.WebGLRenderTarget(stageW, stageH, { type: THREE.HalfFloatType, samples: 4 });
    composer = new THREE.EffectComposer(renderer, rt);
    renderPass = new THREE.RenderPass(scene, camera);
    bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(stageW, stageH), 0.3, 0.55, 1.15);
    composer.addPass(renderPass); composer.addPass(bloomPass); composer.addPass(new THREE.OutputPass());
  }
  renderPass.scene = scene; renderPass.camera = camera;
  composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(stageW, stageH);
}
function renderFrame() { if (composer) composer.render(); else renderer.render(scene, camera); }
// 복셀 구름: 코스 주변 하늘에 흩어 놓고 천천히 흘려보냄
function buildClouds() {
  const smp = courseSamples(60), ms = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), R = Math.random;
  for (let i = 0; i < smp.length; i += 3) {
    for (let k = 0; k < 2; k++) {
      const cx = smp[i] + (R() - 0.5) * 520, cz = smp[i + 1] + (R() - 0.5) * 520, cy = 75 + R() * 45, sc = 0.8 + R() * 0.9;
      const n = 3 + (R() * 4 | 0);
      for (let j = 0; j < n; j++) {
        const w = (10 + R() * 14) * sc, h = (3 + R() * 3) * sc, d = (8 + R() * 10) * sc;
        m.compose(new THREE.Vector3(cx + (j - n / 2) * 7 * sc + R() * 4, cy + R() * 3, cz + (R() - 0.5) * 10 * sc), q, new THREE.Vector3(w, h, d));
        ms.push(m.clone());
      }
    }
  }
  const geo = new THREE.BoxGeometry(1, 1, 1);
  cloudMesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x9fb4c8, emissiveIntensity: 0.55 }), ms.length);
  ms.forEach((mm, i) => cloudMesh.setMatrixAt(i, mm));
  cloudMesh.frustumCulled = false; cloudMesh.userData.noShadow = true; scene.add(cloudMesh);
}
// 장면을 다 만든 뒤: 납작한 바닥류는 그림자를 받기만, 나머지는 드리우기도 함
function enableShadows() {
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.traverse(o => {
    // 색 텍스처는 sRGB 로 표시 (three 0.160 색 관리: 표시 안 하면 물 빠진 색으로 나옴)
    for (const m of [].concat(o.material || [])) if (m.map && m.map.colorSpace !== THREE.SRGBColorSpace) { m.map.colorSpace = THREE.SRGBColorSpace; m.map.needsUpdate = true; }
    if (!o.isMesh || o.userData.noShadow) return;
    setShadowFlags(o);
  });
}
function setShadowFlags(o) {
  const g = o.geometry;
  if (!g.boundingBox) g.computeBoundingBox();
  const h = (g.boundingBox.max.y - g.boundingBox.min.y) * o.scale.y;
  const mats = [].concat(o.material);
  const see = mats.some(m => m.transparent && m.opacity < 1);
  o.receiveShadow = !see;
  o.castShadow = !see && !o.userData.ground && h > 0.35;
}
const _sv1 = new THREE.Vector3(), _sv2 = new THREE.Vector3(), _sv3 = new THREE.Vector3();
function updateAtmosphere(rdt) {
  if (!sunLight) return;
  // 그림자 영역을 카메라 초점에 맞추되, 그림자 텍셀 단위로 맞춰 움직여 가장자리가 떨리지 않게
  const texel = SHADOW_R * 2 / SHADOW_MAP;
  const right = _sv1.set(0, 1, 0).cross(SUN_DIR).normalize(), up = _sv2.copy(SUN_DIR).cross(right);
  const t = _sv3.copy(camLook);
  const tx = t.dot(right), ty = t.dot(up);
  t.addScaledVector(right, Math.round(tx / texel) * texel - tx).addScaledVector(up, Math.round(ty / texel) * texel - ty);
  sunLight.target.position.copy(t);
  sunLight.position.copy(t).addScaledVector(SUN_DIR, 200);
  skyDome.position.copy(camera.position); skyDome.position.y = 0;
  sunSprite.position.copy(camera.position).addScaledVector(SUN_DIR, 600);
  if (cloudMesh) cloudMesh.position.x += rdt * 1.6;
  // 폭발 흔들림
  if (camShake > 0.002) {
    camera.position.x += (Math.random() - 0.5) * camShake; camera.position.y += (Math.random() - 0.5) * camShake; camera.position.z += (Math.random() - 0.5) * camShake;
    camShake *= Math.exp(-7 * rdt);
  }
}

/* ---------- 파티클: 작은 복셀 조각 (인스턴스 하나로 그림) ---------- */
const PFX = (() => {
  const MAX = 1400, P = [];
  let mesh = null;
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  function init() {
    P.length = 0;
    mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), MAX);
    mesh.setColorAt(0, col.set(0xffffff));          // 색 버퍼를 MAX 크기로 먼저 만든 뒤 개수를 0으로
    mesh.count = 0; mesh.frustumCulled = false; mesh.userData.noShadow = true;
    scene.add(mesh);
  }
  // o: x y z, vx vy vz, life, size, grav, drag, color(hex 숫자), grow(초당 크기 변화 배율)
  function add(o) { if (P.length < MAX) { o.t = 0; P.push(o); } }
  const R = (a, b) => a + Math.random() * (b - a);
  function burst(pos, n, colors, o = {}) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = R(o.sp0 ?? 1.5, o.sp1 ?? 5);
      add({ x: pos.x + R(-0.3, 0.3), y: pos.y + R(0, 0.5), z: pos.z + R(-0.3, 0.3),
            vx: Math.cos(a) * sp, vy: R(o.up0 ?? 2, o.up1 ?? 6), vz: Math.sin(a) * sp,
            life: R(o.life0 ?? 0.5, o.life1 ?? 1), size: R(o.size0 ?? 0.1, o.size1 ?? 0.22), grav: o.grav ?? 12, drag: o.drag ?? 0.6,
            color: colors[(Math.random() * colors.length) | 0], grow: o.grow ?? 0, spin: true });
    }
  }
  function update(rdt) {
    if (!mesh) return;
    let n = 0;
    for (let i = 0; i < P.length; i++) {
      const p = P[i]; p.t += rdt;
      if (p.t >= p.life) { P[i--] = P[P.length - 1]; P.pop(); continue; }
      const dk = Math.exp(-p.drag * rdt);
      p.vx *= dk; p.vz *= dk; p.vy = p.vy * dk - p.grav * rdt;
      p.x += p.vx * rdt; p.y += p.vy * rdt; p.z += p.vz * rdt;
      if (p.floor !== undefined && p.y < p.floor) { p.y = p.floor; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; }
      const k = p.t / p.life, sz = p.size * (1 + p.grow * p.t) * (k > 0.6 ? (1 - k) / 0.4 : 1);
      const e = m4.elements;
      e[0] = sz; e[5] = sz; e[10] = sz; e[12] = p.x; e[13] = p.y; e[14] = p.z;
      mesh.setMatrixAt(n, m4); mesh.setColorAt(n, col.setHex(p.color)); n++;
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  return { init, add, burst, update, R, get n() { return P.length; }, MAX, tint: v => { if (mesh) mesh.material.color.setScalar(v); } };
})();
const DUST = { trail: [0xcaa36e, 0xb98f5c, 0xdcb98a], track: [0xe3a48d, 0xd98c75, 0xf0c2b0], city: [0xb6b9c0, 0x9ea2aa, 0xcfd2d8] };
const FLAME = [0xffd43b, 0xff922b, 0xfff3bf, 0xff6b1a], RAGE = [0xff6b6b, 0xe03131, 0xffa8a8], STARS = [0xfff3bf, 0xffd43b, 0xffffff];
const CONFETTI = [0xff5a36, 0xffd43b, 0x4dabf7, 0x69db7c, 0xb197fc, 0xff8fab, 0xffffff];
// 달리는 차 뒤 먼지·배기, 부스트 불꽃, 스핀 별, 아이템 획득, 결승 색종이
function emitRaceFx(rdt) {
  if (rdt <= 0) return;
  const mapKey = race.map in DUST ? race.map : 'trail', dust = DUST[mapKey], R = PFX.R;
  const cam = camera.position;
  for (const r of runners) {
    const P0 = r.root.position;
    const near = (P0.x - cam.x) ** 2 + (P0.z - cam.z) ** 2 < 75 * 75;
    if (r.state === 'down' && !r.fxDown) { r.fxDown = true; if (near) PFX.burst({ x: P0.x, y: P0.y + 0.8, z: P0.z }, 14, STARS, { sp0: 1, sp1: 3.5, up0: 2.5, up1: 5.5, size0: 0.1, size1: 0.2 }); }
    if (r.state !== 'down') r.fxDown = false;
    if (r.finished && !r.fxFin) {
      r.fxFin = true;
      const win = finishers.includes(r);
      PFX.burst({ x: P0.x, y: P0.y + 1, z: P0.z }, win ? 70 : 10, CONFETTI, { sp0: 1, sp1: win ? 7 : 3, up0: 4, up1: win ? 11 : 6, life0: 1.2, life1: 2.4, grav: 7, drag: 1.4, size0: 0.1, size1: 0.2 });
    }
    if (!near || r.finished || r.state !== 'run' || r.ms < 2 || state !== 'running') continue;
    const fx = r.fxBoost > 0 ? 1 : r.fxRage > 0 ? 2 : 0;
    r.pAcc = (r.pAcc || 0) + rdt * (fx ? 46 : 3 + r.ms * 0.45);
    if (PFX.n > PFX.MAX - 250 && !fx) { r.pAcc = 0; continue; }             // 여유가 없으면 먼지는 건너뜀
    const yaw = r.root.rotation.y, fxX = Math.cos(yaw), fxZ = -Math.sin(yaw);  // 차 정면(+x) 방향
    while (r.pAcc >= 1) {
      r.pAcc -= 1;
      const side = R(-0.4, 0.4), bx = P0.x - fxX * 1.15 - fxZ * side, bz = P0.z - fxZ * 1.15 + fxX * side;
      if (fx) PFX.add({ x: bx, y: P0.y + R(0.25, 0.55), z: bz, vx: -fxX * R(2, 5) + R(-0.6, 0.6), vy: R(0.2, 1.6), vz: -fxZ * R(2, 5) + R(-0.6, 0.6),
                        life: R(0.25, 0.5), size: R(0.16, 0.3), grav: -1.5, drag: 2, color: (fx === 1 ? FLAME : RAGE)[(Math.random() * 3) | 0], grow: 0 });
      else PFX.add({ x: bx, y: P0.y + R(0.08, 0.25), z: bz, vx: -fxX * R(0.3, 1.4) + R(-0.5, 0.5), vy: R(0.4, 1.3), vz: -fxZ * R(0.3, 1.4) + R(-0.5, 0.5),
                     life: R(0.35, 0.7), size: R(0.12, 0.2), grav: -0.6, drag: 1.5, color: dust[(Math.random() * dust.length) | 0], grow: 1.6 });
    }
  }
  // 아이템 상자를 먹는 순간: 상자 색 조각이 튐
  for (const it of items) {
    if (it.taken && !it.fxTaken) { it.fxTaken = true; PFX.burst(it.mesh.position, 12, [parseInt(ITEM_TYPES[it.type].bg.slice(1), 16), 0xffffff], { sp0: 1, sp1: 4, up0: 2, up1: 5, life0: 0.4, life1: 0.8 }); }
    if (!it.taken) it.fxTaken = false;
  }
  // 승부가 난 뒤: 결승선 위에서 색종이가 흩날림
  if (state === 'ended' && endT < 4) {
    confAcc += rdt * 90;
    frameAt(trackLen, TF);
    while (confAcc >= 1) {
      confAcc -= 1;
      const u = R(-8, 10), l = R(-trackW / 2 - 2, trackW / 2 + 2);
      PFX.add({ x: TF.p.x + TF.t.x * u + TF.s.x * l, y: TF.p.y + R(7, 10), z: TF.p.z + TF.t.z * u + TF.s.z * l, vx: R(-1, 1), vy: R(-1, 0.5), vz: R(-1, 1),
                life: R(2, 3.2), size: R(0.1, 0.2), grav: 2.2, drag: 1.2, color: CONFETTI[(Math.random() * CONFETTI.length) | 0], grow: 0, floor: TF.p.y + 0.06 });
    }
  }
}
let confAcc = 0;

/* ---------- 미니맵: 도로 격자 + 코스 + 차 위치 (북쪽이 위) ---------- */
const MINI = (() => {
  let pts = null, cx = 0, cz = 0, span = 1, t = 0;
  const T1 = mkFrame();
  function reset() { pts = null; t = 0; }
  function draw(rdt) {
    t -= rdt; if (t > 0) return; t = 0.07;
    const cv = $('mini'); if (!cv || !scene || !cv.clientWidth) return;
    const S = Math.round(cv.clientWidth * Math.min(2, window.devicePixelRatio || 1));
    if (cv.width !== S) cv.width = cv.height = S;
    if (!pts) {
      pts = [];
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let d = 0; d <= trackLen; d += 3) { frameAt(d, T1); pts.push(T1.p.x, T1.p.z); x0 = Math.min(x0, T1.p.x); x1 = Math.max(x1, T1.p.x); z0 = Math.min(z0, T1.p.z); z1 = Math.max(z1, T1.p.z); }
      cx = (x0 + x1) / 2; cz = (z0 + z1) / 2; span = Math.max(x1 - x0, z1 - z0) + 90;
    }
    const g = cv.getContext('2d'), k = S / span, X = x => (x - cx) * k + S / 2, Z = z => (z - cz) * k + S / 2;
    g.clearRect(0, 0, S, S);
    // 도로 격자
    const { B, STREET } = CITY;
    g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = Math.max(1.5, STREET * k * 0.8); g.beginPath();
    for (let i = Math.floor((cx - span / 2) / B) - 1; i <= Math.ceil((cx + span / 2) / B); i++) { const x = X((i + 0.5) * B); g.moveTo(x, 0); g.lineTo(x, S); }
    for (let j = Math.floor((cz - span / 2) / B) - 1; j <= Math.ceil((cz + span / 2) / B) + 1; j++) { const z = Z(j * B); g.moveTo(0, z); g.lineTo(S, z); }
    g.stroke();
    // 코스
    g.lineJoin = g.lineCap = 'round';
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = Math.max(3, trackW * k * 1.2); g.beginPath();
    for (let i = 0; i < pts.length; i += 2) (i ? g.lineTo : g.moveTo).call(g, X(pts[i]), Z(pts[i + 1]));
    g.stroke();
    g.strokeStyle = '#ff5a36'; g.lineWidth = Math.max(1.5, trackW * k * 0.55); g.stroke();
    // 결승점
    const fx = X(pts[pts.length - 2]), fz = Z(pts[pts.length - 1]), q = Math.max(3, S * 0.022);
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { g.fillStyle = (a + b) % 2 ? '#111' : '#fff'; g.fillRect(fx - q + a * q, fz - q + b * q, q, q); }
    // 차: 점. 선두는 크게, 내 차는 흰 테두리
    let lead = null; for (const r of runners) if (!r.finished && (!lead || r.d > lead.d)) lead = r;
    const dot = (r, rad, ring) => {
      const x = X(r.root.position.x), z = Z(r.root.position.z);
      g.beginPath(); g.arc(x, z, rad, 0, 6.2832); g.fillStyle = '#' + r.color.toString(16).padStart(6, '0'); g.fill();
      g.lineWidth = ring ? S * 0.014 : S * 0.006; g.strokeStyle = ring ? '#fff' : 'rgba(0,0,0,.55)'; g.stroke();
    };
    const rad = Math.max(2.2, S * 0.016);
    for (const r of runners) if (r !== lead && r.idx !== ROOM.me) dot(r, rad, false);
    if (lead && lead.idx !== ROOM.me) dot(lead, rad * 1.5, false);
    if (ROOM.me >= 0 && runners[ROOM.me]) dot(runners[ROOM.me], rad * 1.7, true);
  }
  return { draw, reset };
})();
function beginRace(r, sd) {
  race = r; seed = sd;
  rng = mulberry32(seed);
  disposeScene();
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true });
    $('stage').appendChild(renderer.domElement);
  }
  for (const id of SCREENS) $(id).hidden = true;
  $('result').hidden = true; $('race').hidden = false;
  onResize();

  const n = race.names.length;
  trackW = clamp(10 + n * 0.1, 12, 16);
  initGeos();
  scene = new THREE.Scene();
  setupAtmosphere();                           // 하늘 · 햇빛(그림자) · 안개

  // ── 이하 rng 소비 순서가 고정되어야 시드 재현이 됨 ──
  const M = mapDef();
  if (M.S) {                                   // 트랙 러닝: 결승선은 항상 홈 직선 60% 지점, 거리만큼 거슬러 출발
    const laps = lenDef().laps, loop = 2 * M.S + 2 * Math.PI * M.R;
    curve = stadiumCurve(M.S, M.R, M.S * 0.6 - loop * laps, laps);
  } else if (M.city) {                         // 도시: 바둑판 도로 코스
    curve = buildCityPath();
  } else {
    curve = new THREE.CatmullRomCurve3(buildPath());
    curve.arcLengthDivisions = 800;
  }
  trackLen = Math.round(curve.getLength() * 1000) / 1000;   // mm 단위로 맞춤 → 브라우저 엔진이 달라도 같은 값 (참가자 모드 동기화)
  buildLUT();
  buildTrackMesh();
  if (M.S && Number.isInteger(lenDef().laps)) buildGate(0, true);   // 정수 바퀴면 출발·결승 게이트가 같은 자리
  else { buildGate(0, false); buildGate(trackLen, true); }
  spawnItems(race.items);
  runners = race.names.map((nm, i) => makeRunner(nm, i));
  // 출발 슬롯 무작위 배정 (Fisher–Yates)
  const order = runners.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = randInt(0, i); [order[i], order[j]] = [order[j], order[i]]; }
  const cols = Math.max(3, Math.floor((trackW - 2) / 1.5));          // 차 폭 약 0.9m + 여유
  runners.forEach((r, i) => {
    const s = order[i];
    r.d = 0.6 - Math.floor(s / cols) * 2.6;           // 뒤 줄은 출발선 뒤에서 시작 (차 길이 약 2.2m)
    r.lat = r.latTarget = -((cols - 1) / 2) * 1.5 + (s % cols) * 1.5;
    scene.add(r.root);
  });
  buildScenery(); // 연출 전용(Math.random) — 경기 결과와 무관
  PFX.init(); confAcc = 0; camShake = 0; MINI.reset();
  enableShadows();
  setupPost();
  applyTOD(tod);                              // 시간대 조명 적용 (하늘 색·창문 불빛·가로등)

  finishers = []; frameFin = []; crossedList = []; projectiles = []; fxList = [];
  crossed = 0; finCount = 0; endT = 0; acc = 0; lastT = 0; hudT = 0;
  speedMul = 1; camMode = 'follow'; slowNow = false; resultShown = false; finishCam = false; finishCamSkip = false;
  $('btnSpeed').innerHTML = pxHTML('ff') + ' 1x'; $('btnCam').innerHTML = pxHTML('camera') + ' 1등';
  $('toasts').innerHTML = ''; $('ranks').innerHTML = '';
  $('seedTag').textContent = '시드 ' + seed;
  $('progress').style.width = '0';
  syncVisuals(0);
  const lead = runners.reduce((a, b) => (b.d > a.d ? b : a));
  frameAt(lead.d - 14, TF); camPos.copy(TF.p).y += 7;
  frameAt(lead.d + 5, TF); camLook.copy(TF.p);
  state = 'countdown'; countT = 3.2;
  updateHUD();
  cancelAnimationFrame(animId);
  animId = requestAnimationFrame(loop);
}

function disposeScene() {
  if (scene) scene.traverse(o => {
    if (o.geometry && !o.geometry.userData.keep && !Object.values(G || {}).includes(o.geometry)) o.geometry.dispose();
    // 면마다 재질이 다른 메시(현수막)는 material이 배열
    for (const m of [].concat(o.material || [])) {
      if (m.map && !PERSIST.has(m.map) && !Object.values(texCache).includes(m.map)) m.map.dispose();
    }
  });
  for (const f of fxList) f.m.material.dispose();
  for (const p of projectiles) p.mark.material.dispose();
  scene = null; runners = []; items = []; projectiles = []; fxList = [];
  sunLight = hemiLight = skyDome = sunSprite = cloudMesh = null;
  $('labels').innerHTML = '';
  state = 'idle';
}
// 스테이지(16:9) 실제 크기에 렌더러를 맞춘다. 큰 화면에서는 픽셀 비율을 낮춰 GPU 부하를 일정하게 유지.
let stageW = 1280, stageH = 720;
function onResize() {
  stageW = $('app').clientWidth || 1280; stageH = $('app').clientHeight || 720;
  if (!renderer) return;
  const budget = 1920 * 1080 * 1.3; // 렌더링 픽셀 상한
  const pr = Math.max(0.75, Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(budget / (stageW * stageH))));
  renderer.setPixelRatio(pr);
  renderer.setSize(stageW, stageH, false);
  if (composer) { composer.setPixelRatio(pr); composer.setSize(stageW, stageH); }
  if (!camera) camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.1, 1500);
  camera.aspect = stageW / stageH; camera.fov = camera.aspect < 1 ? 78 : 55; camera.updateProjectionMatrix();   // 세로 화면(폰)은 더 넓게
}
new ResizeObserver(onResize).observe($('app'));

/* =========================================================
 *  시뮬레이션 (고정 스텝)
 * ========================================================= */
function toast(icon, text) {
  const el = document.createElement('div'); el.className = 'toast';
  if (icon) el.append(pxImg(icon));
  el.append(document.createTextNode(text));
  $('toasts').prepend(el); setTimeout(() => el.remove(), 2600);
  while ($('toasts').children.length > 5) $('toasts').lastChild.remove();
}
function knockDown(r, t, icon) {
  r.downT = r.state === 'down' ? Math.max(r.downT, t) : t;
  r.state = 'down'; r.magnet = null; r.hitIcon = icon || null;
}

function updateRunner(r, dt) {
  if (r.finished) { // 결승 후: 천천히 진행하며 트랙 옆으로 비켜섬
    if (r.d < r.stopD) r.d += 4 * dt;
    r.lat += (r.finSide * (trackW / 2 + 3) - r.lat) * Math.min(1, 1.6 * dt);
    r.phase += dt * 7;
    return;
  }
  const d0 = r.d;
  // 무작위 목표 속도 (0.5~1.4초마다 재추첨)
  r.tNext -= dt;
  if (r.tNext <= 0) {
    r.target = rand(7, 12.5);
    if (rand(0, 1) < 0.12) r.target = rand(13, 15.5); // 폭주
    if (rand(0, 1) < 0.08) r.target = rand(4, 5.5);   // 급감속
    r.tNext = rand(0.5, 1.4);
    if (rand(0, 1) < TRIP_CHANCE && r.state === 'run') { // 혼자 자빠짐
      knockDown(r, STUN_TRIP, 'dizzy');
      toast('dizzy', r.name + ' 혼자 스핀');
    }
  }
  if (r.fxBoost > 0) r.fxBoost -= dt;
  if (r.fxRage > 0) r.fxRage -= dt;

  if (r.state === 'down') {
    r.speed *= 1 - Math.min(1, 4 * dt);
    r.downT -= dt;
    if (r.downT <= 0) { r.state = 'run'; r.speed = 0; r.hitIcon = null; }
    r.ms = 0;
    return;
  }
  r.speed += (r.target - r.speed) * Math.min(1, 3 * dt);
  frameAt(r.d, TF);
  const slopeMul = clamp(1 - 1.7 * TF.t.y, 0.4, 1.8);  // 오르막 감속 · 내리막 가속
  let ms = r.speed * slopeMul * (r.fxBoost > 0 ? 1.5 : 1) * (r.fxRage > 0 ? 1.6 : 1);
  if (r.magnet) {
    r.magnet.t -= dt; ms += 14;
    if (r.magnet.t <= 0 || r.d >= r.magnet.tgt.d - 0.7 || r.magnet.tgt.finished) r.magnet = null;
  }
  r.ms = ms;
  r.d += ms * dt;
  r.phase += ms * 1.35 * dt;

  // 좌우 흔들림
  r.zNext -= dt;
  if (r.zNext <= 0) { r.latTarget = r.lat + rand(-3, 3); r.zNext = rand(0.5, 1.8); }
  const lim = trackW / 2 - 1;
  r.latTarget = clamp(r.latTarget, -lim, lim);
  r.lat += (r.latTarget - r.lat) * Math.min(1, 1.6 * dt);

  // 아이템 획득
  for (const it of items) {
    if (it.taken || Math.abs(it.d - r.d) > 0.9 || Math.abs(it.lat - r.lat) > 1.0) continue;
    it.taken = true; it.mesh.visible = false; it.respawn = ITEM_RESPAWN;
    applyItem(r, it.type);
    if (it.type === 'teleport') break;             // 순간이동한 자리의 상자는 다음 스텝부터
  }

  // 결승 통과: 이번 스텝 이동량 대비 오버슛 비율 기록 → 같은 스텝 동시 통과 정렬용
  if (r.d >= trackLen) {
    r.finished = true;
    r.stopD = trackLen + rand(3, 9);
    r.finSide = r.lat >= 0 ? 1 : -1;
    r.fxBoost = r.fxRage = 0; r.magnet = null;
    frameFin.push({ r, ot: (r.d - trackLen) / Math.max(0.001, r.d - d0) });
  }
}
function applyItem(r, type) {
  const T = ITEM_TYPES[type];
  if (type === 'boost') r.fxBoost = 2.5;
  else if (type === 'rage') r.fxRage = 3;
  else if (type === 'trap') knockDown(r, 1.3);
  else if (type === 'magnet') {
    let tgt = null;
    for (const o of runners) if (!o.finished && o !== r && o.d > r.d && (!tgt || o.d < tgt.d)) tgt = o;
    if (tgt) r.magnet = { tgt, t: 2.5 };
  } else if (type === 'teleport') {
    teleport(r);
    return;
  } else if (THROW[type]) {
    throwItem(r, type);
    return;
  }
  toast(T.px, r.name + ' — ' + T.label);
}
// 텔레포트: 아직 결승 안 한 다른 주자 중 하나를 rng로 골라 위치(거리·좌우)를 맞바꿈
function teleport(r) {
  const others = runners.filter(o => !o.finished && o !== r);
  if (!others.length) { toast('teleport', r.name + ' — 텔레포트 (바꿀 차 없음)'); return; }
  const o = others[randInt(0, others.length - 1)];
  spawnFlash(r.d, r.lat); spawnFlash(o.d, o.lat);
  [r.d, o.d] = [o.d, r.d];
  [r.lat, o.lat] = [o.lat, r.lat];
  [r.latTarget, o.latTarget] = [o.latTarget, r.latTarget];
  r.magnet = o.magnet = null;
  toast('teleport', r.name + ' ⇄ ' + o.name + ' 자리 바꿈!');
}

/* ---------- 던지기 (폭탄 · 물풍선) ----------
 * 착탄 지점은 획득 순간 rng로 확정 → 시드 재현 유지.
 * 10~90m 앞에 사람이 있으면 가장 가까운 사람의 비행시간 뒤 예상 위치를 노리고, 없으면 40~60m 앞 아무 데나. */
function throwItem(r, type) {
  const cfgT = THROW[type], lim = trackW / 2 - 1;
  let tgt = null;
  for (const o of runners) if (!o.finished && o !== r && o.d > r.d + 10 && o.d < r.d + 90 && (!tgt || o.d < tgt.d)) tgt = o;
  const d1 = Math.min(tgt ? tgt.d + tgt.speed * cfgT.T : r.d + rand(40, 60), trackLen - 1);
  const lat1 = clamp((tgt ? tgt.lat : r.lat) + rand(-1, 1), -lim, lim);
  const p = { type, owner: r, d0: r.d, lat0: r.lat, d1, lat1, t: 0, T: cfgT.T,
              arc: clamp((d1 - r.d) * 0.6, 5, 40) };   // 멀리 던질수록 높게 (최고점 = arc/4)
  p.mesh = makeProjectileMesh(type); scene.add(p.mesh);
  // 착탄 예고 원
  p.mark = new THREE.Mesh(G.ring, new THREE.MeshBasicMaterial({ color: cfgT.mark, transparent: true, opacity: 0.55, depthWrite: false }));
  frameAt(d1, TF); p.mark.position.copy(TF.p).addScaledVector(TF.s, lat1); p.mark.position.y += 0.08;
  p.mark.rotation.x = -Math.PI / 2; p.mark.scale.setScalar(cfgT.R); scene.add(p.mark);
  projectiles.push(p);
  toast(ITEM_TYPES[type].px, r.name + (tgt ? ' → ' + tgt.name + ' 쪽으로 투척!' : ' 전방 투척!'));
}
function updateProjectiles(dt) {
  for (let i = 0; i < projectiles.length; i++) {
    const p = projectiles[i];
    p.t += dt;
    if (p.t < p.T) continue;
    const cfgT = THROW[p.type], R2 = cfgT.R * cfgT.R, hits = [];
    for (const o of runners) {
      if (o.finished || o === p.owner) continue;
      const dd = o.d - p.d1, dl = o.lat - p.lat1;
      if (dd * dd + dl * dl < R2) { knockDown(o, cfgT.stun, cfgT.icon); hits.push(o.name); }
    }
    spawnBlast(p);
    scene.remove(p.mesh); scene.remove(p.mark); p.mark.material.dispose();
    projectiles.splice(i--, 1);
    toast(cfgT.icon, ITEM_TYPES[p.type].label + ' 착탄 — ' + (hits.length ? hits.join(', ') + ' 스핀' : '빗나감'));
  }
}
function makeProjectileMesh(type) {
  const g = new THREE.Group();
  if (type === 'bomb') {
    g.add(new THREE.Mesh(G.ball, G.bombMat));
    const fuse = new THREE.Mesh(G.fuse, G.fuseMat); fuse.position.y = 0.36; g.add(fuse);
    const spark = new THREE.Mesh(G.spark, G.sparkMat); spark.position.y = 0.48; g.add(spark);
  } else {
    g.add(new THREE.Mesh(G.ball, G.waterMat));
    const knot = new THREE.Mesh(G.spark, G.waterMat); knot.position.y = 0.34; g.add(knot);
  }
  return g;
}
// 착탄 연출 (화면 전용 · 실제 시간 기준)
function spawnBlast(p) {
  const cfgT = THROW[p.type];
  frameAt(p.d1, TF);
  const m = new THREE.Mesh(G.blast, new THREE.MeshBasicMaterial({ color: cfgT.fx, transparent: true, opacity: 0.85, depthWrite: false }));
  m.position.copy(TF.p).addScaledVector(TF.s, p.lat1); m.position.y += 0.3;
  scene.add(m);
  fxList.push({ m, t: 0, T: p.type === 'bomb' ? 0.55 : 0.7, R: cfgT.R, flat: p.type === 'water' });
  // 파편 · 물방울 + 가까우면 화면 흔들림
  if (p.type === 'bomb') {
    PFX.burst(m.position, 46, [0xff7b00, 0xffd43b, 0x3b4048, 0x8a8f96], { sp0: 3, sp1: 11, up0: 4, up1: 12, life0: 0.6, life1: 1.3, size0: 0.14, size1: 0.34 });
    const d = m.position.distanceTo(camera.position); if (d < 60) camShake = Math.max(camShake, 0.5 * (1 - d / 60));
  } else PFX.burst(m.position, 60, [0x74c0fc, 0xa5d8ff, 0xffffff, 0x4dabf7], { sp0: 2, sp1: 9, up0: 3, up1: 9, life0: 0.6, life1: 1.2, size0: 0.1, size1: 0.24 });
}
// 텔레포트 번쩍 (화면 전용)
function spawnFlash(d, lat) {
  frameAt(d, TF);
  const m = new THREE.Mesh(G.blast, new THREE.MeshBasicMaterial({ color: 0x9775fa, transparent: true, opacity: 0.85, depthWrite: false }));
  m.position.copy(TF.p).addScaledVector(TF.s, lat); m.position.y += 0.6;
  scene.add(m);
  fxList.push({ m, t: 0, T: 0.6, R: 1.4, flat: false });
  PFX.burst(m.position, 20, [0x9775fa, 0xd0bfff, 0xffffff], { sp0: 1, sp1: 4, up0: 2, up1: 7, life0: 0.5, life1: 1, grav: 4 });
}
function updateFx(rdt) {
  for (let i = 0; i < fxList.length; i++) {
    const f = fxList[i]; f.t += rdt;
    const k = Math.min(1, f.t / f.T), s = f.R * (0.25 + 0.75 * Math.sqrt(k));
    f.m.scale.set(s, f.flat ? s * 0.35 : s, s);
    f.m.material.opacity = 0.85 * (1 - k);
    if (k >= 1) { scene.remove(f.m); f.m.material.dispose(); fxList.splice(i--, 1); }
  }
}

// 겹친 러너를 좌우로 밀어냄. 폭주 상태면 부딪힌 상대를 넘어뜨림.
const SEP_LONG = 2.2, SEP_LAT = 1.0;
function separate() {
  const act = runners.filter(r => !r.finished).sort((a, b) => a.d - b.d || a.idx - b.idx);
  const lim = trackW / 2 - 1;
  for (let i = 0; i < act.length; i++) {
    const a = act[i];
    // 차 모양에 맞춘 타원(앞뒤 SEP_LONG, 좌우 SEP_LAT) 안으로 겹치면 좌우로 밀어냄
    for (let j = i + 1; j < act.length && act[j].d - a.d < SEP_LONG; j++) {
      const b = act[j], dd = (a.d - b.d) / SEP_LONG, dl = a.lat - b.lat, q = dd * dd + (dl / SEP_LAT) ** 2;
      if (q >= 1 || q <= 0.0001) continue;
      const push = (1 - Math.sqrt(q)) * SEP_LAT * 0.5 * (dl >= 0 ? 1 : -1);
      a.lat = clamp(a.lat + push, -lim, lim);
      b.lat = clamp(b.lat - push, -lim, lim);
      const ra = a.fxRage > 0, rb = b.fxRage > 0;
      if (ra !== rb) {
        const victim = ra ? b : a;
        if (victim.state === 'run') { knockDown(victim, 1.0); toast('boom', (ra ? a : b).name + ' → ' + victim.name + ' 스핀시킴'); }
      }
    }
  }
}

function commitFinishers() {
  if (!frameFin.length) return;
  frameFin.sort((a, b) => b.ot - a.ot); // 오버슛이 클수록 먼저 들어온 것
  for (let i = 0; i < frameFin.length; i++) {
    const r = frameFin[i].r;
    r.finOrder = ++finCount;
    if (race.mode === 'last') {
      if (state !== 'running') continue;
      crossed++; crossedList.push(r);
      if (runners.length - crossed <= race.winN) {
        // 남은 사람 중 가장 뒤가 1순위
        finishers = runners.filter(x => !x.finished).sort((a, b) => a.d - b.d);
        // 같은 스텝에 함께 들어왔지만 아직 처리 안 된(=더 늦게 들어온) 사람 순으로 채움
        const rest = frameFin.slice(i + 1).sort((a, b) => a.ot - b.ot);
        for (const u of rest) if (finishers.length < race.winN) finishers.push(u.r);
        for (let k = crossedList.length - 1; finishers.length < race.winN && k >= 0; k--)
          if (!finishers.includes(crossedList[k])) finishers.push(crossedList[k]);
        finishers = finishers.slice(0, race.winN);
        state = 'ended';
      }
    } else if (finishers.length < race.winN) {
      finishers.push(r);
      toast('flag', finishers.length + '위 ' + r.name);
      if (finishers.length >= race.winN) state = 'ended';
    }
  }
  frameFin = [];
}

// 먹힌 상자 다시 생성 (경기 시간 기준 · 종류는 시드 난수로 다시 뽑아 재현 가능)
function respawnItems(dt) {
  for (const it of items) {
    if (!it.taken) continue;
    it.respawn -= dt;
    if (it.respawn > 0) continue;
    const type = ITEM_KEYS[randInt(0, ITEM_KEYS.length - 1)];
    if (type !== it.type) { it.type = type; it.mesh.material.map = emojiTex(type); it.mesh.material.needsUpdate = true; }
    it.taken = false; it.mesh.visible = true; it.appear = 0;          // appear: 화면 전용 등장 애니메이션
  }
}
function step(dt) {
  for (const r of runners) updateRunner(r, dt);
  updateProjectiles(dt);
  respawnItems(dt);
  separate();
  commitFinishers();
  if (state === 'ended') endT += dt;
}

// 승부를 가를 주자가 결승 3.5초 이내면 슬로모션 (시간 배율만 바꿈 → 결과에 영향 없음)
function decider() {
  const un = runners.filter(r => !r.finished).sort((a, b) => b.d - a.d);
  const need = race.mode === 'last' ? (runners.length - race.winN) - crossed : race.winN - finishers.length;
  return need >= 1 && need <= un.length ? un[need - 1] : null;
}
// 1등부터: 다음에 들어올 선두(1·2·3위가 정해지는 순간마다) / 꼴찌부터: 순위를 가를 주자
function watched() {
  if (race.mode === 'last') return decider();
  if (finishers.length >= race.winN) return null;
  let lead = null;
  for (const r of runners) if (!r.finished && (!lead || r.d > lead.d)) lead = r;
  return lead;
}
function computeSlow() {
  if (state !== 'running') return false;
  const dec = watched();
  return !!dec && (trackLen - dec.d) / Math.max(2, dec.speed) < 3.5;
}

/* =========================================================
 *  렌더링
 * ========================================================= */
function syncVisuals(rdt) {
  for (const r of runners) {
    frameAt(r.d, TF);
    const bob = r.finished ? Math.abs(Math.sin(r.phase)) * 0.25 : (r.state === 'run' ? Math.abs(Math.sin(r.phase * 2)) * 0.03 : 0);
    r.root.position.set(TF.p.x + TF.s.x * r.lat, TF.p.y + bob, TF.p.z + TF.s.z * r.lat);
    r.root.rotation.y = Math.atan2(-TF.t.z, TF.t.x);
    // 자동차: 달릴 땐 가속에 따라 앞이 살짝 들림, 맞거나 미끄러지면 제자리 스핀, 결승 후엔 통통 튐
    if (r.finished) {
      r.spin = 0; r.body.rotation.set(0, 0, 0);
    } else if (r.state === 'down') {
      r.spin += rdt * 11; r.body.rotation.set(Math.sin(r.spin * 2) * 0.1, r.spin, 0);
    } else {
      // 좌우로 움직일 때 차체가 살짝 기울어짐 (롤)
      const lv = rdt > 0 ? (r.lat - (r.latPrev ?? r.lat)) / rdt : 0;
      r.roll = (r.roll || 0) + (clamp(lv * 0.07, -0.16, 0.16) - (r.roll || 0)) * Math.min(1, 8 * rdt);
      r.spin = 0; r.body.rotation.set(r.roll, 0, Math.min(0.06, r.ms * 0.004));
    }
    r.latPrev = r.lat;
    r.root.scale.setScalar(r.fxRage > 0 ? 1.3 : 1);
    const em = r.fxRage > 0 ? 0x880000 : r.fxBoost > 0 ? 0x775500 : (NYC.carEm || 0);
    for (const m of r.mats) m.emissive.setHex(em);
  }
  for (const it of items) if (!it.taken) {
    it.ph += rdt * 2; it.mesh.rotation.y = it.ph;
    if (it.y0 === undefined) it.y0 = it.mesh.position.y;
    it.mesh.position.y = it.y0 + Math.sin(it.ph * 1.3) * 0.1;          // 둥둥 떠 있음
    if (it.appear !== undefined && it.appear < 1) {                    // 다시 생길 때 톡 튀어나옴
      it.appear = Math.min(1, it.appear + rdt * 3.5);
      const k = it.appear, s = 1 + Math.sin(k * Math.PI) * 0.35;
      it.mesh.scale.setScalar(Math.max(0.01, k * s));
    }
  }
  for (const p of projectiles) { // 포물선 비행
    const s = Math.min(1, p.t / p.T), lat = p.lat0 + (p.lat1 - p.lat0) * s;
    frameAt(p.d0 + (p.d1 - p.d0) * s, TF);
    p.mesh.position.set(TF.p.x + TF.s.x * lat, TF.p.y + 1.8 * (1 - s) + 0.3 * s + p.arc * s * (1 - s), TF.p.z + TF.s.z * lat);
    p.mesh.rotation.x += rdt * 7;
    p.mark.material.opacity = 0.35 + 0.3 * Math.abs(Math.sin(p.t * 12));
  }
  updateFx(rdt);
  emitRaceFx(rdt);
  PFX.update(rdt);
}

// 결승 직전 카메라: 승부를 가를 주자가 결승 1.6초(경기 시간) 앞이면 결승선 옆으로 컷 전환.
// 트랙 바깥, 결승선 조금 지난 곳에서 빨간 선을 비스듬히 내려다봄 → 달려오는 모습과 선 통과가 한 화면에
let finishCam = false, finishCamSkip = false;
const FINISH_CAM_SEC = 1.6;
function finishCamPose(pos, look) {
  const side = -1, edge = trackW / 2;                    // 트랙 바깥쪽(트랙 러닝은 인필드 반대편)
  frameAt(trackLen + 5, TF2);                             // 선을 5m 지난 곳 → 게이트 기둥이 화면 가운데를 가리지 않음
  pos.copy(TF2.p).addScaledVector(TF2.s, side * (edge + 10)); pos.y = TF2.p.y + 3.4;
  frameAt(trackLen - 3, TF3);
  look.copy(TF3.p).addScaledVector(TF3.s, -side * 1); look.y = TF3.p.y + 1.0;
}
function nearFinish() {
  if (state === 'ended') return true;
  if (state !== 'running') return false;
  // 첫 주자가 결승 직전이면 컷 (이후 결과 창까지 유지 → 2·3위 통과도 같은 앵글)
  let dec = null;
  for (const r of runners) if (!r.finished && (!dec || r.d > dec.d)) dec = r;
  return !!dec && (trackLen - dec.d) / Math.max(2, dec.speed) < FINISH_CAM_SEC;
}
function updateCamera(rdt) {
  const un = runners.filter(r => !r.finished);
  const k = 1 - Math.exp(-3 * rdt);
  if (!finishCam && !finishCamSkip && camMode !== 'me' && nearFinish()) {     // 장면 전환(컷): 보간 없이 바로 이동
    finishCam = true;
    finishCamPose(camPos, camLook);
  }
  if (finishCam) {
    finishCamPose(TF2.p, TF3.p);                          // 고정 앵글 유지
    camPos.copy(TF2.p); camLook.copy(TF3.p);
  } else if (camMode === 'me' && runners[ROOM.me]) {
    // 참가자: 내 차 바로 뒤에서 따라감 (좌우 움직임도 따라감)
    const me = runners[ROOM.me], fd = Math.min(me.d, trackLen + 6), tall = camera.aspect < 1;
    frameAt(fd - (tall ? 9 : 7.5), TF2); TF2.p.addScaledVector(TF2.s, me.lat * 0.85); TF2.p.y += tall ? 4.6 : 3.6;
    frameAt(fd + 7, TF3); TF3.p.addScaledVector(TF3.s, me.lat * 0.6); TF3.p.y += 1;
    camPos.lerp(TF2.p, 1 - Math.exp(-5 * rdt)); camLook.lerp(TF3.p, 1 - Math.exp(-5 * rdt));
  } else if (camMode === 'follow' || camMode === 'last') {
    // 1등: 아직 달리는 사람 중 선두 / 꼴등: 아직 달리는 사람 중 맨 뒤 (같은 뒤쪽 추적 앵글)
    const pick = camMode === 'last' ? (a, b) => (b.d < a.d ? b : a) : (a, b) => (b.d > a.d ? b : a);
    const focus = (camMode === 'follow' && state === 'ended' && finishers[0]) ? finishers[0]
      : un.length ? un.reduce(pick) : runners.reduce(pick);
    const fd = Math.min(focus.d, trackLen + 4);
    frameAt(fd - 12, TF2); TF2.p.y += 6.5;
    frameAt(fd + 5, TF3); TF3.p.y += 1;
    camPos.lerp(TF2.p, k); camLook.lerp(TF3.p, k);
  } else {
    const ds = (un.length ? un : runners).map(r => r.d);
    const mid = (Math.min(...ds) + Math.max(...ds)) / 2;
    frameAt(mid, TF2);
    // 전체 보기: 길 한가운데 위에서 내려다봄 (옆에서 보면 길가 건물이 차를 가림)
    const tgt = TF2.p.clone().addScaledVector(TF2.t, -30); tgt.y += 80;
    TF3.p.copy(TF2.p).addScaledVector(TF2.t, 6);
    camPos.lerp(tgt, k); camLook.lerp(TF3.p, k);
  }
  camera.position.copy(camPos); camera.lookAt(camLook);
  updateAtmosphere(rdt);
}

const V = new THREE.Vector3();
function updateLabels() {
  const w = stageW, h = stageH;
  const winSet = new Set(state === 'ended' ? finishers : []);
  for (const r of runners) {
    V.copy(r.root.position); V.y += r.labelY * r.root.scale.x;
    const dist = V.distanceTo(camera.position);
    V.project(camera);
    if (V.z > 1 || dist > 140 || Math.abs(V.x) > 1.2 || Math.abs(V.y) > 1.2) { r.label.style.display = 'none'; continue; }
    r.label.style.display = '';
    const x = (V.x + 1) / 2 * w, y = (1 - V.y) / 2 * h;
    const sc = clamp(26 / dist, 0.6, 1.3);
    r.label.style.transform = `translate(${x}px,${y}px) scale(${sc}) translate(-50%,-100%)`;
    const icon = r.state === 'down' ? (r.hitIcon || 'dizzy') : r.fxRage > 0 ? 'rage' : r.fxBoost > 0 ? 'boost' : r.magnet ? 'magnet' : '';
    if (r.label.dataset.icon !== icon || !r.label.dataset.ready) {
      r.label.dataset.icon = icon; r.label.dataset.ready = '1';
      r.label.replaceChildren(...(icon ? [pxImg(icon)] : []), document.createTextNode(r.name));
    }
    r.label.classList.toggle('win', winSet.has(r));
  }
}

function updateHUD() {
  const n = runners.length;
  $('goal').replaceChildren(pxImg(race.mode === 'last' ? 'turtle' : 'flag'), document.createTextNode(' ' + (race.mode === 'last'
    ? (state === 'ended' ? '꼴찌 순위 확정' : '남은 ' + (n - crossed) + '명 · 꼴찌 ' + race.winN + '위까지')
    : '결승 ' + finishers.length + ' / ' + race.winN)));
  // 전체 순위: 결승 통과 순서 → 그 뒤 현재 위치
  const order = runners.slice().sort((a, b) =>
    (a.finished && b.finished) ? a.finOrder - b.finOrder : a.finished ? -1 : b.finished ? 1 : b.d - a.d);
  if (ROOM.me >= 0 && runners[ROOM.me]) {                  // 참가자: 내 순위
    $('myRank').innerHTML = '내 순위 <b>' + (order.indexOf(runners[ROOM.me]) + 1) + '</b> / ' + n;
  }
  // 10명까지 표시. 11명을 넘으면 10명 → … → 목록의 마지막 1명(1등부터 모드는 꼴찌, 꼴찌부터 모드는 선두)
  let list = order.map((r, i) => ({ r, rank: i + 1 }));
  if (race.mode === 'last') list.reverse();
  if (list.length > 11) list = [...list.slice(0, 10), null, list[list.length - 1]];
  const ol = $('ranks'); ol.innerHTML = '';
  list.forEach(item => {
    const li = document.createElement('li');
    if (!item) { li.className = 'gap'; li.textContent = '⋯'; ol.append(li); return; }
    const { r, rank } = item;
    const no = document.createElement('span'); no.className = 'no'; no.textContent = '#' + rank;
    const nm = document.createElement('span'); nm.className = 'nm';
    nm.textContent = r.name;
    if (r.state === 'down' && !r.finished) nm.append(' ', pxImg(r.hitIcon || 'dizzy'));
    li.append(no, nm);
    if (rank <= 3) li.classList.add('top');
    if (r.finished) li.classList.add('done');
    ol.append(li);
  });
  const lead = Math.max(...runners.map(r => r.d));
  $('progress').style.width = clamp(lead / trackLen * 100, 0, 100) + '%';
}

function loop(t) {
  animId = requestAnimationFrame(loop);
  const rdt = lastT ? Math.min(0.1, (t - lastT) / 1000) : 0;
  lastT = t;
  if (ROOM.racing) {
    // 참가자 모드: 모든 기기가 방장 시계 기준 같은 시각에 같은 스텝을 밟음 (탭이 잠들었다 깨면 따라잡음)
    const T = (ROOM.now() - ROOM.startAt) / 1000;
    if (state === 'countdown') {
      $('count').textContent = T < -0.2 ? Math.ceil(-T - 0.2) : 'GO!';
      if (T >= 0) { state = 'running'; setTimeout(() => { $('count').textContent = ''; }, 500); }
    }
    if (state === 'running' || state === 'ended') {
      let steps = 0;
      while (ROOM.clock < T && steps < 900) {
        slowNow = computeSlow();
        step(DT); ROOM.clock += DT / (slowNow ? 0.35 : 1); steps++;
      }
      $('slowTag').hidden = !slowNow;
      if (state === 'ended' && endT > 2.5 && !resultShown) showResult();
    }
  } else if (state === 'countdown') {
    countT -= rdt;
    $('count').textContent = countT > 0.2 ? Math.ceil(countT - 0.2) : 'GO!';
    if (countT <= 0) { state = 'running'; setTimeout(() => { $('count').textContent = ''; }, 500); }
  } else if (state === 'running' || state === 'ended') {
    slowNow = computeSlow();
    $('slowTag').hidden = !slowNow;
    acc += rdt * speedMul * (slowNow ? 0.35 : 1);
    let steps = 0;
    while (acc >= DT && steps < 30) { step(DT); acc -= DT; steps++; }
    if (steps >= 30) acc = 0; // 렌더만 밀림 · 시뮬레이션 결과는 동일
    if (state === 'ended' && endT > 2.5 && !resultShown) showResult();
  }
  hudT -= rdt;
  if (hudT <= 0 && state !== 'idle') { updateHUD(); hudT = 0.2; }
  if (!scene) return;
  syncVisuals(rdt);
  updateCamera(rdt);
  renderFrame();
  updateLabels();
  MINI.draw(rdt);
}

/* =========================================================
 *  결과
 * ========================================================= */
function showResult() {
  resultShown = true;
  updateHUD();
  // 순위: 당첨자(finishers) 다음으로 나머지를 이어 붙임
  //  1등부터: 결승 통과 순 → 아직 달리는 사람은 앞선 순 / 꼴찌부터: 뒤처진 순 → 늦게 들어온 순
  const rest = runners.filter(r => !finishers.includes(r));
  if (race.mode === 'last') rest.sort((a, b) => (a.finished && b.finished) ? b.finOrder - a.finOrder : a.finished ? 1 : b.finished ? -1 : a.d - b.d);
  else rest.sort((a, b) => (a.finished && b.finished) ? a.finOrder - b.finOrder : a.finished ? -1 : b.finished ? 1 : b.d - a.d);
  const ranking = [...finishers, ...rest];
  const pod = $('podium'); pod.innerHTML = '';
  for (const rank of [2, 1, 3]) {                       // 시상대 배치: 2위 · 1위 · 3위
    const r = ranking[rank - 1];
    const pl = document.createElement('div'); pl.className = 'pl p' + rank + (r ? '' : ' empty');
    const who = document.createElement('div'); who.className = 'who';
    const medal = document.createElement('div'); medal.className = 'medal'; medal.append(pxImg('medal:' + rank));
    const nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = r ? r.name : '-';
    who.append(medal, nm);
    const stepEl = document.createElement('div'); stepEl.className = 'step'; stepEl.textContent = rank;
    pl.append(who, stepEl); pod.append(pl);
  }
  const extra = finishers.slice(3).map(r => r.name);   // 당첨 인원이 3명보다 많으면 나머지도 표시
  $('moreWinners').textContent = extra.length ? '그 외 당첨: ' + extra.join(', ') : '';
  ROOM.onResult(ranking);
  $('result').hidden = false;
}
function leaveRace() {
  cancelAnimationFrame(animId);
  disposeScene();
  $('race').hidden = true; $('result').hidden = true;
}
function backToSetup() { leaveRace(); showScreen('setup'); }

/* =========================================================
 *  이벤트
 * ========================================================= */
$('go').onclick = startFromSetup;
const updateCount = () => {
  const n = parseNames($('names').value).length;
  $('nameCount').textContent = n + '명';
};
$('names').addEventListener('input', updateCount); updateCount();
const toggleFull = () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
};
document.querySelectorAll('.fs, .fsr').forEach(b => { b.onclick = toggleFull; });
document.addEventListener('fullscreenchange', () => {
  document.querySelectorAll('.fs, .fsr').forEach(b => { b.textContent = document.fullscreenElement ? '창 모드' : '전체화면'; });
});
// 카메라: 1등 추적 → 꼴등 추적 → 전체. 결승 컷 이후에 누르면 고른 시점으로 돌아감(다시 컷하지 않음)
const CAM_CYCLE = [['follow', 'camera', '1등'], ['last', 'turtle', '꼴등'], ['overview', 'map', '전체']];
const CAM_ME = ['me', 'camera', '내 차'];
$('btnCam').onclick = () => {
  const cyc = ROOM.me >= 0 ? [CAM_ME, ...CAM_CYCLE] : CAM_CYCLE;       // 참가자는 '내 차' 시점이 기본
  const i = (cyc.findIndex(c => c[0] === camMode) + 1) % cyc.length;
  camMode = cyc[i][0];
  $('btnCam').innerHTML = pxHTML(cyc[i][1]) + ' ' + cyc[i][2];
  if (finishCam) { finishCam = false; finishCamSkip = true; }
};
$('btnSpeed').onclick = () => {
  speedMul = speedMul === 1 ? 2 : speedMul === 2 ? 4 : 1;
  $('btnSpeed').innerHTML = pxHTML('ff') + ' ' + speedMul + 'x';
};
$('btnQuit').onclick = () => (ROOM.role ? ROOM.backToLobby() : backToSetup());
$('btnBack').onclick = () => (ROOM.role ? ROOM.backToLobby() : backToSetup());
$('btnReplay').onclick = () => beginRace(race, seed);
$('btnAgain').onclick = () => beginRace(race, (Math.random() * 0xFFFFFFFF) >>> 0);

/* =========================================================
 *  참가자 모드 (방 만들기 · QR 입장)
 *  - 따로 서버를 두지 않고 공개 MQTT 중계 서버(웹소켓)로 방장 ↔ 참가자가 작은 메시지만 주고받음
 *  - 경기 화면은 보내지 않음: 시드 · 명단 · 차 번호 · 시작 시각만 공유하고, 각 기기가 같은 경기를 직접 계산
 *    (시뮬레이션은 사칙연산만 써서 기기·브라우저가 달라도 결과가 같음)
 *  - 주제: revolt-rr/v1/<방코드>/host(방 상태, 방장만 씀) · join · leave · ping · pong/<참가자 id>
 * ========================================================= */
const ROOM = (() => {
  const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const LIBS = { mqtt: 'https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js', qr: 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js' };
  const TOPIC = 'revolt-rr/v1/';
  let client = null, code = '', bi = 0, base = '', phase = 'idle', roster = [], slots = [], cur = null;
  let myId = '', offset = 0, bestRtt = Infinity, synced = false, pending = null, raceKey = 0, wasJoined = false, joinTries = 0, joinTimer = 0, editing = false;
  const R = { role: null, racing: false, startAt: 0, clock: 0, me: -1, now: () => Date.now() + offset };
  const rnd = (n, abc) => Array.from({ length: n }, () => abc[(Math.random() * abc.length) | 0]).join('');
  const loaded = {};
  const loadScript = url => loaded[url] || (loaded[url] = new Promise((res, rej) => {
    const el = document.createElement('script'); el.src = url; el.onload = res; el.onerror = () => { delete loaded[url]; rej(new Error('load')); };
    document.head.append(el);
  }));
  const parse = buf => { try { const t = buf.toString(); return t.length > 60000 ? null : JSON.parse(t); } catch (e) { return null; } };
  const send = (topic, obj, opts) => { if (client && client.connected) client.publish(base + topic, JSON.stringify(obj), opts || { qos: 1 }); };
  const cleanName = v => String(v || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 10);

  /* ---------- 방장 ---------- */
  const setStatus = t => { $('lbStatus').textContent = t; };
  function connectHost(i) {
    return new Promise((res, rej) => {
      const c = mqtt.connect(BROKERS[i], { clientId: 'rvh-' + rnd(10, 'abcdefghijklmnopqrstuvwxyz0123456789'), connectTimeout: 7000, reconnectPeriod: 0, keepalive: 30,
        will: { topic: base + 'host', payload: JSON.stringify({ v: 1, phase: 'gone' }), qos: 1, retain: false } });
      const t = setTimeout(() => { c.end(true); rej(new Error('timeout')); }, 8000);
      c.once('connect', () => { clearTimeout(t); c.options.reconnectPeriod = 2500; res(c); });
      c.once('error', () => { clearTimeout(t); c.end(true); rej(new Error('error')); });
    });
  }
  async function create() {
    R.role = 'host'; R.me = -1; document.body.classList.add('room');
    roster = []; phase = 'lobby'; cur = null; client = null;
    slots = Array.from({ length: MAX_N }, (_, i) => i);
    for (let i = slots.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [slots[i], slots[j]] = [slots[j], slots[i]]; }   // 차(차종·색)는 무작위로 겹치지 않게
    $('qrBox').textContent = '방을 만드는 중…'; $('lbCode').textContent = ''; $('lbUrl').textContent = '';
    showScreen('lobby'); setStep('lobby', 1); renderLobby(); setStatus('');
    try { await Promise.all([loadScript(LIBS.mqtt), loadScript(LIBS.qr)]); }
    catch (e) { $('qrBox').textContent = '필요한 파일을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.'; return; }
    code = rnd(6, 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'); base = TOPIC + code + '/';
    for (bi = 0; bi < BROKERS.length && !client; bi++) { try { client = await connectHost(bi); } catch (e) {} }
    bi--;
    if (R.role !== 'host') { if (client) client.end(true); client = null; return; }      // 연결 중에 방을 닫음
    if (!client) { $('qrBox').textContent = '중계 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.'; return; }
    const ready = () => { client.subscribe([base + 'join', base + 'leave', base + 'ping'], { qos: 1 }); publishState(); setStatus(''); renderLobby(); };
    client.on('connect', ready);                                         // 끊겼다 다시 붙을 때
    client.on('close', () => { if (R.role === 'host') { setStatus('중계 서버와 연결이 끊겼어요. 다시 연결하는 중…'); renderLobby(); } });
    client.on('message', onHostMsg);
    ready();
    const url = location.origin + location.pathname + '?room=' + code + (bi ? '&b=' + bi : '');
    const q = qrcode(0, 'M'); q.addData(url); q.make();
    $('qrBox').innerHTML = q.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
    $('lbCode').textContent = code; $('lbUrl').textContent = url;
    if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) setStatus('지금 주소(localhost)는 이 컴퓨터에서만 열려요. 폰으로 들어오려면 공개 주소나 같은 와이파이의 IP 주소로 열어 주세요.');
  }
  function publishState() {
    send('host', { v: 1, phase, ts: Date.now(), roster, race: phase === 'racing' ? cur : null }, { qos: 1, retain: true });
  }
  function uniqueName(name, id) {
    let n = name, k = 2;
    while (roster.some(p => p.id !== id && p.name === n)) n = name.slice(0, 8) + k++;
    return n;
  }
  function onHostMsg(topic, buf) {
    const m = parse(buf); if (!m || typeof m.id !== 'string' || !/^[a-z0-9]{8,24}$/.test(m.id)) return;
    const kind = topic.slice(base.length);
    if (kind === 'ping') { send('pong/' + m.id, { t: m.t, ts: Date.now() }, { qos: 0 }); return; }
    const at = roster.findIndex(p => p.id === m.id);
    if (kind === 'join') {
      const name = cleanName(m.name); if (!name) return;
      if (at >= 0) roster[at].name = uniqueName(name, m.id);
      else if (roster.length < MAX_N && slots.length) roster.push({ id: m.id, name: uniqueName(name, m.id), k: slots.pop() });
    } else if (kind === 'leave' && at >= 0 && phase === 'lobby') { slots.push(roster[at].k); roster.splice(at, 1); }
    else return;
    publishState(); renderLobby();
  }
  function renderLobby() {
    const n = roster.length, ul = $('lbList');
    $('lbCount').textContent = n; $('lbCount2').textContent = n;
    ul.innerHTML = '';
    if (!n) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'QR 코드를 찍고 닉네임을 정하면 여기에 나타나요.'; ul.append(li); }
    for (const p of roster) {
      const sp = CAR.spec(p.k), li = document.createElement('li'), dot = document.createElement('i'), sm = document.createElement('small');
      dot.style.background = sp.color; sm.textContent = sp.type;
      li.append(dot, document.createTextNode(p.name), sm);
      li.title = '눌러서 내보내기';
      li.onclick = () => { if (confirm(p.name + ' 님을 내보낼까요?')) kick(p.id); };
      ul.append(li);
    }
    const ok = n >= 2 && client && client.connected;
    $('lbStart').disabled = !ok;
    $('lbStart').textContent = n >= 2 ? '레이스 시작 (' + n + '명)' : '2명부터 시작할 수 있어요';
  }
  function kick(id) {
    const at = roster.findIndex(p => p.id === id); if (at < 0) return;
    slots.push(roster[at].k); roster.splice(at, 1); publishState(); renderLobby();
  }
  function start() {
    if (roster.length < 2) return;
    cur = { ids: roster.map(p => p.id), names: roster.map(p => p.name), cars: roster.map(p => p.k), winN: Math.min(3, roster.length - 1),
            map: 'city', len: $('lbLen').value, mode: $('lbMode').value, items: clamp(parseInt($('lbItems').value) || 0, 0, 60),
            seed: (Math.random() * 0xFFFFFFFF) >>> 0, startAt: Date.now() + 4500 };
    phase = 'racing'; publishState(); startRace(cur);
  }
  function backToLobby() {
    if (R.role !== 'host') return;
    R.racing = false; leaveRace();
    phase = 'lobby'; cur = null; publishState();
    showScreen('lobby'); renderLobby();
  }
  function close() {
    if (client) {
      send('host', { v: 1, phase: 'closed' }, { qos: 1, retain: false });
      client.publish(base + 'host', '', { qos: 1, retain: true });        // 서버에 남겨 둔 방 상태 지움
      const c = client; client = null; setTimeout(() => c.end(), 300);
    }
    R.role = null; R.racing = false; phase = 'idle'; roster = [];
    document.body.classList.remove('room');
    showScreen('home');
  }

  /* ---------- 공통: 경기 시작 ---------- */
  function startRace(rc) {
    R.racing = true; R.startAt = rc.startAt; R.clock = 0;
    R.me = R.role === 'player' ? rc.ids.indexOf(myId) : -1;
    beginRace({ names: rc.names, cars: rc.cars, winN: rc.winN, mode: rc.mode, items: rc.items, map: rc.map, len: rc.len }, rc.seed);
    $('myRank').hidden = R.me < 0;
    if (R.me >= 0) {                                                     // 참가자: 내 차 뒤에서 시작
      const me = runners[R.me];
      camMode = 'me'; $('btnCam').innerHTML = pxHTML('camera') + ' 내 차';
      me.label.classList.add('me');
      frameAt(me.d - 8, TF); camPos.copy(TF.p).addScaledVector(TF.s, me.lat); camPos.y += 4;
      frameAt(me.d + 7, TF); camLook.copy(TF.p).addScaledVector(TF.s, me.lat);
    }
    if (R.role === 'host') $('btnQuit').innerHTML = pxHTML('close') + ' 대기실';
  }
  // 결과 창: 일반 모드는 그대로, 방장은 '대기실로'만, 참가자는 내 순위 안내
  function onResult(ranking) {
    const btns = document.querySelector('#result .btns'), note = $('roomNote');
    btns.hidden = R.role === 'player';
    $('btnReplay').hidden = $('btnAgain').hidden = R.role === 'host';
    $('btnBack').textContent = R.role === 'host' ? '대기실로' : '홈으로';
    btns.style.gridTemplateColumns = R.role === 'host' ? '1fr' : '';
    note.textContent = '';
    if (R.role === 'player') {
      const at = R.me >= 0 ? ranking.indexOf(runners[R.me]) : -1;
      note.textContent = (at >= 0 ? (race.mode === 'last' ? '나는 뒤에서 ' + (at + 1) + '번째' : '내 순위 ' + (at + 1) + '위 / ' + runners.length + '명') + ' · ' : '')
        + '방장이 다음 경기를 준비하고 있어요';
    }
  }

  /* ---------- 참가자 ---------- */
  const iconCache = {};
  function carIconURL(k) {                                               // 내 차 그림 (한 번 그려서 PNG로)
    if (iconCache[k] !== undefined) return iconCache[k];
    try {
      const sp = CAR.spec(k), W = 420, H = 280;
      const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
      r.setPixelRatio(1); r.setSize(W, H, false);
      const sc = new THREE.Scene(), g = new THREE.Group(), m = carMesh(sp.ti, sp.color);
      if (m.material.map) { m.material.map.colorSpace = THREE.SRGBColorSpace; m.material.map.needsUpdate = true; }
      sc.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, Math.PI));
      const sun = new THREE.DirectionalLight(0xffffff, 0.55 * Math.PI); sun.position.set(3, 5, 4); sc.add(sun);
      g.add(m); sc.add(g);
      const sph = new THREE.Box3().setFromObject(g).getBoundingSphere(new THREE.Sphere());
      const cam = new THREE.PerspectiveCamera(28, W / H, 0.1, 60);
      cam.position.copy(sph.center).addScaledVector(new THREE.Vector3(0.6, 0.42, 1).normalize(), sph.radius / Math.sin(THREE.MathUtils.degToRad(14)) * 0.74);
      cam.lookAt(sph.center);
      r.render(sc, cam);
      const url = r.domElement.toDataURL('image/png');
      r.dispose(); r.forceContextLoss();
      return (iconCache[k] = url);
    } catch (e) { return (iconCache[k] = ''); }
  }
  const joinMsg = t => { $('joinMsg').textContent = t; };
  function showJoin(msg) { showScreen('join'); joinMsg(msg || ''); $('joinBtn').disabled = !synced; }
  function showWait(mine, st, msg) {
    showScreen('wait');
    $('myNick').textContent = mine.name;
    $('myCarName').textContent = CAR.spec(mine.k).type;
    const url = carIconURL(mine.k); if ($('myCarImg').dataset.k !== String(mine.k)) { $('myCarImg').src = url; $('myCarImg').dataset.k = mine.k; }
    $('waitInfo').textContent = '참가자 ' + st.roster.length + '명 · 방장이 시작하면 내 차 시점으로 경기가 시작돼요';
    $('waitMsg').textContent = msg || '';
  }
  function applyState(st) {
    const mine = st.roster.find(p => p.id === myId);
    if (mine) { wasJoined = true; clearTimeout(joinTimer); joinTries = 0; }
    if (st.phase === 'racing' && st.race) {
      if (st.race.ids.includes(myId)) {
        if (raceKey !== st.race.startAt) { raceKey = st.race.startAt; startRace(st.race); }
      } else if (mine) showWait(mine, st, '지금은 경기가 진행 중이에요. 다음 경기부터 함께 달려요.');
      else showJoin('지금은 경기가 진행 중이에요. 닉네임을 정해 두면 다음 경기부터 달려요.');
      return;
    }
    if (R.racing || !$('race').hidden) { R.racing = false; leaveRace(); }
    raceKey = 0;
    if (mine) { if (!editing) showWait(mine, st); }                    // 닉네임을 고치는 중이면 화면을 바꾸지 않음
    else showJoin(wasJoined ? '방에서 나왔어요. 다시 들어가려면 닉네임을 입력해 주세요.' : '');
    if (!mine) wasJoined = false;
  }
  function onPlayerMsg(topic, buf) {
    const kind = topic.slice(base.length);
    if (kind === 'pong/' + myId) {                                       // 방장 시계와 맞추기 (왕복 시간이 가장 짧은 표본 사용)
      const m = parse(buf), now = Date.now(); if (!m || typeof m.ts !== 'number') return;
      const rtt = now - m.t;
      if (rtt >= 0 && rtt < bestRtt) { bestRtt = rtt; offset = m.ts + rtt / 2 - now; }
      if (!synced) { synced = true; $('joinBtn').disabled = false; joinMsg(''); if (pending) { const p = pending; pending = null; applyState(p); } }
      return;
    }
    if (kind !== 'host') return;
    const st = buf.length ? parse(buf) : { phase: 'closed' };
    if (!st) return;
    if (st.phase === 'gone') { const t = '방장과 연결이 끊겼어요. 잠시 기다려 주세요.'; joinMsg(t); $('waitMsg').textContent = t; return; }
    if (st.phase === 'closed') {
      if (R.racing || !$('race').hidden) { R.racing = false; leaveRace(); }
      synced = false; showJoin('방이 닫혔어요. 새 QR 코드를 찍어 주세요.'); $('joinBtn').disabled = true; return;
    }
    if (!Array.isArray(st.roster)) return;
    if (!synced) { pending = st; ping(); return; }
    applyState(st);
  }
  function ping() { send('ping', { id: myId, t: Date.now() }, { qos: 0 }); }
  function submitJoin(ev) {
    if (ev) ev.preventDefault();
    const name = cleanName($('nick').value);
    if (!name) { joinMsg('닉네임을 입력해 주세요.'); return; }
    try { localStorage.setItem('rv-nick', name); } catch (e) {}
    joinTries = 1; editing = false; joinMsg('입장하는 중…');
    const go = () => {
      send('join', { id: myId, name });
      clearTimeout(joinTimer);
      joinTimer = setTimeout(() => { if (joinTries && joinTries < 5) { joinTries++; go(); } else if (joinTries) { joinTries = 0; joinMsg('입장하지 못했어요. 다시 눌러 주세요.'); } }, 2500);
    };
    go();
  }
  async function bootPlayer(c, b) {
    R.role = 'player'; code = c; bi = b; base = TOPIC + code + '/';
    document.body.classList.add('player', 'room');
    try { myId = sessionStorage.getItem('rv-id-' + code) || ''; } catch (e) {}
    if (!/^[a-z0-9]{12}$/.test(myId)) { myId = rnd(12, 'abcdefghijklmnopqrstuvwxyz0123456789'); try { sessionStorage.setItem('rv-id-' + code, myId); } catch (e) {} }
    try { $('nick').value = localStorage.getItem('rv-nick') || ''; } catch (e) {}
    $('joinForm').onsubmit = submitJoin;
    $('reNick').onclick = () => { editing = true; showJoin(''); $('nick').focus(); };
    showJoin('방에 연결하는 중…'); $('joinBtn').disabled = true;
    try { await loadScript(LIBS.mqtt); } catch (e) { joinMsg('필요한 파일을 불러오지 못했어요. 새로고침해 주세요.'); return; }
    client = mqtt.connect(BROKERS[bi], { clientId: 'rvp-' + myId + rnd(4, 'abcdefghijklmnopqrstuvwxyz'), connectTimeout: 8000, reconnectPeriod: 2500, keepalive: 30 });
    client.on('connect', () => {
      client.subscribe([base + 'host', base + 'pong/' + myId], { qos: 1 }, () => { ping(); setTimeout(ping, 400); setTimeout(ping, 900); });
      if (!synced) joinMsg('방장을 찾는 중…');
      setTimeout(() => { if (!synced && R.role === 'player') joinMsg('방을 찾지 못했어요. 방장 화면의 QR 코드를 다시 찍어 주세요.'); }, 6000);
    });
    client.on('close', () => { if (!R.racing) { joinMsg('연결이 끊겼어요. 다시 연결하는 중…'); } });
    client.on('message', onPlayerMsg);
  }
  function boot() {
    const q = new URLSearchParams(location.search), c = (q.get('room') || '').toUpperCase();
    if (/^[A-Z0-9]{4,10}$/.test(c)) bootPlayer(c, clamp(parseInt(q.get('b')) || 0, 0, BROKERS.length - 1));
    else showScreen('home');
  }
  $('lbStart').onclick = start;
  $('lbClose').onclick = () => { if (!roster.length || confirm('홈으로 가면 방이 닫혀요. 참가자 ' + roster.length + '명이 방에서 나가게 돼요. 계속할까요?')) close(); };
  return Object.assign(R, { create, boot, backToLobby, onResult, close });
})();

/* =========================================================
 *  설정 화면 · 아이템 소개
 * ========================================================= */
// 아이템 소개 팝업 (설정 화면)
(() => {
  const icons = $('itemGuideIcons'), list = $('itemGuideList');
  for (const k of ITEM_KEYS) {
    const T = ITEM_TYPES[k];
    icons.append(pxImg(T.px));
    const li = document.createElement('li');
    const ic = document.createElement('div'); ic.className = 'ic'; ic.style.background = T.bg; ic.append(pxImg(T.px));
    const b = document.createElement('b'); b.textContent = T.label;
    const sp = document.createElement('span'); sp.textContent = T.desc;
    li.append(ic, b, sp); list.append(li);
  }
  const close = () => { $('itemGuide').hidden = true; };
  document.querySelectorAll('[data-guide]').forEach(b => { b.onclick = () => { $('itemGuide').hidden = false; }; });
  $('itemGuideClose').onclick = close;
  $('itemGuide').addEventListener('click', e => { if (e.target === $('itemGuide')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
// 화면: 홈 · 일반 모드 설정 · 대기실(방장) · 입장/대기(참가자). 경기 · 결과는 그 위에 겹쳐 뜸
document.querySelectorAll('#todBar button').forEach(b => { b.onclick = () => applyTOD(b.dataset.tod); });
function showScreen(id = 'setup') {
  // 설정(일반 모드)·대기실(참가자 모드)은 홈 위에 뜨는 모달 → 그때는 홈도 같이 보임
  for (const s of SCREENS) $(s).hidden = !(s === id || (s === 'home' && (id === 'setup' || id === 'lobby')));
  if (id === 'setup') { $('names').value = cfg.names; updateCount(); }
}
// 모달 단계: 1 참가자 → 2 방 설정
function setStep(scr, n) {
  const el = $(scr);
  el.dataset.step = n;
  el.querySelectorAll('.step').forEach(x => { x.hidden = +x.dataset.step !== n; });
  el.querySelectorAll('.steps li').forEach(x => x.classList.toggle('on', +x.dataset.s === n));
  el.querySelector('[data-prev]').hidden = n === 1;
  el.querySelector('[data-next]').hidden = n === 2;
  el.querySelector(scr === 'setup' ? '#go' : '#lbStart').hidden = n === 1;
  if (scr === 'setup') $('msg').textContent = '';
}
for (const scr of ['setup', 'lobby']) {
  $(scr).querySelector('[data-prev]').onclick = () => setStep(scr, 1);
  $(scr).querySelector('[data-next]').onclick = () => {
    if (scr === 'setup') {                                   // 일반 모드: 명단 확인 후 다음 단계
      const n = parseNames($('names').value).length;
      if (n < 2) { $('msg').textContent = '참가자를 2명 이상 입력하세요.'; return; }
      if (n > MAX_N) { $('msg').textContent = '최대 ' + MAX_N + '명까지 가능합니다.'; return; }
    }
    setStep(scr, 2);
  };
}
$('goNormal').onclick = () => { showScreen('setup'); setStep('setup', 1); };
$('setupHome').onclick = () => showScreen('home');
$('goRoom').onclick = () => ROOM.create();

/* ---------- 명단 CSV 불러오기 (일반 모드) ----------
 * 이름 열: 첫 줄에 이름·성명·닉네임·name 같은 머리글이 있으면 그 열, 없으면 첫 번째 열.
 * 엑셀에서 저장한 한글 CSV(EUC-KR)도 읽음. 기존 명단이 있으면 뒤에 덧붙임. */
function namesFromCSV(text) {
  const rows = text.replace(/^﻿/, '').split(/\r\n|\n|\r/).map(line => {
    const cells = []; let cur = '', q = false;               // 따옴표로 감싼 칸 안의 쉼표는 구분자가 아님
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true;
      else if (ch === ',' || ch === '\t' || ch === ';') { cells.push(cur); cur = ''; }
      else cur += ch;
    }
    cells.push(cur);
    return cells.map(c => c.trim());
  }).filter(r => r.some(c => c));
  if (!rows.length) return [];
  const HEAD = /^(이름|성명|성함|닉네임|별명|참가자|name|nickname|이름\s*\(.*\))$/i;
  let col = rows[0].findIndex(c => HEAD.test(c)), from = 0;
  if (col >= 0) from = 1; else col = 0;
  return rows.slice(from).map(r => (r[col] || '').replace(/[\n,]/g, ' ').trim()).filter(Boolean);
}
$('csvBtn').onclick = () => $('csvFile').click();
$('csvFile').onchange = async () => {
  const f = $('csvFile').files[0]; $('csvFile').value = '';
  if (!f) return;
  if (f.size > 2e6) { $('msg').textContent = '파일이 너무 커요 (2MB 이하).'; return; }
  const buf = await f.arrayBuffer();
  let text;
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(buf); }
  catch (e) { try { text = new TextDecoder('euc-kr').decode(buf); } catch (e2) { text = new TextDecoder().decode(buf); } }
  const names = namesFromCSV(text);
  if (!names.length) { $('msg').textContent = '파일에서 이름을 찾지 못했어요.'; return; }
  const cur = $('names').value.replace(/\s+$/, '');
  $('names').value = (cur ? cur + '\n' : '') + names.join('\n');
  $('names').dispatchEvent(new Event('input'));
  $('msg').textContent = '';
  $('nameCount').textContent = parseNames($('names').value).length + '명 (' + names.length + '명 불러옴)';
};
$('namesClear').onclick = () => { $('names').value = ''; $('names').dispatchEvent(new Event('input')); $('names').focus(); };
// 명단은 입력 즉시 저장
$('names').addEventListener('input', () => { cfg.names = $('names').value; saveCfg(); $('msg').textContent = ''; });

ROOM.boot();          // 주소에 ?room= 이 있으면 참가자로 입장, 아니면 홈 화면

// 나무·바위 복셀 모델은 처음 만들 때 1초 가까이 걸리므로, 페이지가 뜬 뒤 미리 만들어 둔다
setTimeout(() => { try { sceneryTemplates(); } catch (e) {} }, 300);
