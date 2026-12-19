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
// ms 로고 (assets/ms-black.png · ms-white.png, 투명 배경) — file:// 로 열어도 WebGL 텍스처로 쓸 수 있게 data URI
const MS_BLACK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAeAAAADvCAYAAAAq9Qf0AAFqg0lEQVR42uy9B3hUWXombDTz2+OZcQdyk1OTo1BCGSEJIQmECEoI5ZxzzhkQICSRcwaRc2yg6dxt+xmPx+Pd/7e9s7tO69Dbw/R4vXYP5//e79S5davqlhAd6W7V87zPrXDrVjj3nve8X/y93xu8Dd6+I7eGhrohX8fnVNfWWnxOTV3DkMF/f/A2eBu8Dd6+pFut1ST7Vd5qamoGJ/DPRbiS+GjrQOPl0NBQNaSqusLuf9nYVG/xWmNjg8OWri0Otc11DlV1NQ58rPrGIXV1DQ4tLW0OeXkFDk2NLXRceq6xYUhtQ73NsRX5ZuflO1TS96lpbh6SlZnjUFpcRu9rcqin74bXW1tbHU6fOu3QYHo8eBu8vQi3Gt08t2fPniGNjY0OdXV1fI6eOXPGYe/evUNwnR08eHCI/rmWlhZ+XF9f7wCY7g85e/Ys39+5cyeuySFATb1cGO/cvZuvI90ci89SxxmC+2pL14vNtVZVVTVk//792vWj3qu/6Z+LiYkZ0tTU5LB9+3YH8zXfyK9XV1fjNav5oHGIfm45dOiQ9riZruvBs+UFvfX1nf/B/Tce/LCxuclhz/59DnTCPfckqwjfevs9IlOH591Pf7+uvmLI//MHv0eEV60911xTpxFeE5FqfUOlQ+/eWoc9e3vp+Tq6+GscahqJuDuaf1BZVzukuq7a8Ducu3De4eTpU39w8PChnxw+euSVI8ePDTtx6vTwE6fODKXt0L37D75ysu/cj3ccPfT7+8+fdbA3vmqhYL2AGLwN3r7ojQjRQZGijowc9MSC840WkQ5Nuv0qKyuH6AkIZApiAnEBRMp8jPPnz2vHx3PqutKuL3oPjo/HithwrqvPBvESHBqaGvVk6KCuARCn+r6KxEHCIGT1GX19fT/A4z279zgQgfJCAd8LW/U5+P4gVzwXGRmpFgYOOsLXvjeA/009xjGtvo+ZgOm/aGtrAwav2a/6du3atR+dO3duOK22ZrW2twfVNzYn1NTVl5ZXVnWUllfsKymtuFhaUnmzsKDkcX5+4Uf5eYV/npdf+MusnLxfZufm/0VOXu6f5ebnfZibl/82vX6voKDoIqmpw4UFxZ1FRcXVZWVlGaR6V5PKcqbV5OSjR4++dODAgUFl9JxkLS/4xiENjdUONQ3pdBFiNV7nkJ+UOiR+eZhDc4288Fqbmg3/29PnzxCxnh66Z+ee2W2b2wOr6uviyysqy8vLK3cSzhQXld7Kyy14JyMz6+dpGRl/k5ya+rcJSYn/GBu38V+iYmIV/il6Q+w/RETH/M36mJhfRsbGfhgTG/coPiHpakpa+v6UlJRNWVlZhXQLp4vdjc6piZcvX/7JzZs3B8d78Pa13Gguc/jggw8cHj569MO+8+d+ePZc3x/evnf3J/cfPvjx5StXf3zixKkfX7t246dnzpx76fjxky9funj5lZMnT75C5DaUlO9QUoLDd+/ePZIej+zu7h52+PDhkUSSo2jewusjr1+/jn1GEEEOP3bs2FAiaH4P7TuS9h194NDBoT07e2nBenI4CZSh3b09o0ghjzpy+Mio3t7e0fv27RuO49BzI48cOTIaoGONocfD6f4IHIeOO5z2HUnHfY22w4gIR9D9YT09PfisUTR/jibgs0fQdtiVK1eG0XFfoX1f3bFjx6v4HfRdhnZ2dr5M+wzv6uoaRt9/BP3OV+nxy7t27XqFrs2f0v4vnT51+o/oM39Kx/4xXbM/BIFDRRup8sHbF7jdu3fvD2iA52zatGkNTeZV9Ecfo1XQWzRZ/lNuTv5/pKamP42LTxRRMRvE6jVrRUjoahGwPEQs9QsUPt7+wt3dW7i5udPWU7i6LRHOrm7CieDsYt66uizh1z09vYW3t68IDAxihASvFGvWrBO0Svvdxo0bP0lNTf15dnb21ey83J7istKc6toav4OHDw9774P3Bwe9n1tdLa2sCWmpGUM2boyDudihnla6zaR4WxvNZiNSrX9Ek8i8utrGiLLSqs7i4tIrBYVFf5GZk/3bhOSUp/GJySIiKlqErV4nQkNWi8CAYOHr68dj5kpjvGixs5i/YJGYNWe2eH3GdPH69Jli2gzC9Bli+oxZYvqs2WLanDli5rz5Yt6ChWKxo7NwonPCw9uLjuMrli1bJoKCgkRYWNhnhE+io6N/GR8ff5rIuYHOtwiaGObSpPOTwREdvD3rBhVIIuEPaSE3mohlLhHDClrQJ+Tm5pbQgq+Tzqu9sbGxZ2NiYm6uXbv2cXh4+J/ROfdfV4ev/qsVoSF/Exi0/G/9lwf+47KAgH/0D6DtsoB/CvBf/i/+/oEf+/r4feK31O8TOl8/WR64/ImPj8+vCdj+ZunSpb/x8vJ64ufn94TO6U89PT2fEH5D958sWbIE9z+l7acuLi5P3N3dn7i6un7q5ub2W2c31yeOzk5PXJa4/Ybwa0enxU9on09pn99gX9oH7/8NbX9D7/mth4fHb+k+3ov9cBy8hu0TZ2dnHP/X6jG979f4bDoW76+A70nP/ZqO9Qnt9wm+D0D7fkzP8X0c2/T5n2A/es+/0vMf0+/4mH7vP/n7+//dihUr/jIkJOQ2zdFldI1Ox8K5vb19cE7+IreLFy5P2r17b05jc8v7eQWFn2Xl5IqMrGwRl5Ao1kdGi8CgFcKTJl4XmkAXLFosFjo6CUcnF7HY2YWecxceXr70up/w8lkmfJcGCD//ILF0WYDw9sVzvsKNCNfRyZnfO4cm5Gk0WU+YNEVMnvo6YTphhpg6baaYPnOOmDV3npg1e65wouPToIuwVWuIlKNFXFyCSE5L/bi0ovzK5s5tEafOnHl5cOTsm24xKcGnq3/uEa349+w74NfS1nGopKzs73LyMM45Ii4xRUREbhAhK1eLpf6BYomHp5i/yFHMpHGYPnO2mDvfkcbcRTi5YKyX0rguE/60aFq+IlgEBYfwfZqwhJ+fPy3ElgoXWmjNm79QzJg1R0yZNp3GejJhkpg4eaqYPGmqmDhxMmPK5GliOp0LCxcuFDSRELl7MznThS7oQhcbNmz4byS/i0hdTHzzzTcHFfLgzbzQpHP70tUrk7Z392SUVVT1ZeXk/X+Jyan/FhEV83TV6jUiOHSVWBawnOYlHz6fMVdh/gHmzp/P88xUmn/Gj58oxo2bIEaPHiNGjXpNjH5trBg9ZpyGUa+NEa+NHS/GTZgoxtB+I7EfPadeHzn6NX6M7YhRozUMGzHKBkOHj9QwfKT58bARI8UrQ4fxdujwEfz+4SMl5P1R4tVhI/gxvof6Ltjiu40eM5Y/Xx0Px3p12HCLz8PnYx8J+Zv0vwufg9+B+6PHvEafRe8bQccYOZyONYyOOZSfe23cWFpczxQuri64Rn+bn5+fokzug2flQMwvFy46XL95e+y2rdtXNzW27KupqfuwsLD4SWpKOivb4NCVRJ7+TJogV9zHCb1hY7xIy8gSJWXlorq2XhBZi7aOTaK9Y7Po2NzJ2LRlG4MIkh5vpde3iNb2TaK5tU00NrWI+sYmfm9peYXIzs0XdMGIqOhYOv464bdsOU3wbmL2XCJomrSnTJlKmCJmTJ8l5s+jCdrFVfgH+JPqXinWrY9+mpiU8i/pGRkPCguKykixex44cOCl7zv5qvvKX75582YHmKqaWprDq2tr9uTm5/88ISnlM5qkeEzVwsrTy48XTqGrVmvjXFxaLmrqGmjsOkTHpq1iy9Yu3m7e0iXaN3USNjOIzPlcaKLxbWhoEvV1jaK6uk5UlFeJopIykVdQJHLy8kVKWoaIpUXUurURImh5MFtKFpCCnk6KeeLEiRqmTZsmZs6cKebTJAliptU6Ebvfb1euXPnh+siIhozsrGU9O3tfHbySv1+3w0cOj6ysq1lbVF7alp2XezUlLfW/RG2I+c3qNWuf4jz2pcWfu6c3E+38hVg8ysXfuAmTGCBLEJgkw5GSSAkj6fGI4aPEqJGvMUbyPpIUR4x6zUSCINmxGvni/mtjxzHwnCTAMbyfgiJQiVGmz5bHHTpipAUhSwIerm1BniBcdR+E+tIrr/Jj3JePh2rP/9HLr/IWz7386jB6/IrFYwX5/uH8mvk5eYyf/NHL4qcvvWI63kv0uUPpuxGRD6djDH2V7/Njen4YEfO011+na3c6RNJvi4qKOmiR/OPBs/QZt1Nnzk7b3Lm9r6q6/t+LiopFYmIyq8vAgCCxGCbFhYuEj98ysTE+QVTV1Imu7l5x8PARcejIMd7u3XdQ7N6zT+zeu1/s2rNX7Ny9R3T37hI7enbytrt3p9i+o5uxrWsHTdrbxaZOSci4j62atJta2njibmhsEXUNEtW1dTTxl4nsnDwRHr5GuLu7i9mkwqCUJpGCAiHPIpU8f56jcCQVDtP1+nURIjY2VqSlpf23rq6u1d+n8UxLSXFQwRM2Y33q1NDGxsau7OzsT5JTUmhxFSOCV4bywgoT1NwFC1khZGRlic5t3WLv/sM8zmqsMb4Y595d+2hc94ienXt529W9S2yl/eUiawsDi6xNm+h++2bR2tJOZNzKhFxb38gkjkUXUFlTK8rLKhmlJeUiP69QYOG3bt06Vr1z5swhRTKeJsGRFpgwYYKYMWOGcHRaTBOsEynvoP9ORNzWu2vXhMGr+rt7u/LGnR92794ZXFpUfCElNfVf1kVHiZVrVoug4GAi3KXC2c2ViHY2W9LGT5zEAOliEQ+LG851L5+lws8/kAExIe8H0PuXMWCx8fbyZdcK3/fxM1nuljKhQz17ePnwYyxWcUw8h9cA1yUe/BhbCBYFZ9clNoDAcCIhgUUCgO8oIdU5trg2rQEXDiyHuI8tMGvOXN7CSoXfO3f+Alb25ufmafuq57EflD+2OOY8WgBjO3e+PP7seWo/WL5m0vPzCHPpPXNovphP6nis+MlLf6SRMebjyZMnCy8vL1FTU5MyeMZa3e7cufMHBw8eXNS+eVNNZXXVm3kFBU+SU9NEOJHW8uUr2KcH3yuIuITUCpGzOHDoiDhy/IQ4fPS4aTI+asaRo/TcUXGYnlevH6V9j504xVuFI8ck1GQO7D90WOzZd4Am9n08uYOwJVFjMu8iUt5MhNxOKrlZ1NKkXVVVLcrKSEHlFYiEhCSxejUI2YvV8PRps4mQp7AJacECqZIwgdNE/llCQsJ/SU9P304qMGjv3r0/tWei/bbfnF1mD8nLLbQg39OnTr/a3NycWl1dfYGI9x9iY+PEKlK1vktpMvHyJMW7XGD860ipYnG1Z99+Hu9Dh49LmAgYwPPAwcMYQ7x2kvc5cPCo2H+QxvPgYSLtg2LfgUNE1DSmu/Zo6KWx7eUFmQQ+CwsyWEzaWjpEMxF0XS3GuEaUlxMZl5aKgoICQePGiymYnzGmWGGPGDFCDB8+nDF6zBgxacpknnQXERl7+fr869q1aw8lJSWt27Zt28jBK/7basVp4nP4xu1bDqfOnBlbWlURmZmXsychNeXn4evW/i4kJEQso+vb2RVERcSxcAERmTPGX6xavZoWlxtFSlo6W1sKSFhgEQ8rG6x1uI/ncvMLRWZ2DgP7JiSlkNBIFDF0jayPjBJh4WvZ+rd8RSgR/CrarqTrJZRjXAKDQui5UNoG0/MhYkWIuh/M7hcocGz9A5drgAvOHkDw3r5L2T0n70tXHQCyh9kc8PDylve9YEb3YsjXfJn8sT+22E8tEDxM+8qFgty6uXuw+9B1iXlhgPsKeE0uDtxoYeBKWxfh5OrCW1f3JfQZWMh483+PeI9RY0jl08J4/PgJYty4cSSSZuO6/ejP//zPB91Ejx49/gFNxLM7OjqqaVXyV7m5uU9h+gtZGcYrP5ywyWmporW1VRw+dFScOd0nTp44LU6dPC1Onj4jTp/tE6fO9NH2nDjTd16cPXdBnLtwSZy/eJlwie5fZPSdv8j7njh1msj2uDZp7ztwkIkWk/vO3XtJQe1h9OyUCnlHT6/YQRPy9h09PDHv6NnFqgrY3tXLE3YnqeUtWzpJVW0SjaSQa0gZV1XW0ERdLgoLikk1ZTIhY+UKE+brr7/OK7GpU6fyyeDiwv4JsWbNmv+dkpLSXVlZ6Xvu3Lkffct9XryISEuLHVJeE+SQXxr+g6TktCEXLl0aSmMdR7/xclZW1icbNmwg0l0llhLphoauEmlpGaRGm2nRs5vG6IiJYGkRdfSYtmA6ffYCjfVFGuuLPNbAhUtXxMXLV2l7lc6H8+LY8TM0vsdofKGO9+uItVtsgZVjU6dUwR2bRXtbB2ETKeMO0Ur3m1vbWSXjMVQy9t2yZStvt23rEm1tbaKlhRRzbS2TcV5eHpFxGi28ElgdBwYGskkavqlXhr7CZjD4o8aMH8djj9cQwBIWFnagsLAw6MiRI4PmsBf8hgha4NjREz+gRduE4rLSrNT0tI/WRUR8FhpG52+gv1js5sIqzMnJic+BpJRkUVRSTAvIetHSQecMnTdNdN6wJa2pRdQ1NrHFBdY7hcrqGlFWUUVkXMFkDNdKYXGJdI3kF4isvHyRmpklktMzRFxSsoiNTxJxCSkiNi6JERObwCQdvWEjEX0sA4/VfbhzIqNjxLqIKEKkWLs+QqxZZ8bqNes4YBWA2wcA2QPqPvZZGRbOgBvIjDDtPhYHABYCajGg38LnHRyykhYHK/m5ABJY2GJxELA8yLRACGKr17KAQO2xes7SSrCMsXSZH70eKAJXBNHxQziAEiQ8aeoUNkPDKoXrb9asWcLT0/PpyZMnF3+vT+o//uhnP+rdtbunurb+aXZuHp8YWF250YonjAa3nSa/s0Sa58+fF6dPnRUnjp8SfUSy54lMAZDq5avXxLUbNxnXb94W12/cEecvXOEJ+tiJM0yuMD3D7KzMzZ00icLEDOC+/jFMlZtosgVgrlS+QwCTMszRejQQWcCfjGPg2F3dPXycDprcGxuaRWUllHEFK/YCuoiSaCWLAKCZM2ZzMAWAAB8EV8yZM08E0MlFKklkZma+TSfIt14lNTTWOURtCP4B7u/dtze+oanxf6VlpPMEgQsUq10ERkHlwgqBBRKsFQAsFSdOneEF1lkaz4uXr/P43rpzX9y+84a4cu0mL7iOHj/JCyilXLdvl+iEK2HzViZZa7TTWLbR+MEE3dLSxiZo64mRzdHVtax8MY7YVtDkiNdrGxppMm1lssYWChljnJ6eKaDk19FkBmsNgvMmTJgkXoEPjDBs2DBWyTCHLViwgN0WERER7+/fv995kOZe7BvNMT+uqKrpjk9M/gwkBMKAioMJFYF7LqTO8guLpItji4oz2cpzinSBbBZtdO7hOcwXOF8VsEDs2bmb5xDMH9gPcwviUMorq5iUgdLyakZJWRUDcQsgaKCopFQDyBtb9VpBUQl9t2INIHSo7Jy8Ao55wH35OF+D/nE2LTIxRyvo91P74pjq2Gq/rBy1lQGU6ZnZDMRtpNFCwuKxhkyRSgsMAOr/2Ujjrdw/g60FCMYFkUNpw3Q9dtx4Fj2wUkH4zJ07lxbTW3O+lyfyyZNnx3fv2F1MBPWnGBiYVLCqCVm5ik+U7aRSzp45x2R75vRZRl/fBXGRVM6VK9fE9es3xU0i25u374qr12+w2j115ixPxFA8Pb176ETuFVu399CxejTSlReCiWRNgVggWZzsMDcqgsWkCiiSlZNsm/QD02QLNJnAj5tbmEAwYWNyxn5QUpjgMdm3tXaIOnoN5kuYqLPoRExKTBHLA1dwYM+4sRPEa6PHijFjxtFJIk8ONzc3qKm/TU5O7qqvr3f6to2xSni/efPmj7u6ulY1NDRcTM9I/yyKFG9Q8Ape8cYlJDFhHj95mkn2uMmqcabvnDhHi6tLV67yourm7Tu0vUOLrZu06LosDh85IXp37qX3Yoy7NPCCqnO7RrxQrPz/YyxoDEC0zc3S39vUIIOwMC5ADamP6jqlQmoZFSbCxQJK+YIxhlKhlFtMeCBfvAaSBmD5wGIrmhRHaGiY8HD35AjqUaNGERG/IoYOHSrGjh3LQVwgYlqR/wcp4lukiN0Hqe7FudXXNw4hYpxLyrSVJvhfhq9dz8pLZVXgPoIzET+wuXMrn8+wsmzDvEOLcRAriQx2ZcH9AasbXCF4DOLdsnUbzzEgWpx7ZRWVTKo4p2CKluboAkmQeUSIuSDFQiK0AgaCQ0FymEdhrgbJISNEEZt8rEeWBdlZ76cnRJCZIkKQoiUxSnKEiygpxRJ4Hluj10COCkgdBDAPIIMlLiGB43lgAY2Ni2dAvQ8UWNTjvTheTOxGUuzhbPJ+fcYsMXL0aDY/Y+GLa2/WzJmiva21+3t1Mv/Jz+794OixvdFNjS1/X1JSIeLi4mgF6c2rSKzYzvT1MZmCeAFMwhcvXhFXr14Xt2/dFffvPxBv3H/I5Hv50lVWR1A+ULfSPLyTA29gGt5G5Nu5TfprpZqVCrbVglBb5SqzqYmJUykfFYRTVVNrQp3uvjEQkMVBPPVSOdXg/TQRl5VWsIpqbGzmCR/ARA4STk/LFBnpWZy6tGD+IjF+3EQxYdwkPlEABPkgYCA8PPzfSkpKdh45cuRVo/JtL+rt9u3bPyUifpSTk8Nj7R8YwD6aHFpNw2Vw8fIVdhvAfIwtxv7KtetMunfu3Rf3Hzzi+9gXflyMLcYVQVVwAWCSU8FVynLRsWmzpmy1SGcaFyhUjAMIFRHPGAOMDYgTKCqyVAraNp9W9QQQaiE9xlat9LG/2hYXl9J+NDFm5ojs7Fw+plLM2Vm5YuPGeM4bR9oSVuGvvfaa9BPTxIDALRAxTNPe3t7/kZmZeXrXrl2jB+nvmz5/776ybVtXOxHPp5jM4U9F0A/S00JXreKFO+JDQKZQr929vey6QjAgyBZWHIiC4ydPsSsFri28B/ODMjFjq9Qt7gNKueI8A8wqkpCdT0SZRySZy7AmSqUIrclODywYQI7YKuCx/jm1n7pvS5qSMOVWAuSpYE2OGzbGWZCqMpFHRm9gIIffjCgWZcDa9ZHPhLX5XJrAV7HpGgFniCp/lUhXZS28/PLLYjpte3Zsv/e9OZmPHz/u3tra/IiI5CkmI6R2wE9SXlXJJ+eFS0S85y/wZHvu3AVx+fJVVrp379wXd+/eFzdv3Obnjx45LvbTCnI3+2t3M+lKf63y8fWSut1GZLtFtLRuIpJtZ7MigqWkSq2XysYErDjLKio4CAKQphuYdUp5ElarUDxWz5u3pabVqvTVFJMqwgWE45QRoIgwAWOyZxNmpVRHyqxZXFQqcnPymYTj4xLZTzx//kKOoMbEDIWE+5iY/fz8RFRU1F+TQlr7ouewnTt3buTmzZsLampq/iIpKYkUYCj7uCurqsSRY8eIZK8y6Uo/PUj3hrhx67a4e/8R4+bte/w8TNLKfaB871hcbTUtrGTq2Cb2rbHpmMa3ls3GdZpyZYItLuP/Gi4AWCAA/O9ATnYeE2SWSTlI9WA2hcGkrEeGphwkoCigPHCMHJogc0mRYIvjgYwL8or480H2+NyNGzeimAfnjCN9CQstEPBo0wodfiqkM9G18XfxcfEd1dXVrw9S4dd7e+edd35/69ZtEXS+/CXy+WHKRCEXZ1d3kZySQYv4zXxeAiBbBPUBmMdgxYEwOHbiJBMuFoZY5MOioohWka0KvMI8k1cgzb0gWalSMzXVGJ+YxKpuY3ySla83gYgsjtMxFeDGg58XkH5eW8A8q/ax3TdSB7Of2NpXHL52nQ0kAa6z8B8rv7H+sfQfr+Y4H1g9AeUzXsF+4VDNd4xFjz1In7H0H8M3rALGENiFyG5YKWB+Ru7wMFrsqrgbWKCw3dXT+8//47//1+/uQvfhw4e/v2vX7uhNHVveJyXxWfjqtcLN1VOsCV9H6qSJVC4p3gsXRJ8pkEZTPzQB3yUFdOvmHQ66OnTgiNizm07yXXtpSytOWm32mgh36/YdmgpC0ExzS4cpRaiBCBYmnWqTubBM84tI/0cBAz4QsxlHmnIA5beQpp1cA1OOMTAZq/dhIs7LlRM+Jn8NeZIIoLpYiWHVS/fTUjM4gpqIloOScMIgzQVpLSBiBGyZiPhXubm5BVeuXPnpizTeBw4cmE7Ks6u0tOxfUlJSBKJB16xZw0FLRMri2vXrpHpBuNfE7btS4b751jvi0eO3xa0793jignKQasIclQyT3tbt3ZzT29bRSRNam6irbxFVNfXsH8NEJtUo/a8YVx0BgjAZtMiBxQFBXkBqajojBSazZFr9J6XqVvlJ2qSXEG8LaTIz74Mtxg3R+TA7A0hXYsKmz8Xn4T6UMaKnEbiVRZPs+vXrORoeQXgwjY0ZM0YjY4w5Fl6oKkTj3YD86EFq/GpvH3300dAtW7ZUFRUV/c94It5lNKG7L/FkVQarGZQuAvv27Dsk9u4/wAtEWG4UECgIEzQWg1jcy3OzUpt/zERbwPMEFCsIFucQFKIMlNrAxAfCkwFPazXSCl0FrBGhK8OJrFabECYDmlTA0woJEJQiMT2RqUAniWAN1q8FBEk3ERYfHBRlBahLa6jAKCNwRLWfP+c/+xBUNDWiqwHO79cgI6oBlT5lDyraGrEkAKoZIlUKKaoqdQnpXoqAlQl6Is2n27u2iT/92Y0j38mT+catO+Np8nyAkxDmCQwi/iicyPDtIWK174IMprp08Qqr3DfffEs8fPgmB1TBJ4jJGKtINvPs2i96e/aInm6anHfQpLxV5nbCpINjQv2w2biqlk2MyqyYl19kE1wgV5lWPo9MS5+IdXCAMvEYQflDLGG5Dx87I1tkZRA5ZOaJnCz4gvM0ssf3wuIAW5hpcEGGha/hfDsk5WNyBgnDfIkJG2URMzMzf7Vjx46FL8J403i9TmPwT/jtWAUjzxBkdpnU7qUr13i8L1+9Tkr3jrj3xgPx7nsfiXff/1DcJuJFgN3u3bvFTiJepAWpfG2OWN7WxQFwGGMoCbgDlPmuqIgmtfwSUp2F/J9mZtBCKUOSrp5olVlOb2KDD14hMSGZYWRKg7XGHhBstSFmo4jRRZvqTW5QTwCIGd8D30u5HWCyrqTFIZ4PDg5mInZ0dGQfsSJhACYzPE+Lmb+vqKryGaTJr+Z28fIlz9qG+n+AxQaR7G5uS0RkRDSfj+YUxWNiP4mBEyfPcgCoOq8xT+EcraiqZsKVwVLw5Zbw3KPmG8wBuCZwfcMEC2IHwUINquhhqEJJqKtYDWKLIEUJmUokidES5ohhYxiRog+dc9ZQ+cZ6eDP8hNdSHXyWDgh6YoUyBdw9vUyQOcoqL9kaLkvcbKHLXVbQ5ytL8nXkXGGVlzxpyjQi4BFsggYBQwGj0l1bRxvxzdW//vnPrv3oO3Mi19Y3DqET0r++sflXWOlh9YZVCSYo5ObihFVpQpfoPoj3jTceiocP3pR+3eOnNOLtNU3GO3GfyLdre6/Ysnm76CAV1NLSwSvN2voGXm1CBbFJmEi3qLCE/XEwMWZl52r5dHrStSZWYxI1Q5mDMInLqDszjIINjJDMaiuDgdSklJQMzZwJs1MqqaQs+p64aPEcfC0IJsDKFIFZWMFhQkYoPQJ34E9cu3btP1dXV8d8U7nDp8+ee7W5rb2UVvl/D1+OD12c+M7dO3cx4V65fo19vQiYg9p95933xduE+2+8SefBZZrQDrE7Yd8+mZvb09NLK9MdHNCCxVVjc6uoriOlS5MbVARUrrRYENlmwo9OY5lC/50J+E9Z1aZIVQs1msjKNllTrAwTOQKKUI0CO0CwimRjoi0RTYhCWkdkDPutYP5TKgbQ9qXnQNZwM+D7qIUBiJgXiXl5bJoGESP4DuYx5RvGFhMHFl5LPDw+3kjSrO/8ucH8xS/p9v/+9V/9cEdvT1pBUeEnMbGxbGFavny5KKf5BHPRqZNnxEkEgiIwkM7XK1dviavXb3NqYy/NTZiDEP9RVV3LiheuKU4XItJVEbkgXJn6EylTeGhOlGQryRWkujw4mAnWrEpXaLAmV0siDeBUHEAr1rHUT6cw7cOCUPshVnfk71pBKVQj6BWqzOv11PJ7ZY6vu00REJXXawkXA9juZy4S4sJlhxXxqsfIwx8+QhbIwRz60ksvsQJuaW0Rly+f+9c//eN3vhtlgo8cO+6+dXvXg/zC4s+g3rDaATkdOHSUTtpb4tzFS+Ls+QtsZr6LgKqHj8S9e2+Ii5cui2NHT4i9e/cz2YJ0Qb7Iw91mmow72jtFcxMp3ZomUVVZJ8rKqrSkdRWsAPMOSBf+uExSm5mI7tOUbLZIRSQfkVwqk+3zkai9gIYE3eRuDW2yB/Acqaz4+BQTkkUCbTUTJh0Dx0pKkaZQEDMWC7iIOaovJkasXLlSzJs3Twunhw9x8eLFMFf/Lj4+/hfo0IRx+DrI+Or16z9tbd+UWVBU8it8P0waiEDcd+Aw+3fPnjvPCuHuG/fFW++8Kz784z9hAqb3sX8M0epsykMO9p59ore3V3R2dnK+d0NDI/vq5YRWohGuWkSphVNKagYRGvJvU3VINpuKFcHGqcjKBFamHBASa4YiWZUraYGoDRKRMVyFzRoREVG8tfahIThkPbBObrEfjhFNixRFyDBbQ4HT2HFRj9zcXNST5tgI1JrGOKOAAFKXXqZVOwp7zJwz+6nvMr9fxCUmhA/S5xe77T2wP6a2vv6vEEy0jP7zVTRntbe3i4sXYZm7wDEnl+hcvnbjFs9Xd+8/FGfOXuBqayBe5Oxi8a/8uDg3E5NTeOEm1e06Jlq9X1MRrD6v1V6Oqz7X1dfPXyNXPfSEamnGfTbcjWBg5nUjpQq46mBNqnrIYhn9kayrBUCUINBFi50s4eRoC+t9dMAxQLiySpezqYiHGz83cuQozZUHEzS2DQ31oq/v1Ke371z99rp30McRfXQvXLo0t6ml9QkmxhWhK/mEQPoPcjWvXL3JOZxIGbp7/w1WQA/ffEyPb4ojR46J/fsOMuDf3Wny/0ni3cZBNpzmU9skKitqRVkpTcoFpSI/r1jzpeh9sPD7gXyhLtj/lm6bU2YdAWgd6WcEFf1nBHMYvQ56M6YJcaSA4uKSGBtjExkqMlCZnXEs/XfC9+XfRQoZkzP8w4iMhilFJZXDRInniKA/6+joWKXG5asYb7T2+s/f/W5I++ZNl/DdQDo40bFIgVXjwqVrou+cLH5yhxZX73/4IZHvn4rbd+9xCoYsC7qPyXf33gOiB758VBfbvJmLW9TV1XEAG4gX46sI12yh0C2GEuViRv2nEgkWJmImWKtUBUCRLqtbk1Ltj4AV2dqDdUQmgDrS/SGajiu/ZyxHiUMFZ2RkMKCGMaawfCBamitsjRwhRoweJWbMnoXKP/+RlpGx6fSp078/SKXPfzt69OjqrNycp+sjI9gECqsTFo5Xr16VsSm0gEQQ6NtvvSsePHqTz1+YojkGobFV1NEiEcGbcBkp0zLOFyy+EDENsu2PZO0pWkW0A1Gw5qpU9s29/WGJty3M5mEzXGEiJrig3j4UrLvOTGxgEtaXttSTrm1JS2eNNBVxWsBxkS2s9zE129EDz+EzYeLGf4H7qJmt4mmwoMW2pqZaHDt25Ddn+76l9RYQjXv79u0/7O7tSauurfkfqN8LZzsCBjDZXr12nSblK6SE4Pu7x6QLXL95i4MWUPIR6gemRwRY9SCdqEv6dlvapF+XowdJCZUUVzDx5iGAKbdI5HAOXJ6FH5fz2RTxKh+gQUL310HAGxPMxKuR7MYEM/FuSGBY57Fhy2Rtej8HArHZMg0+XwEflSp/iMn5dVORcdxHUYewsLAnRUVFLTTB8KoOza31Y/ZF1fHly5fHNLW0nAARqshF+GdVpTHk6SJnFwFWD998S9y+d5eLayBoBSljKIwCEuY6zTt6xeYtWzltiL6XqKqC776EA6kwtprSpXFUFgqMlfk/T7Ii328RAa+RgEKOiIhgCwcWWNgmJiYK5YuEbxhWD8QADCMCHmYi4cnTpnDVpaCgoCu0KBo2SKkDu926dWtYV1dXG10jn6wMWyV8/f1EeWWlFpEP9Xv9+nVx9+5d8fjx2+waw1yFeITW9s2iHgGeNQ2seuEmglUFUcRK7SKYKWC5tZIN0GBWs3osM1S0/ZHtQP2t3xcC1h8HahjfDf81ynLCLA7rEVw5sCpBAYOAq5CBc/jAp/sP7B71rT2hiXz3wPeKOqXouwo/IAKo4OsFYL5BTuebb70t3qBJGc8pJcT+3d69HFQF/24nOte0bRFNjW2iurpeVJRVi+KicpPiLeTIYUQWA4gozTJSvDrfrrVfV+W6GUFN7s9LzEb5cWbiTbBQuHoYJZGrSV8RsT53DseFeUuttvF6ZHSUcHR24nqn06a/LmaSMiISfurh4UH/T/b9Bw8e/FCfsvRFc4j7zl+Y09jc8gn+Ky4pt2IlVxs7d/6yVpUMSgHECysHFlogXEQ179qjgun20HhjrLdx+ccGXmRJMx78u2xqzpJjioAl9uViHBJTNOLVrApxtkFSRv8zCDh2Q5wF6T4L1j5fRcJMxAb5iutNJud164zJdu2a9RZATjCyAQBM3ijwANLGcXm7PkozoaMGOvpSj6NJ46VXXhYjRo1kIkarNUTG06LrJqm2HwzS67Nv7Zs2XcU5xt21/IPY9YU6A0h7RAzKzdu3xaPHb4n3P/yI4xYwT7Wjqp2p2A5iTVS3LEW8CJRSgVCWPlmzX/bzkurnCXIyDHzSkayblxfDiGxVUJQRYHI2Il7jJg7KP+vEcHRy4uYkwMLFjhYAsc53XCjmL7IE0vGsoV7De9T71XEB1NxGsBb6t69YEcq15f1pEYSKgyhJOWHSBG5bOHbCeFFeUSH27dvz263bNo3+Kq2GX8ntwOFDC7Zs2/ooOzf3KcLl3WmVAX8IAm8Q5Qz/HyoY3X/wUDx49JhJGApJNjiQPl4uoAHiRU5nR6dobGgVNdUNolxHvKx4c4r6JV1M1Aq2ijfNIoDqeQnYkojpflL/pCyVmSUBK7+jHv0RsEpO1ysxScjxfFwZCJZO90HC0XQRuDIBvz5zOk/Iixcvfurp4fk0ISHhl6SA/XRt/ww7EdmdrHSNq0m9zq2srv0b/EbUfIXvve/cJXHp8nVx4eJVHnOM8eO339FSilR+tvTn7xLbTOUhpeJt4nzoYl0LQFWuDm4DWC9AvoggTrCyMDwPAQMbsYCxCriyjmY2gkbEWBRFyYCrKKv8SY2EPycB4745f9IM3o9ImRU2kTEmERT3R3MH1JVGz1OQMJQxKeSnwcHBP8vJyRmsomXnRnPO/Oa21vewiIUqhVo9ceIU+3iRhXHt2g0OBsXCETELOJ9R/x3V8hAIiOIZyPXH3ILrGmMO4oXilcQbaBEIZR0MZU2aA/HbPotwrTFgAvb2Zjw/AdsqX/tdlJ6TgBc9PwErEpbHdjI3Y/Dy5F7fIF9cZytojCZNmsx9gScTCY8dP05MpOuouKREbNmy5dOGhrrXvlUn88Ejh1eVV1Z+gkkQHS5ghkTDAkS7XqCVJHy9Ugk9Zj8gmiIcOHSYk9XR8ACKCDm8ndtkRDMUL4i3tKRSFBXI1BL28eaQ4s0uMKWYZGv5nGbizdBMzQrWalcRsL7aiz0Cfl7YU8LKPKrMz/YIVw892arJHZGT1mSs1DGOj2LviclJIjImihRpELfxgm8YJmlU0YJZOjAw8N8LCgqyPm/xjhu3b/24u7enrKyy8mMoM0w6cBFcYffCVfbt37p9n/1kCFRBswS1uAJkDm8X18Ztbmnjso9IE0NhDFg1oHYzsmURDK34QLIpehlBa+w3T2CfunlhY0us+oArZbpXpvy4+EQZmJUwcFgTtkbIVqZqWfhAZ54msuTAq3U6MtYRMBOviXyRFw8gYFEWKQjXUlJWrVzNEwhqoofTAhfHClsTzn4tjPMYFPAYPYp9w6iqhYA8Dw+P3yQmJrZs2rTplUHK1ZHvrl2BOfl5H6O9pffSpZwmxFY6xCycvyRuXL8tHr/5jnj/vQ85QBSWGkm8Mp8Xkc2wPOGcU4oXPl6oXpiafS3yWo0J93lhfp+9LQEdidT+3kufEXBlZG42yq31tMAS/X0Pc/CVPdOzbcCVM8NMwubgKo2EHXUqWIf+CBjvUeoXxwb5uhH5epCyR+vHYFK/SCPbsCGOF7LTZ8wU8+n9sBJOnzmDrYYVlZUI+nxSXFz47SHg031nw6vrav/Pelr5w/4eTZMQKlidM3UeQg4viizA5IyTGQX1Ze3Tvax85aQsA6zQ+L62ppEVb1GhmXihekG6jIw8ItscmwIKWhEFgsVzOgKWJmiliNMGWNj72YW/jcq2WZuizYo40YI0+iNg47Js0drzNkS8MVbEJUqSWbMeymkNK2BV8xS+Q0zMqERFBNxy/vx5h2f5gdva2hxMapn32b6jqwsdXaD0kLMIfxjGF4utS1duiEeP3yXV8CEX00D6mCJeRb4gXpQA5eIEldUy7Sa3gK0ZWFSx2qXJLdkUXMX/HUeLJzIsyFXnU5dBbRJqX4bJZ663XoDQk58BLS84wUT8Bp8PxNqxXGipSVFmvzEI2YaAw83ki8pnIFgQrz4PFFgZaguUP1xNJIy+sgtpgho/cQKnKoGAEWCCsUZbxISEhH2DtKv5fF1KSko+XhEazD5zVE1DsBXmLNQggPJ9/Pgd8c7bH4jLl67z3IScXpSqRZAVrDJYzMG/j8WRVL3BJh9vgGZetke01n7Xgahdu2bpL+IfRuqQCYqAjfzCRqq4v7zdZ/uAVfqQs04NSyWsJ2Ejf689AlbKF+9ns7Ori3BxR9CVB/0PvmJZYAAvXuM2JvA1jWt27tx5/B6cAzPnzObUpKqaGsyLn+TkZr34BNzS0jKEVpJ59KX/My4hns0RUCuyeP55npAR1SzTi95kEw4HWWk9dffxpKyKZ6gwfqhemJpBvsrcnJ2VzwUVuLBCOnI9jQlYQa+ArYtf6AuIW3bceH5Y+5WNzNf9q2KzWdpoErdHwBKWqlgScYyIjt1ACjuWjx0RHcXBWSBhBBwgnxRR0lDC9PzT5OTkbiLhASWd79u3b2xHR8fJ4tKS/wS5oy0k2jhijKWv9z4R77vinffeZ5Mz/ProBKXIFxHwynzHxTPKK0Q+TM3ZskqVKpaRkpquWRP0wWz2CFjWn03SoqCZNJP0sHUfJJkWanp8XgLWLwTUYiDG5GNWfmZltmZzNUgYStgEvQLuj4DRmlEPEHDIqpUCre9AxN6+PjyhgHRhhsaiC2NuCsb7LDU1Nff7Tr47d+6MKi4u/hQVx7x8vUVrRxunx0H9Ys5CTflHDx+Lhw8ei2NHT3GqI4I/UbYWKY641nGdQfViTJCzqyKZFfmymdnHDgF7DYyANdI1ESmOiWNbB2zJ1nsBdmEb3GWGDx1P5fp6ovKU77MXDC8iAfPz1uqXCBjk60ljvNR/GedT41pDhTvMM5gXHBc7sW8Y72EVvXCBqG9oAAH/Ois748Un4BOnTudXVNU8xeSEFmtQMuhMhFUkVpRQu/D1Pn77XS43aO6zK9sBykb2W7nzR50p8AY+FZghVf1cgFVRRqZGntYVpSwrUKVrbaisSda6otXzoH8iztQ+28iU/axALttArXiLfp32SBg+J6hQi8Affi5G8xGD3NdFrBdh4avZTInIv6nTZeEOTNTILyU1cOP0qdM/ra+vH9KfGt60adM95KWilCQKfqBQxs2bN2nMr4i79+6Jdz98X3zw0Z+wxQP+XdkIw9zMHipCluSr5gIpuVycINcipYgXL/iPEqSfVyM9A38vTNDYDxcTCDPFgFSfB8mpRLQw4etgVB0LObq2MFgcGFbHiuFAuYioSIF0FwATg1LDSgWjHzKAPG9YKwBVDckCK0MZAUHLeevn78+R7xhbKGCQMKI8UcJy2bJlnzU2NhZ+X8n39t07riVl5b9FcNv8RY58TiLKWba3PM/FNB48fIvO5Yfi0JETNC9t5hK2MDkjJiE5VabYSeIN1VSvvuiFUQqQvYhjI7WrlKsiVwVORyJC5cpUKPEYuFxDfylM2nfTVbbyVpWslg7MNG5EwEZBWCgYowCrCwDLDODipqpWuXE+O/ojA6hZACBt0hqLFi1iWBLufBuo/fAeHAvHxWd70uIA5Xsxx+H6iYyMJHGWKtAIBtkjS5YsEd7e9DuWuNJ3pgUBkT/ygImAn2RkZIx5oU/mnp27SkrLK57GbIwTix2deWKC7wSACQeTMNJOUFgDUc6oeKXyPdEwAeQLNYTuQwhmKK0g1VtkajJtCq4ClCqyR7KqJZZ1a6z+2ms9C5+fgDMsing8DwGbu4kkmlRxvI0vWPMt6ggYUEUeVMoLF3xAdK6pClNsfBw9v45XgVgpImgHBIwi/yafMBFY8mlSBz+x5xdub29vxIkL8l1NyvfAgQPixo0bnJ5x69Yt8fidt8Vb774jzl28aCobudPCtYBFFsYZjS5kN5dc/l9VRTELC4FObdoScJK2H4hX725IM/D/W1hCdC6Kb4KAZWGPGAsSZpgUsQUJh4XZEPCKkJU2UAQcFBJMhGwi44AALk0KSwdSK0DEKDKASQokTJNPyffO57t3T0hhcfGvw9eu5SYKCPCTaXLniHzPictXbsimH7fuid7d+0RTc7uoqmng4j6oYIVzD9cV/nNzSlGARTTz86T+qNf16lYpXEWe1sS6NECS8JdGwAYm6q+KgKFIlepV5PtVEjC+A3LmUcUM8xuupejoaC5ug9rrmMu8fbyFvz/9/75eDBBxU1OjoEXqJ3SNjHkhu8w1t7UO6d7Zm1VQXPw7RDojnwpBNKgQgzaBVy5fF3duo6i+SlQ/ruV57tq9lxURerSiSQJULyobFRWXagXJudGziXxZ+SoTs56ATWRnVsW2sMgD1jVFMCPXpmBHf0Q8EAK2bRadZhFx/axgLXOVLEk2skqTbasuPQGvM+Wb6nNNLfJOI+REHxMLE3U0+4Q9vL2YgOETBgkjQAsna1xc3I2enp6RVmbnMR0dHXdJ+SKqlot/nD9/nhZZ1xiPHj0S7777rnjj0UNx4PAhsb17By2w0Aqym8kXrgWMs6oOhHFWhTSwOFGNDhS52jU36/KfZX9RQqrZ3/8s8rUmYaO4gaSUgRFwAi2QFAZKwGyK3qAnYFogRcmxUfnEiJhWPuHwcLnQwcRhS8DmgvpMuibiXRGC8oUruGAHJh2knkH5wu0AAsZ4YxKjsf5ddnZ2/veFfPfv3784tyD/1zDVu9N5jhgE1WsaZucbaGv64DEHD7a1b6FFYg0DvXXjElJ4gQtrA9LslFlXn6M70MAqEJhe6ZoJN8CwLrMNsYKEaVwBjYDt1HS2NkH7aPWbzWZnL99nRVDry0haBmK5ubszXAkuSyT05IsFIMDE6yqJV0sL0pGvEfEq8jUyNxsRMJ5XBIzjQmHje3h7e2tlRHEdIacexFtUVMQkvGyZH10rQUzCAQHLhI+Pl2htbQEBf0wEPFbFvLxQt6vXrwWWV1b83zXr1nNXiUqkGV26KvpoJXn12k1x9+4D8ejB25wvJ3vzSpMzomBhilQFNaQaqmLVqxojoNACt3HTka+RH9ee/9ae+ViriGXqSKTHQNXw5yPg9GeapftTwiptSeX+qu4oioQVAVu2BFtvASbhyAie6KM2yMl/VfhqNlNiQgaglOAj9vf3f5qUlPRnW7duHZqRkcGBVzU1NacKCwt5Ukd94nv37rHZGXj8+LF4//33xcOHZvLtYfIl1bu100S+jVyEXtZrlkVSUN9aka9S+1oUs8m0rAhNI71EGUSlFjY8/mnPD6N4AUXA1uRrj4BRFAN4LgI2kbAiYCyGoIIZuhKWKjhLWRrCTEpYmaBBwJJ8ZTH+FSG2QFMOTDrYwgyHwDssslQMgKm14f/t6upa8V0mXpXDSdsP4IKZNXcOnY8NXMcZgaCnzpxlkfDg0Vtcra1j8zYm3qLicu6vGx0TJ1aFreW0IkWCPksHFlxl9DpIV29WNpuXB0jAgQYIMCZf61rQ+sYJmr/Xp7+mCF4WChc+XMOmCDApKzOziXQtTMwGKUfPVrkm3+6CBQaYZwO1vyJgfAc9AeM6wHWEYkWYw4qLi5mEAwMDRNhqup6CAul6oTHw8xUdHW0oAPQxLVBfPBP00aNHQ2ob6j9FwNUSWl0jgpV7uJ6/yOH7t27eFY8eEvneuCsOHzlmQb4wR6I9IHyACMBBQEMu6jTnF9h0I9LMzjplY0S+AzUtGxHvi0LAyEF8FgFbl6Y0k3AUE7E9BayR8Pp1GgkjQAvqC4QKEsbEjGYOIGI6eZ+ChCMjI/uIYEqam5v7kpOT/x1BXCAbmJsBRb7vvfeeuH37tiCFIbZ2bRfdvT203SY2dW7h4Jba+kYuUgCTM1KK5H+UqdW2lirfknxlUJWZfJWZOVlreqFzP3zLCBgm6Gi2RBgTMNeP1kzRSEcKtyBhc0cc+wQcRAoYEw6glDDGGSQMawcIGOONiYrG9d9IEaz+rhLwnTt3Xmlvb7+Kkp4IyMktyGPShfqF+RkiAV24UJlPkW9hUZlIz8gR0Rviuc1fQGCwhaJUvWWfh4CVidqIfL9MAjY6dr8EbEC8+hxf69xei25DmrJ10dKKjJStRXqRowlGkczz59tAkS7u4/wFnkXAIH8ocPh30V8b7hhcB7iOFAGXlZVx+088vz5iLS2yQkVI6Ara109s2sQV+P6ZrosXi4CPHj8+D3m+WKV7uHtx4QRUiwHxosAGol7vvfGQCRnRr7K2r6x4JP29Wzigody0wszNLxHZOTL1BN1+QLqpVnm71sFUZp+vWfEa9dwdKPRm6YH7gDMH2HrQmHyti3v07wtOtCldqfKHrX3DRmUPVQEHvRpWAVoYR+SV+tDEgDZdM2fP4RZd06bPeLpwsdPTwKAVT6G0cGFDxSKgDhGi9+894KC69z74kNUDCmvAstHTvZMLanSQ6m3CIquqhjsVqSAr+dtTbQqTqMIZ+vQhbkiQkMIRi0bmZVVgRZ//bZkHnmYDG9JNlT5fvd9XT7Ya6ZrI1gJWAWIDUb4W5S05JSnGQvkqIEVJFtxYy9ArYUQ6s883NJT9+Uy2RjApYJAvJiBsoQYwkcHSIbtnTReOi5xQnOBJTk5eyvHjJ79z3ZQam1uOw70BEywCPEG8p04j2vmiuH7jDheJOXLsGC8UVVctnKOwKmGhI+swW/p4pVnWR7c19u+in621b7c/su0fAf2+Zku6RtW2fIWXrw/D08dbwtubc2Q9uAKWB5GuOy/WABCYMilrZOvaP9kam4/n28X8BXPFvPlzPhfmz5+rI2B5PEfHhcLZZTERsDP9Bjfh6+vNpuXgkCC6jsLo2owV+QW5NDdViMqqcrquVomYGMRf0DUWvkoErQgUWzpRia/u4+yczBeLgDu2bH6EHNNFixaLVJoYEWx18uRprhiDfq6IdgYRI+8TxTXg88XkrKJf6xubNPLNySsSObkouJBnUcHKOm9XH+2sUn5UR6CBKtzPo3y/LAIeSET0FyFgPQmrgKz+CFhPwojIxeSPNBesrpEgjwsan4nJB51cMJEgUE41ybhNigGF6FEZCOpBVbPiilZbu7RqVuXoe1okGycoU7P+NypVrzc3c49cKN4EmfbTn2/XiHi/bgK2CRL7sgh4jSUBA4qAV9KEgbQjDrp6BgEr8kXdaACPMZmiGAtIeAottqZMnkYTl6MI8F/+NDc3f9l3iXz7zp9biGuT07foHAf5onECop2vEfki0hlmaFnytILIt5ivY7jWYFlQ5mZ9dSqVdqPUoj0CBlEbke/nJWB7ynkgpS31Ob+KeK1JF0C1KJiUjfy4yoysTxd6lhlZqdfPS7B6zJ0/W8ydJ/FcBLzUm857f7FyVTBdR+G0aI6jealA1NXViJraKrFm7WoSABtEROQ6JuFQUsFbt20RjU31/zsnN2vsC3Ei33vjjZe6e3tO5eYXPEWFq/U0gaNWal/feXH54lVxy0S+IGFV2QqQyncHdy5SQTj5haUa+SLAAX4WfelIy8pVGVZRzll2g6oGSrpGatcI9szM1uSrinroA65UpS2jSlrPqiNtDsJK0GBNwEZFO8yVsmREtDUBG5Ewuu6AFNbTpI8JCqSLQgP4npiEEOiGlmD4zVeu3RA3TPmRIGCUFkUBFYyvuXrZZo18C0yR7Hivdd4zfotKj5IEbGluflZkMytfGg+1aFNqmF/n96RxqoEFjCKeU1Jk1TBCQnISw4J8TQsBfcCVglEesCJeo5aGqoa0Kl1pTbr6ClnmetBrNGgK2JTvG7zKSAUHMQJXmNUviBc+MKSMqftQLSDhmTNni0mTUCEN7SudUZrvZ9u2db30XSDfD//kjx3qGxuuo0gMfJiouoaAK+D8hcvi9p03xNVrt9gdhsIaUL44V3ENgXxBkiBQi6pRunxXRcJGJmcVYCUJ2N8mnehZebvPm8v7rKYN5t/gw4rX01sfUOWuBVOhaIWLFfnCnAuoalX6ilUgO2DRImPfrTIjfxkErJHwfFsCXrhwnikSeoFwXLyIvrcTpxR5eCwRS5f6SAJeGcwEm5gUL0pKikR9fa2oraum63C9SEik+XRDFF2XEWIVXVednUTAjXVPcvOyx33jJ3JNfZ1D987eurzCAk5rQSNokK/qiYmc30dEvjA9Y3WplC/SjFTRBZgvscos4FZyRWx2hvJNz4RpMsfYT2dgbv4ylO8XSTnqL+d4oHWkn9VJyaausVVxB2v1a10xS0VH2yNhPRFHRERLUmDyjpaFMcrKmYyZoDfEsipGRxHsD9J9770PWAVD+SKSXeVxo6oVzM5lUBJ5hVxUI82UkmVU+UtTvwlmf68i3melFakFmyJga9+uPEaKDWyKbMD3biLeeFK1wEBTjoyI1yLa2aqjkqqEZa14tTrRWuCVrhkDka4CyFcjYEXCHPUcohHwciJelB71Xx5oQ77whcEEjZxIbDFJIv1s9uy5rIRnzpgt3Jd4YhyKvgsEfP7ihcKU9DThRmRZVVPL/l4UB4J7DMVioH67duy0UL64fkJWrmKCtFS8lsUmzCTs1a+/14h4BwJ93eiBNG14VhS2pY/Xw1D1ApwqZBVEpVKErGs0y4IYtiZlI5/tl0XARiZo/WdjMbDYyUzAnrS4WOrnw8FVUMBQuUnJCaK8ohQKl3iphs3PKalJbJqOjY1hM3Rn52a8/iQ/P3fCN34inz571p9WiB/HxsXRgHlxBPNFWkH29V0Q167dFA8ePGIFLJupH9TIF6qIybdRphkVmCKds02ql4lXwQ4B95fH+3n8vZ+fgO0pX8sylLapRqlfOgEPpGSlImK9PxgEak3CUF0gBhAw/k8QKY6DlTSCpvAbZs+dx8BkEkXHvXL5mujt3UWKt4vV75atMr8XVYIqK6tFfr6OfE2pVkaBZCrQitOKTIRnnRrUbyBVP8FVXxYBm+s/xxngqyVgWYyjHwIOMxfgUCoYBIxiHCBgZXpWBAzSVcBjREajDN+sWXPEjBmzWAnPnTtf+C0L+Hu6Zhd+m8n3wIEDLgXFRf+GqOfo2FjOxABQe/7Wnbua60QVg0H7QJz3IF//wOUWqrG/ZgTWBKxPLTIi3/5UrHUhD/sq1ndAjReM6jgjaNZC7ZoUr2WakLFf16Ie80IJiyCoBS8GAaOQhp6AEdUMAoayBQGnpiWL6mrUem4mwdDAxJuekcqm6bj4WDZJb9vWyQqYCHh8Q8M3mAe8Z9+BVdXVtZ/BfOa4yJl9elC+WElCDaGj0U0iXyhf+H0RcNXNk/N2NmXW1CICtlozO0vyzbEq32gccGVP9X7ZZKsnWD3R6gtqKDLVw0yiSaYc1v6BfRKSFNGqxylWObDGxNsf+Rr1qjWTcIxNipJeEcsc4Uj+HxAwh9+FdAv8XkSsg4RnIGBn+kwx9fUZrCZgAamtb+AxRooR6nZXksJAYXrk16FpPEy+yckyV9bSfJ6g1WpWflMQXKIqqpGSaj4PDIk33eTLNZuW9bW8tUYbBuZmw/zeJEu1yybnpCQNKsrZ0vRsS8Bms3MsA717FaKiojSgCg96/AIog4i+vgoItIKp2SLqebUE/L6KdFGUA5GbiErHFtAHXClYq19PnoTlhKwChFxc3UwqeDYDeeGYbOnYT2gsPb+N5PvRBx+8VF5R8bO1EeuFD/32w4cPk1joE6dPnxbXb6Ie/V12nUAVI+gKAiCCFkcrghFwFUT/iz8LDdVcAKV13Uy9biU8tT646r+0rtdsJuFlNl2Q7GHgZOttA+nLNZuUGbpgKn1xDDc3ZwZICnB2XsykBTguXijhuFBnXl5gA7PaNQismj/PBgsWwFQ8xwpG0cxzBrTf/IWz6bOIfBfNFYsc50nQ98JvgO8XxTTcPd24whXye4OCAznYCibmjIw0BFiJzZs7RFtbC6vf7JxMCwKGD7iuruZJQUHeuPr6bygP+I1Hjxxa2zf9HJOTl6cP+6bOnDkn+s6eZzMOuhlhNQny3X/wkJZqtHX7DlZE1bV1TL4FRWXs71VmZxTZtx+0ZDY7DzSH94sQsHUJSWtFq1esRmrVunKVta/WqM+vZS/fhAEq34QBdUuyJmAFIxIG4FLA/rBq4PdKZbyOa3WjSArMc0hDAAFPmDRZvD5zFj12FzNINSF/G4ssTGRoQcgLq7Q0k9JM1sjKHgEr8y6XkExJ1XWp6p+ArX27XyYB2zc3m5Xvxo0bTUQbZ+HblUFVkmgVySqi1ZOtFtmsI1tVbMO69KRSuMGhoRb5vXqiVWQLQPUqLFu2zML0zFGtOuXGJExQ6R8qMMvUthLf9f63kYD37t59AOcefi8Wg2fPnhUnTpwQFy5cEPce3BenzpwRNXV1ND/V83mL8x951X7+y5l8Pb39jPvbGhCwUfnI/gj4yzAjy8hrLwtI4pWmZVkYYwlt3ZiIVIlFBRAUoAjYydmRzbaAnngHQsBGry0iUrYGiNIGFmZrk4o22M8y1cj0Hj3xmqBMz4p8vbw8OAIa/t8QjoBezebmrKwMVr5QuSBhEDIpXZofEiwUMBHwr4mAv7kgrP0HD0fl5BU8DUa908AV4tChI+L0qT42P9+6fZfLS6KAOZQvuhopszOinZHoLgtslOmUrzQ7p/QTMaz3+Rrl9vYXVGUE+7m85kWAPjXGqFmC7GCkYE3GSc8kYCOfrb6Xrz731WyqtcRAla89AoYSVgU7zIikfTdwZDoKouBzEIQFPzDMy02kbJGfjQhMFFuZNGUqk/DM2XNpBbqIFRRMeFC++F/5/zSRbxIUfrwkYGvTc1yCmYCTQb5JqVp+ryUBpxuYmA1My6aAN33pTxvyBdEmSwJOSEnSkJiUrLU23KgpWbOK1StXBUWqaGWGdoCqdaC1yXh1mIQRsYYQkepVLLYqb1evZP1NQBcXBUW2eoBsFaB6rf2+UL9IKdHKBbp7ssrz9pGmaKheKGEQMXLCsaX3/mdBQUHFrVu3vjWpSbt37fHOysz+DP8pfvseUrog31OnTnHu+uWrV7jrkVS/pXyuoOEFmij4LJXk6+HpKxWvdSMBEwGDeLlpvbd3vwT83F2JvJdaVZ+y9C0r64Ve7Xp4eerIV/p02axMJOQK4l3iIuHmJFwBHfHqCdhGAethQMpfNgHriXUg+zk6Ehbr4DSflTwWGO4ebmx6hvrlCOjl/nTNBTOxbtgQLbKzM0VzS6PY0b1dbN7SwY/z8nLYNwwVjEAtHQF/M2lILe1tDnUNTT+PpIl73rwF9GUaxVlSv2dOnxdXr9zklBTUeUauryRfWeEK/kCYJ6GcCgqLNeWryDc1Pdturmx/+b2ft4qVfaVrmRLUX1SyPVinChkRsL7frz3itFa0Rnge8jUiYMsmDjEaKYNgEbUOksRx0VZtR08vB1RBIeA/xGcvdHQSc+bNJwKewsB9qGKkd6CAitZAISlJixDWfKJ6v68p4ApmZwt/rAEB8zlhWCzD2rdr28/ZqMMRyFZW3CIFy8qcQFuoV0uf7HpNqerNwQoamaINYPAqbuptxgoLMlWEam0eVqoVhKlIVBEngEApECj6l9oAz1sB+yuo50BA9ghYwZ3IBK8j6EZfCAE5wiBl+t6/q6urc/62EDAtJk/DioNgsjYiWqhfkC/Kpt65c0ds69pOi8ZKUV5VxXMHFqBwucD3yuTrtZTI19u4k48iXxAeSNFUxMIe+eqV7MACpLxt/M36dCez79kcQKWgVK85oMqFvjPULkh3MY2vowmLbQgYKTtMwjolrMdAVfFXRcDq8/Sfv9hpAcPJaSF9bwn8FqQdeXjK5gooKQn/LypcrVwZwsSKICuYm0HAPT07ON83Nzdb5OZlM/kmJyfSHLBObN++9Zsj4IdvPvphd2/PVjpBn+IEgZntyJFjtJI8Jc71XRL37j7k5HU0WAf57ty9lydtkC8aVauAK5QcRJpRVna+Rr72CNha+dqrbPW8BKzvnGQOkkq1CY764uT7+Ql4IBiI2XkgBGzdPxhBV/iPEO0MPxQWTpu2bBWNLa08fqhYhepVSF+YNWcuCnSIcRMmMQnDDI3HCObC+PH/Em8y05r648bGxhkGXbH6NZGvuQmCfQI2k2mqbWBVimwraPH+VEm6UL6JGCtW4XFaLWzuQhRFSjbCnPqjAqAU6Rp1ImKzsMnvCssQSDcoKJixfPkKjVz1ubfWytQerEkVxKiKJnDhBF9vhiJW6/3V83riVWD/r7u7DQG7ui3R/ISKhAGYowGQdkxMTB8R2ZAXnXz7Tp8Zm5GZ+QQWG1gj4PM9fvy4OHPmDKvfixcvipq6WlFagRoEebzolPnvgabKVr5Mvq5LvOwSMJSvmxfGQRKwWf0utSRen4EHSxkRsNmf6/WNE/BASVkjx4ULbGBtLlY+WxuTtsF+2rEXL9Q+X5Gus8si7bdB6evJF+oX/t/g4OVc5QrEioCrnJws0dLSpBEwzM9EtPwaArTgJ97eBQKu/g299vUT8PYd3VnpNCmjyQJy6BA9iGT1s+cucPQgQviRSwfyRcpRd88u9iHWN7bS6rKOlG8pq14mXxBhepZFhKo2UZomS+uykgMpJzmQBgpS7abpAqkyGAlJaYzEZNsUoaQBNmdH1K6tLzjJoHCGbe6uPTK2JszPQ9T9EbACyBbqFy4CpF/ExMay6RlKFrmSiGZG8BV89YgOxX+J981bsFDMmjuPTdEg4cnTporps2YSEc/i34dAKpviEzoTu76LkT7d6PlgQMAmM7Yi6iReCCSwr9bsr43lIuzohAIzsvLL6v2za3WBUPrSjwwiXmBlCJFwcAhDr3aNVK7yxeqJWK9wrWFEpvbI1YhsbZ4jQgEQvwF4eHgxoeqrG7m50n1XELAnkTSRDz12dFzMZAwChgqm3/C7ioqKsBedgGtr63cFh67kim5d27t5zkJ8yoVLl7mATPumLVyZDVH6CP4LWxUuAgOCmDBBftZlF82QixV91LMhqfqY1a41yfbXFckyWtnbgIgt04YMofP3DsTva4nFwpUIDHAhRWkN58UL7MJof3vHcHKcbwPr4xvtrz3vvIi/o5uLjHJWv4nNzvT7vT3dhK+Ph/Dz9RT+ft4i0N/X5P9dIcLXyACs+ISNrHgRAd3b282m5tLSYq6KlZaWwoBS3rp1CyKln2RnZ47+enN+6xocqmpq/xITJvwgzW0dpHRPMuHC5Hz3/n3unanqO6PKFXJBoZgqiXyLSipkaUldgQ3rFBGzUkmz6dM70HrORgRsXanKJjeXyBdITE5nIn7RCfirAsgX3w1+XqhimOzgB0P0esemTlbB1hYJWBAQRAIVPGPWbDF+4iQi4fFi4uTJpIKn80SB/8C68lOs6feqXF9FwM/do1cbA+lj1kOlLnHKU3ySKf1Hki4ImP3QOp+uCo6yiEC2CoiyJeCVDEnAoRoB92dm/jIJ+FkK1wiKePWwLi/o5iYJGABBo7wsenqrEoMIyAIZ0//8+EUm3zffensonacfgzBxrYF4Dx89ziQM8kVBIE45Kirh8wiWDlgs/HyXPYN8ZYcfRcD9NVkYSPtBY7XbH755Av4yMWDyNpEtEy4peA1uTmKJm5Pm62WogCsiXxBvwDIU3vATK5bL8pPI612/fi3NQ1G0OE9gfy+in7t2bOMgLBTjQE5wRmYaR0QrH3BxSeHHycmJI7++8P2PPnKgSXgzTbpc/xfpJupEPnfhItf8vXn7Dvt9VU9fDtZpaWN/YUlppcjNK+JIZy3P16AHa7JO+Q7E7KyHvSpW9tOazAo4xYqAk5JljiqTrvIFJyaxyZKJVleNKS1V5rSiLjGeBwHLik6JWqDUxnjL0pGKdJ7XHK0nSjPM/tuBwB7xKnM20oeQgoFgLDTkxn3U6UYwliJcvT8e/x++t5Orm5g+c7aYMm26GDt+nBgzbgyboVE/GueMZR4sbWPibNRvopXpuV/STTLBDgGrdCFFvDExMjp5I/5rgxQgfTSydn+t9PfKwKq1mv9X1V9WBBy2cpUIC6X7IZYErMjXyM+rj1A2Mkc/jwI2JFkvL4bRa1C0tvC0VcAu7hJukoSXoMi+qZeq0+LFnNNJi5H/aGpqynkRyffRo8fI1jiE6H2o1d6de8ShI8d5nkLTBYgHGSxYwnNRZES0CF4RivrXbCHol3xN3X8QtGav6IYR+dpXtM8LYwJWAVcytxcEvIRVILDE3ZaANSJ2c5bQkbErcmZNyvKLYgmR5BeFOxEs4LHEmRaELsLTw1VC3TcRrrePp/AmtYsevqh25U/EG0TEG0TEGxocSNcrKd/wMM793RAbzT7e1NRkUViYz1HQmza18xZkzASckcb7wFTduXUz9vvHhMS4oV/bibyjp3s1zJCrVq/h8oMNTc1MwDBBX6NV5N03HnD+rzI9b9/RY2opWG/q8VpiW2TDqAE6olsNWgg+i3z7C7CyF9hlgdRMRnJqJhNwcopsAg8zK+oV4zegrWJNdR33Nq6raWCTVXlZpSgtKefVcx56FWfncRlEkBR8ySAWFcSkSBT9eyXhJFs0HVCKWB8ZbdtUwTpoKlqr8aygOiDZgxEBw9SM48P0DF89AlDQ2xQLFxAySvKhT68cn0yL6l/4n/A70IFH+oKnk/qdJEa9NlqMnTCBCXjchInsF0WZxQ0xRMQx9JtjEy3IF0g2+WeNFW6qRRlILVVJPZeUbJGjC2WLz0MglSJ+mRIUrSldEC9MzzBBw2SNXsa5ubncEQXb7OxsTlfBazimSjtSCprzeek/B6IRqAXFTGo5bFWYlpPbHxFbK2GjgCt7BGxWuwYEbCJfe2BFawUvL09LFUwE7OqyhCZiN9q6sQL2pP1c0V7O2Zn3Q31fbOn/+6y5uTngRSPgzs5t/rieQJI4T/cfOCL27jtIJHyUaz9DIOC8Rqe1aLoOQmkRtXTpMiZf/F7rbj+q448+YtxehyNjdWtLpEZFPPqDIQGbIp3Rx9vHb6nwQ9rZ8kAuwhIcGsydfBDti4AjFJ3AFo9DTa8BUITBIcvZL6oQQmQVqkCvvQhYGRpEi16JsFXBGlYTwsNCuH0gzMpILUJ9Z6jWqIg1NO9EiDgo3cSNIi0lQaSnp7LPF7WfUX4SFbBgbobqxRYEfPDQfvYBI0ALAVsZGan8fG5u9j8SYb/ytZ3I1bW1N2FGhA8DJkkoXxAw1C+UL3J/9+0/xEFXqsoV/IXo84rVZW5+MRNwWmaOFnSl1XXWlRfUE/BAlW9/5ub+uhDZELBJBcM/jbrUWGQgZxmpU00traKqupYGqoz9ROjQBOWriCDOFFiECX7d+kgRFr6Ggzig/JaZGmIjnQGALwqvI89WFuEwm6hBxHo1bKSIn0XAlmQ8MALGvvhsjBtygPG5iHrmJhlNTUzMeuWrLBT479AuEfuvXR/BEdFQvVOmTRGjx4wRQ4cPJzKewgSMqkqIKAYBM/nGybrPquiICpayJt2BELA5qCqRCVIVulA5uarSFLB+vSRfvIbcZPT+rKqqorEt4WIhIHCV14tjKDUMM7TquwuFCwJl1epLJEkTri8R4XIa59W0j1LLUMmKiI1U8JdCwD4G6lengAdKwFDASgVLEjYTsIszqSdSkN5e3vya6qeKmsCIjMZvyM/Pv/CiETBdr/uXrwjm9DjEouzcvUfsO3BAm78Qz4CAQlheVoetIaUUyNYA/B9uOqWryFffcg9uOJn60z8BP0vlDoR0ZWqYMQF7eHsy0SJ4MDE5ia5JBI5iPonnqP7IqEgmIQDEBLMrCk+AqEDGyIOVIMINCWSEErkprDRhFanGzwO8N1RP5F8UJhK2+53oN+G34TeChPUEHL8xWqQkxYmMtCSucJWTm8UEyyRcWiQqKspETU2VKC8v5S2aMqADElKXEAh2+sxJbtKQlp7yP7OyMr6euuhHjh97PTs/799AGiBglBiE7xdNq+H7RRu6/QcP88mNfN/Obd2ipXUTB10h1xfkq3r5WvTFNanOlBRJfqlpWc/dx9e69KQ+utmoK5G+RywX6DeZj1E3GHWKG2nR0N62SbQS8aJBRFlFJQcjYZWcSwoXKjc3J98MqF5CJgiZPk9FTUPNgtRAYjKPcBlfjLiQ5Aoa1Wi8xDK/ALEiKISjbZFvCjN3bDxN/BtjTSkxpLI2GpeUVOZna9K1zOe1hVTIluQMAkXLNRAtPgOWDvwuqF8UTcH/CoK0rHGdpv1WfBf4i5Gygclu8tRpHIw1cvRr4rWx44iEp4pxYyfRijqMFilQkAkibqNU//oI8iR9bq5R5yFFugm6502BW1gE6atMQdXGxMhCI1jsqC2it0vKK/i3wryO34b/XSlbpW6tC27geDBXMxmHhzOpgiRBaGySNflGVdNvkBlIFoStzNWKuK1J2B4BG0VBG/l5+yNbfaCVGR4MFeUs4cmvYQuAgEDAgDJD+3j7aqUqQb44xvyFC4QbTVBRMdGfHjh8aNILY35+/OYricnJf6u+6x7MT727xO5de5l8QcggX8wXOOdB1CBOfYN57mtLCxBrAjabnb378eV62UQuG5GrTfS5DtYELD/PmyOq19LCMCEpkeaeLI7czsqlazQ1hSP610dGiPB1a3XtKUO4BClyxaGO/Zb5cR1kRAV7erkzwXgiR9bdVbgvcRHubrSl/8zNyjeMqGgXJyN/sKMBFg3I9+tkBY5edl5kY8J2cXMUrm6LGW7s60VqkQubopU5GsFWXt5LhI+vBy1cPel3egv/gKUiZMVyUszBYs3qMBG5fp2IjYniyObklEQmYuT7og1hSWmBKCsvIlImPslOE1HR6/k/glm7u7ubo+erq6thEfsVLd5//PXk/W5qr4reuIHz3KJiNzLxIoDh/KXLTL4ouIFABuT7ovh+a/sWUVffzFWumHyzCyyI0YaAUzO1NKTPa3JW4OMakK4RAXPhfvq84uJSsZmUXxd99y2bt3LTgAJuEJ/DCwcQcBGpIzyHyG34gaGkECkJXxEWJShcgAtTFVsHEUH9Ig0HCxdEEgcsX8HpPNgPSnHhItRTdWJ1gVU3TF+4YGIT4rjusD4v1VoJ603RRgSsev8awchUDfKD+0AVAMH3BfmiVjcsGCBcSwJWpudEfg9Us+qYtIB+15Rpr3NhjjHjxonhI0czAU8YP0UsnO9E/91GswpG3q9VGpdW+nGABIy8YahcmJZBkCqoCuZlmKDlb47mcwt+bCysoHxgeVBWBigGmJlhboaKxntBsiBHkAwIFqoP9xXpgSxVoQyQJF4D8aryjbNmzeItHoPgoIBBxvpqVWYFHPDCETCwBETgIoOxsMV5qr6HfuExf9FCOuf9RENTY8WLQsD7Dh7IQ5lO1BvGoqm3t1f09PSIffv2ieMnT5lKTcpuXFg8ouYyyFJf6Qrkq6AI2LrO87MJuH91OxACVsFg+I64XnH+VlRVieLSErqfL+KTEug3rKGF82qxhggmMjpKRG2IYVWM51ElbVmgP6eqyYpYbkyoSNtRrQIXLVwoFi1YSNfoArFw3gKxYC5B1/SeWwei4f28OWL+3NmWmDPXFtb72IFqI6hvJ4jP0Jer5Jxhq3xfbi24eBHDCXWeTY9V1StV85nrPtOc603j4OfjKwJx3S6XAZJYFIdwBbnlYkXwcvYLr1u/WqwOx6IlkNOvZs6czqlHv/jFL0RpaSmp5SLMEb9obGz8wVd+Et9/+OBHpVVVvwgJCxPzaWXf2NLGgQsg4MtXr3EUIapd7dqzlwkYeaINTW2iorKWg660EpM6n6EWDKUImJVvtsk3/PwEbPb3ZhrUjDbVcIbiRepMhoy8zs3NF7U19dyjFqviHUS+8O3CxFxSXMZki3KHKDYCUmEypYs0NSWd98G+UMpdO7pFd+9OSd6dnaT8O3iSx8WNz19HRBdAg40LSJqy3LQ6sjDtLXZ0phPMkU70RUzG8K9hlbouYj2bkNAOD0SsN0dbmqJjDAg4sl8ClkowSiNvHAPVf3BR4zX8VqjaxuZWVolmP7p57JTfF98Jx4Bilv9TCBeshwpWpucRo14To8eME5MmTmMS9vcPEtHRcWyCNiTghBSLvr96KALWEzTINzIyho4Zo6lUrdwjfTf44ktJ8aImNVQ9HsPsjfMCvwPkvIK+NwgRFySUcGFhIY1xneikMcWkjckbK+Curi7R0dEhamtr6RwpYLIHqYKQ4BfVt1wD8aJylAIIGfvoidteRLR1brC9IhoDIWAVZDUQAraGnoBlSpKH1rAB3wkEjLrCXKSfFiipGel/efHK5Ve+afK9cev2S1k5ub/ComDChAmivLycxw84ePAgzVOdHN+B8y2SzhuUm5QWKg9N5WJrTcB43t1UN9tY/doGVykFqyd2PawDu9T+SmnjMa4pXKc4f+Eew/ks8+uTuF81VHB6VibPF5ExUbyQhy8YOcAYm7lEnjNRz3vGdDFt+uu0QJ4qJtH1OWHiJDGRFsqTFCbS8xOmWGAi7TNp0iTeTqDrGf/nhPHjzJgwXj6nMM6E8eMt97OD8RPG0TxhBh9vnNxOZEyg7zGBPp8wie5PmkjfXX6nKQr0eMoUicnYTp3MbrCp9DtROGba1Gli+rTpjJkzZtLCGE1GZnLDEVyns2bNFjNn4fEcrmGNyl++S325F/DNm9fFiZPHiD/SOSYEbiuaY05/9SvIAwd+uLlzy74N8QnCmQZyIw32wSNHuTrSmb5zTL4w5SjyhfqV9X8bZJlJ9PTNzje1FczS1Kl14BNMzyBf7DdQ07M+yMq6A5F1j2Bu2JAh+8Lm5RaI+vpGsZ/U3kFaOGyhBQOCqUCqCKZKS8mgSRhpJuGsdnd09YjLl6+KO7fvcZu98+cvihPHT9Eq+oDYhd+8rYvVc3v7ZtHa2iqaGltEQ6P0HaNiFBYkXd09pp64XUzOCL6CTxgpHSBebB0XOXHj8wULF8m+mrR6QyF1XEjwk8LPqvrk2pLwwMnXTMKRWslJBH5BFaqOSFhlwxwNUoYFQO8rh49WtQ/Ed8Hkhd7AMLUjCAsqHyZ3TBpTX5/OyhfkO3T4SDFuHF0ck16nC2KmWBkaziZoGQWdZJGypboM6aEnXgCRzXgegTOoUMVdm+i7qMAqAGoWZU8bmprYhQDiVUVBEGC2dFkAB8Q1t7aLk6dOi3v3MMa3uTLSkSNHxO7du5lwQcIg3ZaWFgu0t7fT+G/TJnagiT4LPmSQJkgYxMsTAGHqVDkZgIjhNwWJqcIdyj8MItarY0XEel/w8xKwkb93oATMWCLN0cCSJe5sfsbn43th67bEjc4ZP25FB3Nnc1vrzZt3bv/omyTguobGKCwKZ8+by98T44ix2rVrl9i5cyebnrH4Ul2OYLVS5mZ7AAEr07OEt52cXVuzsz2yNYKZ6L35WsJiGNciysBikYx5Dt8fJAwFjG5daMqBZhwoJAMfMEzSpeVloqisRBSQYkOnOSCvoIBfy8whsZMlY2SSsaA2LaoTk2hxCovSxgR2E8XGxmtZCwDHUqAOAdxfWLzT/IGCNevXR9kCC32UZrWDdcB6mMrXidXA2rUSprx7uOXWrEVTGDxeT/NbpM59ZkYk4lpg/YpGJkcMB5RugDsJc0uiXOCnZ2QTF+WJfPr/SkoqaM6vIx5oEm0kmDpo7lYW0O3bu7hKGq55VEnbtXuXKCsvpWs6UcTTMdPT4SJL/k+aW776CnB7D+yflpaR8bsw+hPc6ITqIqV35PgJLsaPfF9Athfco/X2BcGgyQKinvUpR4Zt+kzqV0VFfx4CVlWsLOoEW3VLSjOpXpBs945eceLEafYD1dU2sN8XhIwoZpiTfbyX8vPvvvu+eP/9D5l89+87yESMhvIABg1magAN5rF/dXU9E3kFKUYcE/myMN0ierq4tIxN2HiMSmAgO6T14L2IupwzZ56YP28hm6KdnF1kL02azLj3Jk1uIGsEZlmXnbQm4IEQrzVAuDCx4+KDIsYFj4sbUc/43ur/1Pt8Lck3gk3sKDsJUlOBZuYa0dPE2PETxLARo8Rro8eL16fNEuPHTRae7r7sC1Y50fqqYaoTkkVHJCsCjqMJAhWqOMrZ1PAAFywCpqCAK/5/9t4DPMrrTNjeOE7sOA5umF6EEAJJIIEECJBQQQWJIlQQ6iBQL0hCCNFRpTeD6WBccMHEjomNcYnb5nccx5t1nMRxnLLezS6b3cvJ5s+mfZtvHc537uedM/POaCRkGwE2817Xc43KjDTznnKfp69ZIxvumrXrnK4PtAe0dIoxkHpC6tybb31fvfjSy+rY8RMC1JaWFj0urQJYHtGC0XYRArXWrl0rf5uArebmZnlE0LDksblZXsMi5nkACgj7+/tLNyEAzMmdrzFP4y8GEPa8YeBrBzIQvqoAdmjClljP5X8a7RwAY9Y0lZb0nqHuPXTwqkZEa+33CO6g0VrbY2zYUJkPmJ8ZZxOrQTEh5ipg7Qm+iEv77Q7A3QdXfRwAo4XzXA7HHIQ5IGJR4/2yn1gpgS1qoQYSbSaB6kuvvaJ+9stfqB/86B313e+9qc7rg+Sjpx/TytJ9Eptj1eHfKQoSbqW1GubNej43aoivWLVGNWjlo0H/D6oUsh8YadD7eEO9/lndSlVX16hqaxpkf7AL2TEoW0ZMrQfP53UnVcTueIjrbzv+vhbrANEowvukXjd7VJNjv0UI+sVqR395DizwiHuIVbZj83a1ddsuiVHad+9hfRg7pk6ceED61z/4wCl5PKm/Z49n/XNoO3TksNq1d4+YnZfpvam8DDdV+RtXZBK3d25el69PP/gt2XBP3n9KHT1+v3ro1Gn11Def1drvo1pL0AA+oDXB3fs1mHaodWs3qcYVRJPWWZWuHPBz+XsrnUUvzOZu70BEMBRSXVUrr6/uBrzGp+yez+uIorY3ZdfPJTUIOKL1PvroaZmMDAyNBhhI0Rozs0WrpaE8PYwf0pq99LXdtceCrtZoOzpcm7J5RFr039qwAdmg1q5Zr5r1hG5qXCPR0mjc3Aun6PdC8NaKhpXyvA00udcTH4jQfSYszNKIgXFExBT5esrkSPEPAxg0v0IPc7SJYvYGYW9djuxC5DIHAh6pbgagWPAscILaTEEU4wNGeweY/G/+HwD31H4R8sTZoMgLtrTgoWrQoCEaQIEiYwODxMpgr4plKmV5ApjKVSYQykQ5A14T1WzaKjKOvDfgigWCk7+1eBusur76/a1ZvU59Ux+q0HQpxM/GzFgawAJNHpH1Wlq05tGuf9/WosdbL2rGmN8BX+MPwhRN2hIR1JioTBoTvwPKmK4wU6P1GvgarRgI438DZJ7tAw2ELb+wJXFaU+OQKGIDcVezc7QNst6gOsOZcmTE2/M8IT1thivHlNrTuEui8JtOnSHzN1QfbpISZ3M4ffBqwffVv//2F/T6eJv5Nz40TIC1bccOtXP3bnXo6BG9Qa9xuk+Y74Da0n4jVYQ+ANvFE8DuUcje8nh79vF6i6q2C++B/ZYDAodg5jHQBcBkZfDIewcy39Dz+K1/fFu9/c6PpPzv6TNPSDAsFjeUITI3WNusZczWvBbLJFK/oklqvWPhcglFjNhbq+QQVV7pved2qRcpL63uIt6fZwmuPFcnskovUubsm24pV5VurPBegrjrwYD9nfu3Sq/7NWsNlFvkvnS0b1bb9aHkHg3kvXv2iTsSTbhTH1KwZDJnjt93n5Qp7WjTSlpDvSorW/a3qqqKuVcmhL95zXfYpEMnhqsNWssDvkePndQnqyfU2aef06eDEwLgffcc1Go8G1mnam5a1wW+bgAurbLgW1bVJeL54wDYW36vAQVlEs3fIV0IeNIs4tRDj4jWuXrtepmcaFtxCYlyKnzvJ++rN77zpv48R9X2bTv1QOxUbfqmszkbrQjzImbmjo4OpxkSTUdMz6IRt4s2Ta4wzedNfvAKoqjrrNKbMuEcaTOYxDms8BwOCGjSRPMCYUzTmPyA8KSJEY4KRFNVelqmKipc0iVH2N7RqLcABp6cqlnM8zUMSZdaqic+ecCmG4w96tnKa7bM4Pw/TNakpLGJEUFq4GuXieERUpiDgKzBg4Y6G7uPGOEnGhUg9QSwZzN7qz+wKxrZKpyR6wSwFdmdJ4sVs/9WPXbMD07wLEw2Ut7fKy+9pt5++x192n1IxpPxJaKRNCSAClgBMePIuG7TsoVx1t936sNaq+PAxWsANa/htYAW4JJDjH/IlLjksMDPgDLP4blU0Bo+fLhoxfZALTRhT5O0HcIGwBzErjSA3SAs8LVyT6lBTTemuLh48RPHxc4SN8qkSRH6EFL3X6+//vrdVwPAT5979k49J/8CfNFuDYD37rtH7T94QJVXVcraZ97we1ewVfcAdsG3ewD3JriqJwDzf9CkAQeZJqRxsr45SNLEhvXGnP7pz36hfv2fHwp8Sf/EIsnns7S+jSIoGBtaWkUjxPpW5wgqtayMy/WarnZatEwBnKWOlpyYtPEtSyDokuIu69JkZ1jiqOVeZJPCpSLe2q56K0ebV7Cki3irdU8xHc8Du71bnCluZLecmTK0WMAqWYvLa0WrXl5fLwdnDshmLYtopQhhT8Ykfe7cefXMM8+oe3bvVNu3dqimlfVnrkzx8ie+MaikrOIvbMpTImfoU9VBdfjoCXXsBObnp9XjZ76h9mvN98C9+EH369PEVq0xtGigNAv0AKik+Thzfe0QrnSYnqt6AHBNFwDbn2c3ZbtFOOu/WQW8taBtdnRsFq33xImTqq21QwBMPi8+BU6Ff///va6+rzdlAI0/F1i365Nmiz4ltetNt1PDlmooW7ds1o+bBbZG+0UbQkvaoDdkHtdhnmxmAJud+cJou+ZzoA2LL7qiylE5y8ptrdTf11Qvl8CvVaTF6MVB0QogDHzRhnlkcwPKmRkLnUU7gKE1US1TtAFwT+BlIfMIRIEtfws/GJHcaI/cF8AFcM3Jk8XKIuV/8v/QNl2BV+7ar11o1EBnJGQYgRkavGjAYwLGKn//ADV37nxnharuQezqu2sCrCx/b55+LJTPzPygeQR9itls6lc0ikZPcA09qF957e/V6cfOaKASQLVJzJJA0YB3g960WltbBL7W+G6Ucd3AuKIVk7bU1CSvIUAL4Bro4muuqqpy9jsGvHR9AsIU+eB98zN+x/PwTwNcfMIEgCBhYRMlKC9ab+SmDaG9/eC1A+AoJ4CjY2OsFohJyc560fiL0YKpIHbgwIETevO68UoDWM/pGMDqHzBO1gdzYvPWrRrA+1SbPlARgMfPmb8u7XeaFBhCegJwVw3Y5es1gVa9CbjyBC9CNgX7GelRrEOCxNDYcF3x/UuvvKZ++cG/iNvk3PnnxPXHnEeBQFtmLaPZkTZI+iT9jIl9YD1YaaA1DvBWOYMoXW1Nl4jftGBxofhQaUySpyW/oNAqG0sRG1w9ep8hulok3yX83BLcQRSocbjKCs3fs6TQQwoKACx7mEus7wttr7VSMQsLi5yV7BCrnakpZVssB4ZiKcTj6OW9rETqw7MuyyvLVUW1Xqe11fpekLZV67RScTB2uZSaJUCXfZqU1PPnn1cPP/Sg2rWt8783d2480bJp3TDmmD7k9G0Dko0tbdWW9jtJa1YFerCPicZ76mHL/AyI7z14VO3ff1i035ZNHfoDrBNfgaf2KzWejdnZAWHL71vVpehGdxqwHb72aGf3sohVlnlCv5YbeeTwMYHvVq0VAV60VCJpgd8b3/2eev2NN9VJrQ0x4XHEW8+xtNzt27apHVq26a83t7eptpaNapMG7saNG1RrW8tFrf3+Vj/ve1pDemDr5s2dne2tNe0trWktGzfNamtpmaE38claE45YvXrttIb6xnh9KEnTp7LFeiI3aw326JLFS18sLi75Z31C+5uzjGWxpRljNjcac7KGGBrj5AgrUAsQT5kSKf5WTM/4hgXAeS5/8KUAjKbMI4sS2GI+Jk8ZyHJyxjRlv7+mFCcL1oKvZXrG72vKknqDL0IEOI0aiIoGvIMHDxUIjxsXLI9EflP+z6rR7H7KNSC2WhgudmtkL12KtBToRd6iD0wEABKUYoJUeE/87Nuvv6FOnzkjpjz881aUe5P4cs0hCgADZH7G9/xca8cXt2ze/B+bOzpe3Nq5+YHN7R1b2lpa6/W4LtZacpZ+bpp+TZpevJlaw128XKt8+rFNw/jQsmXLXtFa8AW9wfyvyS3mPVO+Ml8fHCiTCbiBM9rv2LFjBVoIYwvwgDBma6MFY9btYoa+zAA2fl5vAHb+rWgj0QLguIRZKlmP8ay4RDkczopPVONDQlVk5DQsBX87dvT4rCsNYA2aTZH6IDBs+CjpRw2g2jV4d+y2unsReEfkO1YRIGpMv+GTpzjEHcD2aGRv5SB7k07UHYDN1xwU0XiZs6xLq/qeZSonZeoX//SBevGlVyTolWBOMhSY07iLgC9aL5Ysy1y9Skyv+EzRpulcpw/R/1tRVfWnkrKyD/UB5MLSktJ/0prvT7TG+I7WHt8uWrL0+/rxraLiJW9q+a6WNxCtAb+h96rvIHouI29oSL+u5dsOeb2gqPB1Pce1FFiPBUX6cfHr+UWFb+QXFbiJfs6bSFFRoUOK3tSA/a5d9J72ZsHiou8VLVn8vcXFi99aXLzkHxC9D7yF6MPs95YtW/oWUrxs6T8sLVn2lpZ/WFZW+v2S8tK3ysvL3qyoKH+zorLiTX3g1VL5ZmVN5fcqqyvfqqypeovHiuqKt/RafauiogL5vl67b2uN+B2tBP1AK02vr25e+3xHe+djpx5+aMuuXTsWbt3S3v+KTmI9mN9Aq8GH17x2gzp4+Lg6pOXxrz+lvnH2nDix0YB379qntcRtau2ajWpl42pVV9soADXar7PJQmmlU/O1pxx1D2CXBmyHr6f261mXuMLh8wW+RCyj1QLe3bv2SpF1TjecItmUMfPQ4YdJ3LKpTUzP+AQRCnFv7tDakAbupg3rRdrbWv54z749Tz/66KmMb33rW7d+2nu8bGnpTRrIC/RkfUKD5L8XO5u+LxYTCocYTCH4pwEWmjDAAsgEOAE4lwbsSktCO+3Z72v9Hl+YASmRz/iYCGpA411aUubWE5noZE7J/H1ei/bg6fftCt9UOSiwedGeMDhovBo6ZLiAFw1YNOExYyXqnCAqE0xlBzH3pJigL33KRqtylZDMlSAscrjxeeHz4b0z/gSxvPbt19V3v/eW2rJtuwSdSHCJ3pCAcEuLZcHA9GQE8GJ23r1796+15rbt5MmT4adOnbrpk46thvMN+oQdrjX3h/V7/wPpUSY/GQHMnMzr6+slNSkgYIyMLQcsSe3RcLT3DeYgRpUmNy34GgBwTHycAJjOQVTK4nBAGUcOFnxmvf72XmkAa2g9GTpxsgoYEyQaoQFwu2i/JaJREThomZ/t2q93ALvn415eAFt5xTM1QDdIAxvpla7nqikH+8sP/lm9//NfiH8X8FKVzjKp75LPZqKjCe60BSNdrF+x8l/1YfSQ3sfL16xbF79m3dqQ5jWrBzc1N99aUV11kz5s3/B3vsvRKWtjl3uhtV+3n7W0WBqvVtC+oA/hfav9futbL99ZVV37n0yqqdOmq5277lH79h+SCLFvPHlWIsaIJsZGvmUbE6FTD7rWfol8lv6+1bbIWXuHo0qv0L2U2F/TBb70pHUEXAEs/M87tu9UDz/0iGi1ONPxjdAg/d79B9VP3/uZgHnv3n0SXIWZAWc8kZE7d+6UTRgfrzEza033j/rn5/fs2VP91FNP9Vn7Kb0hD9YbVqbepA/oDfo/TTUmS1uqlWhpgDWBBHl8xJPC1aSIyQI4q9Z0oSMwKd/ROD5HpDsNGOG0zCYEKAHrev15OXl37W9smarYuIz2S9ENmpUDWtwUiB28sx1CL9xE/T/Q7jg4+I8KEFM0vuBxY4PFN0y/VNMkgkdSHcQs7TB95eUWyCFkYaal9WYvzJH87PrGlXKAamxaKY3UKTqA1nj27FkRrBnA1ZiN8c0T9LZezwcCqNB89Rh/tG3btvd26Ou+++6b8swzz9x0ucdWa8m36fFNyM3N3aLH+O3CwqKLHDSofCbNO7SWg9bIPcF/SmEL4AhI0X4pFACA0YKpnObUgj2ioT3B+3EB7AmLaW4gtvKJZ0a7w57/j4mcQ4L5/4nJWgsOCxU4tXdsfvfpc1fODP2PP3j7huzcnPeCx08Q6wuaIgcwzNDAirm8yJHbz7wzmi9rieI4LghPkd/ZTc/eSkH2Nsq5OxBbNarLtEJzUODJQZJH9ra3vk+A1Q/VmSeedARVbZHiOCgMwHctgYJWPMKf165d+3RTU9O65ubmVA2UkXo/+4oPrZ/RS4N1FxscpsOaujpL29Vy+tEz6vTpMxIdvH/fvVbVqI6tzj6/hKAb07IBsGktaPlqqz42fO0AtkPd6fMFwJUWgCmgwXt76IGH1WY9WYErDnUg8sabb4kJh4lOZDP+YPzDO7bvEhADYMALdPXjRQ3dlw8dOlT45JNP3nml739ZWdkteqNOzMvLO5Gdnf17/B1YE6jAxQYdNC5ENgvGh0eS9C0AF/QKwACUMUJ7BqT4nqyw/mYHcEucj1ZXJyvq2QReEfVMPWtjeu4OwKYR/dw5850RsmjyaMEjR44SHzABWpin56UtcJbJNMFVgJh8wvT0TKfg/+bzEbSG68Bq9NEg5fW26DF8++231f333++s7WxAa0U4WwKANZzf0+Bdf+TIkXFXcmy19v6FxUVLpi8uKt6Rl1fwgSvIbKkAzm+kv/iH0YKBJ0ADwsQEoGVymDFasGcnpCsJYHsKFGlSFDAhZYr3TUR35PRpUvShrKrq4v0PPRh1pe7vqUceDpmdmvLXwHHjpDwtKSjAavO27eJaYc7TGSkhKVk0T6lIZxMDX2/a7+UCsFVDOlpyj0vKKqSQz8pVq2UN0jkOTfeDf/mV+tbLr0pjG0zN+Hp5xEWExrt2/ca/rl23/pQGbppWFu70Ucv96nMtta+uV1779u31K1Z9mJI6X6KfKSSxe89+dfDQMXXmDAUKHlIHDx5W+zSA0TA3tli+X/J+q0X7rXWmBnnm5xoN+OPA13tjhUo3AKMhEviFmfnrX39SoNqhNV8ADAR++M6P1ZNacwfOhJ1jbsYsjW+YsHNeZ6Kd0YKPHj3aea2Mh9be7l60KOd5TNNiyl9WpkaNGq1CJoQKgDHtsnEALwMtAGUg7M0fDICBLaZnfE8UpDAVr+y9eU10oZXzW+DQfrOcvl8DX7RoI840pKQUufcI8EjV2jLmVbRgNGATkAWAh2sYEwyDWZv3R8MGc5AAulgv5s1Nk0fMzvjMGTfmBqY3QHT8+HH14x//WIosoPni00U72LRxk8B3lYYx2u/mTn3Qau98+tSpUzdf7bHVh8Z+elxP5ObkX0QT5hDJQQVNWCpPTbMAyeebNyfNaU24YgB25v5GOYOsvAEY4JqGE0Zz50AEgNOyMtXR48far8T93NC28QutmztrYvX7oSuXVUxmk2i+aJAEIOUXFut5tlDgBwhZO5RORewQBsD2zkfdNUjwBl7Ppg12AFu5xDPl0IvbiPoJAJc9jcI+zIF/u/Br9exzL0hjGwu+e5yfg8OE1uh/pz9big+z3q/4+PgbcnJyvqiVqc8ehPfuu3dmRVWtniCz5JS4c/ceATBBVwD4yJFjAjLypjo7rKpXjU1rVK2j1+/lBLB307N7XWe0XwBMANXJ+x4Q0/ImfYpct3aDmO0IwnrxhZfE/Iymu34dRRVaBL7SdEFvyJipOzs7L+7du/fRRx55ZNKrr756TQ2cBs4tGRlZHVr+hNkybX66QAvNkUMSgXLUnsZUi2nzUgAGpPhLMV+zEaHVcvq22iMaALuiIy3tN9dZ79lEPXvCtzsAA18AClSI5A4MHCdaMBAmOnrw0OEqWIOZwwCHg0XZ1vvHZ89nRYOmRytmePzCWC6atMYAfHk+pSLRfCkXiRWjeXWzU+u1IpytwCp9MHtl1849aQ/c/9BN19L46gNHSn5+4QXL371MDincoykaAqZDEeZn7sXs5FTxBV9pABsIA2DPzku8D8zQQJj3M0PDKSEpUZo0zIiJojXpd8488fUr4nOsXVH/xIyZ0Rqk4QIrUg4BF6ZbenyT4jI/zYp+piwspmc7gPneG4Dt3Yg+DYDRuvnfrBGgSiQzh2FAC3yfO/+C+s4bb0o/dczmwJcgK2oW6M/zOw3fjVp8Gu8lLny1n8k3vmFTSyOTlEAENB8mwJ6996oHHnxUUnX27z8gkKOE4yZH1asGUo9svX4vB4AvBV9n4JX+GWbFY0dPyHvD5AxQ52lIHD2CVvQTOVmiDfM88nPRfvH7rl+/UbRhfqc1qD3X+tgsLS7x15vw+xw6yL+l21AQtUxDJ0q+LRqiAW9PAMa0zL2khRkbBSkJmOvs1agMgK0grwKn5mzP+e0tgBFjhiaSm8pfQ4YMEwCPGj1GHyb8pGY0mjify/h5+TxozymzLVM22jC50puk1vYqRx/jxVIkfffu3QJZUgnWOyKbTVQzfv19+/ad0+C98Vod28bGJv+C/KKfo91zkBo+fKSkJ9HFB+HecQ+5l8D4agAY4e8b/68dwBQLwf+OGRoNj8M7QVoU8Ncg+fMjjz0e0Nf38OkXnvty3uLCX06OnCqxK2jAUgN8/QbxBS9eskzPmSI9h9MFoPh4PQFsD8K63AA23YwotMHBdj8WOb2PEnexVu9FWOJ+9S//JlXZyGdn7+UzAF8N6Hf0zwb40Po5v1asXP1wVnaeCp4wSdXWr5SyXcijj31dqkNZ9TL3ScQwAGtsWq3qpONRvSPBu8YZ+WykvNwFzY8DXrvv11M4LUqub22daOPk+dJcAaDyOzTiX/z8n9QjDz0iub1UQKJKlUPblYILbNjbt2//5YkTJxa+/vrrX/osjI/e5IZnZ2d/H5Mlm/LwYSOdKSzkYAJeTLhGC/bWiIHUI9IwACabA3mGQNiYnBHJC8wvsjTqbEsbpftTd6ZnI8YXjIZsoqBp0CBaswaHifTFzGoiokf7j1EDBw6WxhRouZi5Ab31f5IFzPxt8iIpA0puNTmHSfp/vfLyaxLxDpTXrVvvTCtCcCvs2LHjV1ozLj916tRXr/WxPXbs2M1VVVWdpaWlF0lZolIWVbKIkiZHWLpl6fuCZccCsJWOxDwg8hjp2nRhpqtpe9QMl3iBK6UkTTlJJHKaqwmDUwu2lV80fW9j9ftAK5fDkh5v3gNmctpsAmDcGyeOn9zR1/fv5IP391+QkfUXQIpFCM0X36opUMFhjflPzATzHsh6mqABMmA2tZ/t/vDeFNi4lAYcRWBdaooUgcFiQxQ8CgExDRcu/Fq9+urfq1277lG7tdLT1r5FbdioFYSOLW9rAA/z0elzfj16+szNGqC/Sk6Zp0JCJ0n9zM7NO9Seew5I9Ss0TNJ6CGLavHmrmHkJvkL7tRou1FoVri4LgKt6bClo8ozZeA8dPKIf2+T9kD8LnN57730pLblz2y6pSMUElzzfNgu+Wiv66+HDhw+dOXOm/2dtnIqKim7RcGwsLl72O6BGdDRQCw4eLxuzlGc0Zmhbi0KqRRGsxYZo4EseMUUr0HoNfPmZaL4OPyx+V7RPimaYtCNezyaHeNOADYARNG0gDDwACRt5UFCIGjZ0hJSnxNwKgEcM91Mx0XHyGlPcHjMhmx7viU0UDREzbW5OvowxbgcOXpZ1w1VKcuvWrX/RWu/+gwcPfua0hoaGhryKioo/EVlMdxkgJnngGhBYFgAb0dAC4dhZVx3AHAQALgcDrBa8H9of8jWHQkzrhw8f/cPDpx4d0pf3beOmTRNj4xMuEhtBYRkOllYRiw1qRdMq8blS8c0e/WzgawDsWXzjcgHYvJ60LXr20hSCWAUCBbHK4Sb73pv/IPE1e7RCQWZJW8fW/+3csmP/5q07b/PR6Tq4vnH26bDcwiUfTZoyQ02aOkNtJphp83bJAX7gocfERLJrp1UbGZDRdIB+v1WO4Cu03+4A3Nvo594CmFxhcnrRyDd3bnOWEMO8Ri1ngrEwPa9pWqPWNK9Vm/Vhom1Tu9qwViJgOX22f9bHKy+vMJd7S2qSFOvAdBYxRUy4aK4CUFu/YL4m6hKfL3m/bAqUtuO+uzRfV8clY8Ym8hgfLtqNAS3gjZuVIGKHsLd8YANgTKjRUTGyoaOxo/1SnjJgdKCYXO/uP1A+h9FOEDZG/NRoMVJKrma5QOaZp8+rhx9+VMC7gSYYeoybm5oFwPiBNXzXfZbHds+ePUFaE/4TGvCoUaPEdA+AuX8Z6VniVwfCkncbHefs+esNwAa6BrCIAaoBLGLA2xOApxMR7QFg6X+tDwNoweR08zWHAd4jhTnw3wOWo0eO92ngUG1tbTLm7xC9Hoh0NsX7qSJFcQur1eZcOUQwt+zmZ4TvDYDt5udLtQ/srrSkZ4tB3ltMXJykzBG3YMF3raqvW6F+/vNfqlOnHpFYlU5HBsfWLdsf8lHpOrq2bt/ZlrkoT2u/k1VSynzVrsHW3rFNHb/vQS0PSLFqUo8w6RLIRJEId99vtVcAS1GOj+377RnABF7xPg4cOCwHAbQgckeZvO/++D09wQ9abQZXNKl1a9arTes3qfWYoLUWvHv37mfOnz9/8+dhzLR2UaQh+ftRfqMFvgQ5peoND/NxnjQqyLO17sqXEpNEYKIFAEzqxOKnt5ueTXEP4EvuLZsqmykBQLwGeBv4egLYboZ2NWawAIzmhqYESDgskIY0ZPAwgS/pSf37D7CqZGlNHr82mgyPaO1soORLEohEQ4qXXnpFj+sG0XpXa/CuW71WrW5eLYernTt3nn3ggQdu+qyPbX19feHixYv/RvMGDiZYOEhDYzyAMONhCl9cKQBPM+lJDk0YAM+0acG4KeakzBPTuPH/oxHv3LlLH4gPb+zL+1VSUpIH7IJCJkh8gAEwRS6IeSCOgfnI+786AI7RayFFdW6hCcB2KYWIGwxlhs5r1FZg36Ke/PYdO9/REB7qo9J1cj3z7PkbV65qfnuOXkCBQWEqfWGuamnfrDZv3Sldj6iChfmZNB6JftaaJJWFnPC11Xn21H7xyfYEYG9+3+4AbHzClBQ8cO8h0cZXN68VTQiN7ze/+S/JVSZFSsoONq7SGtJGMfNs3LBJ7duz71dnz5694/M0dkuXljSHaVCRHwzcombMFDN0vjRpyHMKGxAbkeWLipF8XhL/0Xox8Yrf19H2EB8xpmej/QJgzN2e8O0NgCUvONXajIEGBwWK91OIg9KUmKEBDI8IEd4BgWPVGBpn658z5rx/2h9irn766XPiC2ZMJd9Xb7LUaSblSMP3h8ePH+/3eRlbrdE3JSQkXCQ/eGJYuECYoDQOR6QmGW2zrwHsFFtQklML1v8X4AJhDkjMGd4X8wW3A3MSf/z+/fu/2Zf3Kj8/vxYzMtX7mNMuAG+UwEOCCJmbxsJyJQFM3i/3i/7eO3buEM3X1A+/7777Jb6GoFHRfjs6ftPa3narj0rX0fXgqYcHaU3oLwlJqWrEyNFSsJvapOTPnXrkMWnhhwZM6g6BTmid0lygutajNnNFl6jn7uDrBlwp0lHltW+wvRUWgVeYnwnNJ4rQ9N0laIeJ/M4PfqQOaq2YoCvpMkTxBb1RN2tNacvW7W89eebJgZ+3sWtsbPxaSkrKT/38R+kNZLJe8NP0/Zin8grz3Tol8Qhk2ajxxdJTl3sqhda11uv0/TrqPWOqNmlHaLFsXga6RHIi7hBOcoOwZ0AWEEbMBhcSGqaGDh2qhgwZIi36hg0bpgYMGCCtC4mMHjnKX7QGk5dMCgcBK+fOPSsFNoh4psLVKhnnNWrr5s3P3nPPPf0+b+OrteCTpn42faNxs+RKUZSFcs+xZjjNwl6joLsvO+kGYE8fpj4kRTqEdoMi00zjhhnOQiExMbFyCADABGJxcJutx53oaAp0UFiE2td79uz5xQP3P9RnlqesrKxW0vI4uGHNsWoq10vMA/OeuYy53Co9OcUtAAsh+tn4f3sLYM+GCua1dgBHTpvhSOGKlUYcROU30gqwslKaizz55FPq3oOHZd9qbaEBzJYmH5Gus6tzy7bERXqTnj6DHq7jJbqZqixA7v4HT0myuOmViGkXuBGB3LU8ZIWXlKHqj21u7g7AaNXUeub9tLa3yyJjsWGe/MHbP1THj90n75E2f7xPzM8btNyzd9/3T516ZMjndfxKSkomx8TH/TEkdLxVo1dvftm5Oc4iGvT7ZTMChGyWmKqxTFBdS6KdC13wNTm/ptsRJf08Tc9sZL0BsB3CQNzkHhNchbZBo/rBgwcLfIn6BcB3DxykBg0dpvz8A6RmL++Jv7+0pFS98cabGryrBcC0E2tsbFAb1gHfjrMH793/uQxWWb9+fb+ZM2N/QdoWAMZ/jmbJeBExzrigifYlgF0yzVmrmr9tpSNZABazs9bOcVvMmzdfa8HxAmCej/Vjy5btHx09ejypr+5Tenr6PkpQjg4MlAObAXCjBGAVyNwDoBFTIrtov54BWH0FYLpiEQRapucyDd6zs7OlSJCVckSP8o4PNra03ewj0nV2rVzVXInGMyFMnwQjIqW85AYN4MNHj0vHoF179or5GX8FJl9a51VX1/YA4Aqv3Y4+LYCBBto3mjnmUxYZsHjxpZfViy++JIFXq1atFhEfsH5uS2v7h0+99tLnvjZqeWVlw6TJEXoznimaMOYuzMmYbklB4l6Y8oJowNXVy6X5gwRsOfpu8ly0ZVe3o7lOqLLRA10AaheXOTqx28hoV0qSFchlyvzRCWjQoEFq4MCB8rUAeID+ftAQ2RjRxBlfzIqPnj4jfn/AW1tbKykcDQ11qrO97e3P+9hmZWXXjh49xtKCNYABpjk0cV8NgJ1tA72IHcBdTMuXADCNQEQYt8hIJ4StXGALwPh6qdRloualgtfcefI8nk/u/e492+/tq3s0f/78I1SGo7paEc1MpFl7nZiirfSjFPHFouna4esJ4O4qWF2ql293AMZsj2uAe0TrSgIFacZBNyx9aJBgQkpN0ru3tb2j3Uej6/Cqqlm+ixD9oJAwFT8rWRLDOZGdOHm/OnbipNWyb9sOMZHgWzW9be31mbszP19WAOvnEwBGlRurybJlAn/v/Z+rRx5+TFKNmlauctb9XbNhg7r30OHa62EM9x2498ak2cnfCwufpKZFzVCzkhKdQAWwJPyz+bCJYi4sL6t0diACvhJ4leOu/ZqUIwNfArisIK6PB2C7L5ga0mjAbGwUm0ADBsLGDD1w8BCpjkW3JQ4CmKF5b09982mxvKxc2aSWL18uEG5ubrq4pbM94fM+tg31jQM04D4wDTmAMC4FmgvQ95i+y1Kb2K2/76cHMHNFxAPABsJigtbgJxIbIRALAC9cuFBKVNJWkUf6Ha/V63H7jq3vfv3JU31yGNYAfoDYAf8xgXIwYW9hf+CgjgWIOcicuyoAjooRCwGmeA6QADgrK0sATCzLVq3ctLZ3XtT7WoSPRtfhVV27/HxScqoKHBuicnILNYA3CeQeIjT+4GG1XQOYcmnrN9B4gbrPywWI3uHrrv16AringCsLvO7i7gOukSAw0mdoGEDrPQ4IT587r/bs3iMN7TFRrl5Nm7m1+uCw63svvPLqddN6Kyc3N23ipElqhgZw9MyZkpKUmZWtlhQvE62E6OOg4PEqTR+2+JnUj3a0MzTapqn3nOxIO7JrvZ8EwK6gLFdhDtrAsTmFR0xWg4cQiDVY+Y8eLW357rp7oERC43vGBD1Vw5rUsvaOTulsBHiJICWNY926NYevGytV46qwSRPD/xQSMl4hNLAggp0occaBg4pVP9olon06ZbpLDHinusQTJlNs4J0yOVJk6lQXfI0WHB1tGjXEqvi4BOlctUivy8TkZD3es1XqnDmiuVfX1NJr+6NDhw4G98X9mTt37mN+jgYfzGWKyxhFgIMc98iktlklXMMvCWBvYodtT0IsBsJcpzxnnF5H3IMyvT/SYnOOPmDOnTdPdXZuVpu30OGo9bSPRNfppWH2HmassUETpHfv2nUbVFt7p3pQA5h+q2jA9Kik/i6RhZQuLP0EAL5UxLNXH7LT/FwlGhA+Xn5Pn1oS7s8+fU7dd/8DUuGKDZrgHIQOR8eOHcu7nsbx4MGDN8fGxv6BfqxskBRDYEOkOAkRsQAYLQHtyfiHTRtAU26ScpBon0ATmNph+0kBbPcFo1lbpQCnScnAIcOGq0FDhknQFeAdoGFMfWteMzM2TpVqyDz11FOiOdTU1IgWgWDKa21tDbyexnfmzJmvMLZYDohkJ62MIDXuLXmmPRXYsIsBsN2/2xOAmTeWUJVrqhPAlqZtdUsCwFhWOOgRRzA3jcItyXq856qg8SGi9bEmd+/endZHAD5jAMw8tnpaW/sJh0r2N1P9ygDYQLg3APam7fYkU6ZFikTO0AeV6Bl6XcySvY54laXFJc4DLhHiWi5u2rQpzkei6/A6feaJmwoXL/ktJ7Xg8ROlscKq1etU59ZtDv/vPWrr9h1SkxQ/xXJJP7ryAK6pXi7mZ5LU8fHQPAC/9TfOPq2O33dSUlJWrlzp7ISjYfT955577roL509LS3tSb9IX2Sgp1gCAaXdHH2EqZuFPJUgF8/SiXEuM9ovGCSC9ab+fGsBJlik6VWu2UdSF1hs6Pml6AmNyph40eb888jtaHlJU4fCRo1JcA823rKxMfL8rVqy4uHHjxobrbWxTUlJWBQUFqYkTrfrfrBM0PQ6iYoKe5gCvfpzmMH9O1QDwFG8A7gKRKZE28LoATL9iA2HLvB3lhDB+TiKhcySQjyjtBIlFoD9wZlam5Glv2bKlT8Ztzpw5pw2AaezBHMdEj6WMCGgsBMyrKw1gUrpIAwPAjBXvi+pgs/UaY/6TktTW1vahBrAv9eh6vB49feYurQX9X8scM0WtaGxWjSubpYOI5f/drTq01kkvSvqvElloAGwaLrg3XegK4J5qPNtB7vpb5V18wERdm7qpNIcnsIgJ/ejpx+WAgEkS+KL96kX+v2fPnh1/PY5nTk5OMWZCqiixMWKGJm2FXFuJotWbDpuSZ46w0X4tAKe6ab8GvL0FsAvESV1M0fiBeR2bHi3hRo8ZKxrwkGEjpM0i33MY5HnjtLb31NmzAl1yJo0GrA9Y370ex7akpGRaaGioCgkJkVaUuA5YQ4wfGp5nZLO3/F7k0wLYqk891RYRPdOpBVMuc5GkveVIHEJa+gL996aqpORkq/BEe/vBPjqcPEr6GgAmct9UdiMH2DqgxDjLT3oDMOUpPfN3ewtgU7nN1JF2A/A0C8Bxs+IFvlieiLVgjfEaUun0PfmBj0TX4dXa2v4FreGOBWYheoOeGD5V1a9YpRoaV0mk8ZFjJwTEHZu3SPusFStXidnL5P5eSQA31DdKFCxBYExiNn1SDI4eP6EPBy2SmoIA4X379n3reh1TvaBHx8fHfzRhwgQJmsEkSOUktF9qMLMRoRmg9VqSIzmlBF6ZvF9AadKNPhWAE7qmJhkAkwoCgEkdIfAKANPdie+takvRWgNPUA8/8qj4fEtLS0ULJgBLaw3F1+PYtrS03BIeHv57zNBjxgbJONGkgvXAPebAhT/XzbTsAIFdLheAkcjIaS4NmFreibPFB5xfWKiSUmar+RrA+KBj4mLFSqU/w/m+uDepqan3j/DzlxaX5EabAjN09sKawrxnztnheyUAjABg6kBzYEJ5YK1hZcKKQWT05s2bz/todB1ebW1tX9AQmzVfaz5jxgXpRTdN4Fu/oknt2L1H3XvwkARfUfiChHYK92NKNtD8ZACucgDcDt9yjxaG5U5TdEWFJQRWAeDamlp94s+WRUO7LlKkADEaMD7gTZs2AuD063lcCwsLz2GmDA0NU/P06X+WhiEncX//0RK8g9/QtCfEjC+N7zV858zV2i+9fm3mZ4Br6v72DOAER65w9xowgh+Yv405EE2XTZG836HDh6tAPQct03SUVMQidaqtvUMV602UjYo8Sg3hD7Zv3/7l63Vso6Kinqc+NAUnWANYo1gzUmgiJtYyO2NKjTQy1RLRxiwxgVfuAI50yFRLpkztFsAGwtbjVMkPRhOmX3CiHvPsRYtUflGhdP7BBB0dE6P/5hTjHvrZ8ePHL3u/1nnz5h3ABM19AYZE9gM7IDw71Qr884RvbwHcXcSzuWcRU6Y4ZKrr/ul7jxDxz3wmNz9TH3TJPEhxVIYbPyFU0pG2bNnysI9G1+lV19CYg9mR4JxIPVGIMAa0OzWA9+7bLwAmJYkm7qSyWAB27/nbewB78/e6/52uAC6XzRe/rj4pih+QICHMSQSG8f54z8AXaW1t/dOhQ4duuZ7HVGsaaWgnY4ODJBp1enSUmB5H+PlJ0BWRswa+TgA7+u9iQiSdxADWwLd3AHYV5hDppjoWkGb8gAH9W4eNGK6GjhimRgWMlg2LzQ2/8P4DB9SKxpWqqKhI5kBJSQlm6D3X89gmJCTsGE3EuNb0xusDlhXpWyXjyCZPkJVd+3JpqpEu8VJkw4CDHHLEgu1UZ5MPhLKSVLZCIiIiRIAwf1MAPHOmpB0t0gDOKyyQAKw5afNUQnKSmjhpophb16xZ8196fV72YhNpaWnbALB1XyY63Cv5zlxpQPpxAdxzylGkU/M198wu7hHRMyRIjrSj/Px86ZucrNclna5I1dL72ikfia7Tq7p2eSlmQXwnmG6ALIFWe/bulwCs9k7L/NygN8IqMT9Xd9F++w7AFQJc/H74j4h0XrJkiTPtolVrR+s3bpLIbKJkWeD6Oc9d72N64MCBO2JjY/8YEBgg8LU21ykawCPFD0Wt5wWZWS7f7/x0qS3MqZxiClJjuEcAx/cKwLMuAWDeF+ZJP39/DeDh+v2NkM2KTZGNlOIb5cyV0lLxAVdLR6SahOt5bOfOnVs9btw4uT/4zPFxkpVAtadEDTpM91McBxtpTn+ZAGzBN0LgS3yBgbAdwFTHogAHGnDh4iLRfimLymNoWKiMX3Nz819379496HLfFw23Nexhpo44cxvXGmZfrC4c7K4ugKP1AXeOABj46oOUM6CtpaXlCR+JrlsA1zWxIXJ6ZEMlcb2uQQP4nv0S3ISGSU9Nk35kAbhcwvzt4g5Q712MvEdO9wxgNl/8foTrE0XJBMacxEZOrnIjhUH0e8NPSACWfs5q36hKUMq7o8cEqIkResOcHC6pIGiY1MU14BXtN9PVbpCermi/cXFdzc+m9ZxnGcqepWtkNOOGpgaAw/VGFR1H+dNxcjhAE2ajJPqZ554+84TkTLJxMw8WL158QR/Ebrqex1WDJgn/fsDYQBnT/KIifWiuE7dCypxUafqOu8FpCnWYjA2IRaZM6yIGHOGTIxwy2an5uiBswVeisLXwvTcAU4gDE3RaZrpowQsy0rVWGipjiKtoy5YtIZf7vmRkZJQT4Q+E/cTVki6xDQQ8MecoQTkhbJJT7BD2BHBv/L24SmQOi0R0Ebtf2BT1mD17tlgH0HopYkIQGxXgtOLwum/Huk6v5fUNWwh2IQ8zISlZVWsAL3cAmEAsNODmNWsFcpXVNc7UhysFYDQftNu2tjbRgpnATH4iG9F+MT/z3gjQAdIdHR0JvlEVn9g3/AMC9MY3QTYEtMxxwUEOAAPebEfkc6YTwATQSKN3L/C1m54/DYDRirFeSAF8veED49CJYcpvtL8aMnyYbJTkAzNXDh89pudaqRPAWvutu97Htb6+PlAD728AeFxIsFqo1wMuI+7X/AVE+0ZpDdiuyX56AFva72QNXxeAMZ/ytR3AQMUAGA04c2GWlB9Nz8yQeVhQUCAA3rhxY9zlvi95eXkZBPChSBCMxTwj/xctmIhj9gzAa7W6dIewHcDd+3s/GYCd6U2RM8Q8z71BE2YcuGekleXk5FzYunWrrwb0dQnguobDbIgjR42WiVpZVStm6N179zkDsNAyST/ChAwgAS6pLHYhwdzdHO2tspUr4MoeeAXQjXhCuKKiQgCM9rtm9RqVnp4hvWLJWeV9WUXX6+Q569ev/1AD2JdP93dSmm8rpjhMlRMjJkuTg4laY8EnhmYAfBHaEs6ZO9/qeETwFZCN9W56dnZBik/oJYBdgVnGHM3PjD+OzStu1izZ/AICA9XQESOkOta4cUHqwMFD+kDVpkrLysT/u2zZsgtr1qz58vU+riubVn41OjrqP9B+0SrT0tMlCNGqi75QylJOiXQFBrmCpqY65eMAGPDSvGNiqJawiU7t1w5gCeyaMV1Fz6TiU5zK0u+jeGmxmKKTZyerzKwsNUG/18zMTInT0OOYf7nvi/67YRqufwO+w0b4yfwirY45TvU1gAl88ZubftPuJmj3UpLdBVxZ4LXgSwChyORwh0Q4v3Y+zxYdPTMmRvzAGfp9cd9IJyOtLCJi8kWtQBT6dq3r8KpZXneSKD1OjmzCmJjxAe/aa/l/29o329KPqgWOnvBF7Fqwmwn5Etqupzbt6Vd2AbhDUpDwVbKACBzjoFCptaPKmmo5Wa9du/Yx34ha14IFCyrwEaIFs9HccdfdEo1JdKiBr5ifJfVojrPuc3e+3+78vb0VowlbJQEjnZseQWIEqHBYGDV6jHNzP3bsmPj00XwdPuCzvlH9u7/btWvHjbNnJ303RGuUoZMmqtlzUlVTc7O4jkgrY6xMtykRmxnZSG8BbOBL/WmrBnWYjI0RA2Cr4tN0FRUTLek2CzRk9IFJ2u3h76TuMaDRc1LGVMPyslsy9u7de7f+vP8NgCnuMnpMoPiemd+kIU3S98CCb5gbhK1WhFPcegH35O81Wi9/jzksEhHeRVzasetvRzv8wNwHqojRAYz8/IDRgWru3Ln/eD1H91+3V3VN7aMsWCYtGjCm4uUNjc4ALPysmLgwP/O7KwVg85rqqmo5Nbe3tUspSkylgIXDghXwhXm7XBZ2S0tLnm9ErasgvyAd8GJ6ZsP52m23C/wISjHwNU0XGHfgay++0RcA5pEcX7NxsbElJs8WrRr/HaZn/JsE9+zbt0/Sj2zS5htV61qYnfkA8J0QFibVplatWSNuGCLcsTYQI+E0k4ZP/kQAnhQe4dR8af7QGwATaDQzLlbNmz9PUsZMwBGaL8/XkJFYjZUrV7Zc7nty8uTJm2Li4n8MgIEveeXJKSkOAKeJpso6YO+wQ9hYYjzbEV4awJN7BLBTO46Y7Og1bNXQTkxMVPPnz5dIaABMg41xY4NVcHDwR/rnKb7Zff0B+JtMLDRgtCBgymLeuXuvpPlsaGmVoCzyDQEwvyfyEvEEsKcGeynYepqyzc+sQupWNDX+P0pMYoKmCxOBQkEh48WkyYZTXFKi/3YpC/vPW7duvcs3otbV0NAQyeYxanSAwO3WfrdLNCjpGSYAS8zPzq5HSbJ5x/Tg//00AEaoX4zmYPxvfA2A+f/Al/dJkQn8Y5SfpIE5eZJs5PoxyTeqDqtVbdWqSRHhF0MnThTgNWsAr1jZJO4FDjoA2DSdD7eJN23YiAGvACRcQ1drh2hnnsIBCfEEMNHsAJigOgBMyhj1nwEOJlcOVXxNrEZTU9OBvrgvWdk5e4hlIRBr0JChctjD/ExxGcsEHSZme08AA0lvxTS8+Xud0A239RQOn9RF7M8zEAbApGoRjGX8wCNHjlKj/EYLjMPCQt8vKy+5bdOmTV/wzfLr5KqorHpukp4kRgMGgPU2ANMByZX/WyngteqsXhkAU37QEd0sFbEIFDJRsmhwhUsoN7cUU/W/+kbTdbW2tgZPnTbjo1EBYyQ146tfu01gawDsMj/Pc2q/pviGHb6XE8D4fi0NxGgeU6VsILV7g8eHiubC5s5GhUsBzYmglcyMTEyaI3yjag5XdcXhUyZfRAsGegCYYESqPzGWgMc0nZ+EidUDwpcCMGCfAKA+NoCjJAqbDkgAGMsF0MXvyfMI0HIcqB/sI3faAj//0RfRgilvyjy7WgD2bHcY7mhkQeBVbGysWAYIykL7Haa1dX9/f+Xn56cSEuPX8FlaWlp8EL4eLg26l9BIDICNBkwHJPJsSUEiwAP/L4FWUkzcIe5m6E8P4GX6b9C5Z5n+uQBYa9ym801bW7te1KUqQYOChYPWxMIi2Z5yc6Wlpd/zjabr2rlz57DpUdH/4z9mjKRl3HLr1yRwjftlCnBYbQdTe9R+Pw6AnUFaXn4eFROjNybSocbLJkjHo3ANAywatEcMDZ0k5rgw/fMoDRUOWxkawBn6PWdlZf1rZWWlL0rUca1a1ZQ8JXLqR+NDx6up06dLlTrWrAGwqTAmmz8HHU9NeLIl4XbBbBpu4KshpSFL1yVLJljCz0ItCdUAnqhBM3mKFYQ13QFgJCUlRQCMHxjQoAEDn5jYGFVZXaVWNDZ+vS/uy5ZtO4YEhYz/PUFYCJqwaYFJ3IErCOvjAtgVcIV1IMwhoZN6EI80J17LIYTDpUnXIheY8RiqDwsDBgzQIB6KBeh3+p4V7d2790YfhK+DS4PxNTRKoqAxUaLZspi379ylNmno0YKwqma5m/mZnEPEmxb8cQDcJZJ6qSUlGsRlZRWOHsDV0jGEFCMWNKdGA2AWFzmtmN7073xBOrbrvvvu6x8TH/d7oouH+41Ut97WT2UuWihme1MFCwCjgRr/rDftt7cAtndO8vwdPyM3NVhv5qTOBE8YLwFEbD7JiSlqgQYwXwNgNiv+J+lSlp86HQ3qad+Iuq5du3ZFRE6f9n+JhKbcIQAmcJIuYRQ7wdLgBHBYuGjBbpqw3dxsgoYASqil4QJdInSNOEE8YbwTwPifwxwAtucBI54AxoIhUdIC4GrV0Nh4rq/ujf7cPxk8dJjsZ0A4amasHDIBqpWG5A3AUy4JYKfW69BwQ8MnyhwW8VLgw2uxD0fKlmliAYR5RPu9++67HRAehjn6Ylpa2jI+D+WC+9BKdoNvNV3la1lJ6Xcw/2G2AcCLly5zAHi3BGCtXrNOCnAAT+P7vRwA9hbI5RXAesFSxB0AY9ICwEQv8l6BB2ZoInuLioru942m63rkkUduj09I+O2YsYFS4OLO/v3VorxcJ4DJBTYANtpvdGzcZQWwpQ0nyuvZ8MeNDxbxBDBlMKdoDcXfL0DAQR9gInp5f9SyzsvLa/GNqOs6fPhw6PToqL9ymKGgP2ViWbOsIdYF0e6m9V6vAKzhS/S5N/h+UgCb6HW+BsCWdhytKtCAm1b2WbOUyBlRT9JTmpgWQExsAVYBAk27B7BNA55y+QFstGAOOV07SUXJwWfkyJFq0KBBIpiig4KCfp+UlNS6cuXK/r4Z/3kGcGnZm0EhE+S0yOm5aHGxnKYpwrFho9WCkAhoE/1swbdY2n1ZXy9zC8ryNDF3p/Ga19iFRtUIZmhvACaog1MjAKZ8JgsLM3RW9iIKdNzjG03X9dRTT311VtKsC4FB49TgYUPVgEEDVG5BvkRBC4CzFjkDsIClN9PzJ/UB22tFm7SjkFBL+0VrA8Bs4AbAdGuih63/qACHBhwrOZyMbeqcORe1JuULwLJdJ0+e9JsRHfNnmlcAkYbGJlmzBsBuJuiwcDcITxJtLNyZryrR1BNDBQLe4HspAEd49AcmyAjoUkJW6ranpkoaEjmw+InLqyrRgPus8pPeFxoGDBoiACYSmn2N+4FVwJigXZHQXQFsF7vf1/hzXdC1otAtmdSjOCHsqB5GQBogNjDmAMPvCMQaPHiwGjJkiGjC1PwOCwv7J723+YoLfW5N0KVlbxFVTCN0gIbpb3l9gwB4/cYWB4CrrzqAqYJFJZ0YvZCZzATuoF1hhsZUmZmZucU3mq7r77/98i1JKUm/Ghc8Tg0aMliqTBXqA4zdBM09NLm/3cH3kwDYrg2jSdBmkN6+iCeACarLzFgoLe2IBmVsKQxjgmeSZ6d8pOfAWN+Iuq5z586NiJoZ+yeC67BeNTY1SaEcYjQ4mNqDsAyA7eLU4iZNFH98yITx3cL30wCYHH6ifQEwB2eCtcorKwDwW311b8oqKmOGDh+h6A3MI/saCsb0qJkSjMjh3akBO4pxmCCpvgCw3e9M4BqgNbW0jRgIcwgCwgMHDhQII2jGwcHBf9UQPrJr165+DtOxzzf8ebg2btz4haXLSt6muTenRYJx8goXC4C3bt8pTRioNkUAFgAFtqbRNWKHsDMoq6TUq3nZU+zBXM7XF5eIAGDTC9gbgJnYBsDxCUnSYm/BggXrfCPqup5/4embU+YmfWAATCckDk5GA6YaVm8AbC9B+XEinoHw9Kho2fAwA44LChIAB2stmI081A5gfYCK1tD18/PXvwtT02dEyftKTk5Vs2en/KG+vv5u34i6rieffHKIBvAf8e8DFxeAy6WoihuAQ00VKxuAJ04SEfhKD+bu4dsdgE0QVncAxvxsAEw0OxWyaA4BgOsa6t/pq3uza8/eAQFjAv88ZOgwNULDi3lPECIacMBYq1OS5DU7HkOxDjgAjNneM/LZ5Pu6zMmTHGIV8pCKWqGTHGL93QkCXbtYAAawBsJ2MaZpIMz9xic8dOhQ1b9/f6dfeMSIEbz2J0lJSaurqqpGs3d7fvYNGzY4f0YAV1/6j33XZbqKly57Z2xQsLR/Y9PDn0rer9GALQBXeQHwEgeAi7v1CXsTTz+yXeyatHRCckRBE4RlBzCT2gAYQVvSAG70jabreuHFZ76cOi/5l9R/HjJsiNRaLl621AlgrAbeAEzQCuIJ4N7Xf7aE6lZsXMCXKld08KHuLXm+bOZsROGTJkv7w6zMbD2ucZITGayfT09balInzEpSKbNT/3PFihVf8Y2omwn6bj1GfyBtC+uVO4DnugE4TIMBsQOYohomrShEA9ySXgB4/HivaUjdAZgSogLgDAAcL80hAHB1bc27fXl/9Ht6F+0RXyr7GlpweIRVC5pc8zAHLM29CXcC2AVhT+3Xm1/XaLnm75iCJXJ/Q72Ivn8Gwp4CiE3ZUO4v6wXtF5P0XXfdJSDmMwFm/fvfLykudpaubOto/8LG1ha3gCpfgNVn4CLhWwP4h0xKJiraJBt0Vw24yml+NvC1xK4F9y2A9YlPCjJYGrBVitIF4DlUl6n1jajrevFb5748Z37Kz4PHBwuAaU1YXLJMDlgEOKEBs1n3BODeab+JXuBrFdzA9Iyf0gAYcQOw3txofwiA42Jn6VO+n35OsJoyOVLFxsRLU4jExKRf1tXV3egbUdf1+OOP3xk1M+b/x8/JAcfq1V0vbiIOVd4AbKQrePsGwKaNKNWvxAQ9a5ZU2iqtKNf7S937nsC4nFdycvIJgIUPFVM0fuBxwSGiuY4ZGySf335PJtlydQ2E7dqvNwDbzcw9AzhUfM7id7bdR28CnE2HKYDMWsEkDXj5PIDYaMUj/fw+Chw39oOp0yKPp86bm7xyVdPd9x466HZPOzs7fRrwtXxxSipaXPwjAIy/hM0UAFN4Y8u2HRrAGyXAAxgCRgNf0n4QowV7Qrg7sUzNnuAt7vI3ipeVOBqNV0vlHEzQGzZskNqylg94kgDYKu5v+YHT0tLKfSPqus4/98yX5y2Y9/Pg0PH6cDVEEYy1rKzUAeAc0YKNBmwCsKhUheaK2CFsB7FdGzZdjgyEeY3pu2pVtrLgeykAL8xaJI9owIGB46QwRFTUTDFLx8fNets3mu7X2bNnb9f3+ncWgEO6AJgDEAARcNihoMETHDRerAzIlQAwZRcppmIAzBysWV77i0NHjvQZgLX2PS+Q9Lvhw2XucZ9IS8JawPdjA4McpTUnOgPUTKqQydn1BK+7T9fdtGy/v84DjgO6+Og5iCLmfrIGuhPToMFoxACZn/F5MEXfeeedql+/fqrfbbepfnfervrdcbsaMHiQ/nx+/3dcUNDP9eueioqK6pg1a1aGvg/h69evH9DS0nLz/v37fRrxtXbpgQHAPw4MChEzjTuAd9oAXOkVwBaELz+AeR6bCZq3J4CpIhM2KdwRwTtb3jORn6mpqaW+EXVd586d+1Ja+oKfUrQfABNoU1peJuNHNSw7gI32y8b9cQBsNGB+z2vZtNhoiCkwnZjsAPbcYMQHnDRbAMyjJ4ARrQV/2zeaXcb2Dj02vwMqHHQIlCQKmnXKuvAGYAPfoHEhfQ7g1JRUaSMKgPXBWGVnZ6tZCQ4AY5qurvrlhpZNfWbVOH369AANoD8AYObi6DFjJc2SICyUjTH6e6uqV5hTA7YD2C3oqguAu5qWLweAcc+YQ6px1XCP8Q0DYb4HwmPGjBF/8O133qG+8tVb1Jdvvll97fZ+6pZbb1W33367yB133CGmakzY+jV/0eP1gd43v6XHYmtJSclivZdGayAP/uY3v3nLkT48CPmuS5mg0YCXFP/E0oA9ALx1h1q7bqOqb1ipF02Fw/y8RBUULfYAsMMXLABd1gN4l3kFsIGvJ4CXSjUsVyUsIEwvYBZ4qF4Ic/VGk5ScouLRgDWA58yZs8w3ojYT9Ivf+tKC9PT3MYEBYFJN7ABeqAE8Z26a3hiTPOAb7ZAYt2Asz9QiZ8oR8J0xU03Um1UQwVZ6LgWO1Zov8NUSOHacfO8NwJRFBLyLFuVKRSyCsNgcATBR0WjAs+ITXvCNpvv1zDPP3DkzNk40YLS6pmarGUMZANZjynjQ1pEqWKETrJrOABf4Xn4AR3TVgFM1gCs0gGuqpUdxVvZCPc8S1OSpU9SykhJVU1vzwc5du/oMwG+88cYXGhoaHgJYVMNi/lHkxc9vtHNeMk/HTwi1fMG2ghkGxKaKmPwO+DqDq9zNyyJeSnaGOIQexcF6jES8QNeA18AV4Wtk7Nix8jwAzP0FxowBv/Mb5aeGDBuq+g+4W/W7/TZ181duVjdpGN+iofxVDeNbv/Y10ZQBdf8BA9SAQQPV0GESmHYxIHDMR1pb/oM+lP/npIjwf46cPu29GTOmvxkdHfXCzJnRT8fHx30jKSnxdEJiwslZiYkHkmbP3p+QlLRDy/aE5IROLe1xCXHr4hJmNiXOTqhNTk1empaRVpCdszC9cMnixJWrmiL0ASvg+Mn7Bpw+c+Yr7/zo3S/6Vq03ALe13lC4ZMl7mAqJgo6LT5Q0lZraetW5ZYdas3ajqqvXAC6pEEAa+GLGNOJuhu4OwEu9ih2+lwIwfmBO0rT0YtFQvCFl9hwrUCdljpo3b94S34i6AfjGBZkZPx0fFioLlYILdI1avLhY5eTkq+yFOWoeANYHGAvAFnyJXEbsWrBdEzbC7/A1Aks2HDY06toiaLFGMPfxM88ALMvENlXNTk5V+XmF+gA1T432HyOt2QyAY2ZSri/JVwWrK4Bv14eg/wLAaFimGxJZA3PnzJd7J60EQ8PdNN9PD+AJvTNBp6bKXKuqrVHzNIAzsrKU3sjleVTHqqqq+uczZ870aeu9J554YkhCQsJvONQxN0ePHqP89f2SORY4TrRhrAf22uShniA2UeNaS+7ZtxvarW/d3GtLuoIXyNrha3VIChD/NcLXPI9xYM1wn3HDca/tmjHPGzXaX43QYCbr4a67+2v43q6149vU127rJ1oyoO6HhnzXnVKYBwHMyKDBg9SQoQ4hbRHRB3fiR/h7FDehp/iAIVoGD5S6Asgg/b1dhmjIDx0+7OKwESM+GuE36v/oA+JvJ0VM/ueIKZFvRkVFnU1JSTm2YMGCFVqZSl+xYkW41sTvfPnll2+4bgGswecEMJoN2lH1FQCwJ3wvBWAEXxITzwlgDd7EhGR5nDt3brFva3ZdeoO7MT0z8z1M0OQAU/mICFQAnJv76QDM96R1sEmxsRjY9hbAJheSYCsOUQX5RTKeaL9skMYETWR0YmLSU77R9PDvnz8PgH9L/2QA3LxmrTRj8AQw4GB8zJgAoj4zQU/38AGjAdsAnGADsF7T/3Lo0KGb+vo+lZWVPT18+Ej5zGjACMVeiB435mgLwKHXBICBKClIyKhRo0T4mp8bzZjXs37Iq6bICVHmlPvkvpMSRl4yNcJ5f1ZfYqt6F7n3AWMD1UANWgNd5I677rLkzjslyAvBhI1gzu53+x3SSQ255dZ+jq/7SWnb2+64XaBuvkbbvqP/nQJmYH1nfyA9SL4eOHiIM7cZEzqfR3+Wv2mF6tdZWVlPaxhXP/boYyG4zq6bhdza3nZDweLFP8VHN2TYcPHtGQBv3oIJmk5IjWpZaaUA0sAXM7URY4ZG7ClJl4KtK5LaJXaQGwDr07JavXq1G4AnjA9TaXTysQFYa8A+ANuuZ5999ka98b0XPD5ESlFi/qMK0ZIlS1VeboGYoNmsZ8X1DsB8jVmaggYU10BrGGeDb3diAGwPwDIApg8tY5eXWyjjCYDRUvj5zOhYAcnMmbFP+EbT/Xr++edvj41P+C0gCdEwsAMYS8KM6dGS4gUwxCWAxqfhw1hcdgBHdNWAZ5OGVF6m95FalZa+QGVmL1SJSW4a8K+OHTvW5801Ojs7y6bquYr2y+d1QliLBeFxMoeDHRBmTrtVrnLA1x7IZqBrl94C2A5eI8bcbLReA2A7hEmnMj8zGjFjQUUt8blrENNxKlMfdPShW81Lmy+ZIYnJBEjGq5h4XEhx0qkqWmvPMXGx8r2I43cxsXGSecC6i46KEYnS6z1qZrzIjOg4EQI1rWDNGCl5OnXadEnbwmzPwQSfO/d3+MhRwpT+AwZqEN8tMDb1ro1QdpPAMj4XBxE9p/6P/jzv6wPFfr2f565duzbg8ccf//xqx4+ePv3F/MLCnwaMCZT2XdQCzsrOUZXVy1VH5za9sDeomuUr1NJl5VcNwJUaGrQjBMLkE06fPl0mOhs2mw2FHFJT5/oA7HG9+uqrN+qN78fUXh4+coSaqjUU6vBSaSxfj1v2wtxeA9gyN0dJoXo0A/yOJsL5UwFYb46pKXPFBJ2+IFOebwCM+ZlNICYm9oxvNN2vF1544bb4hKTfoMUBDRqmGACzFji44L80rgEONoCH+3slgrCMBlxbV9cdgP/1wQcf7HMAP/HEE8Nra+v+OGrUaLkXBsDcNwvAgVYPakeglNGGDYQx4V8rACagike+53kGwsYsLb2GNVyTUmZLA5OiJYulTSuyuHiJyi9iv85T2TmL1ILMDLFMIJR8NUJTFCQ9faElGdka6BTtIWsiVy1clK9y8tj/F4vw9SJ9eM4rWCLfL8opcP4uOydXAj2p1U+QrKQm6vnCZ0ULptoXQLanVhE4xufms1r9kcP+R8+nb9fW1i76XIL48JEjN+TlF/yUCYkJms2WG1dVU6c6N28XAFfXNqhiDWCinT3hawBcULRExBWM5S6mcpZdMGd7ilcAV1aqVatWCYS9AjgpWW86kobk8wHbNeBzz96YuXDhu1SeGuE3UkXqBcphxgng7K4ABrz4dRG+N6lJfM8pNzhkghVF6ghkGRP4yQFsleCL1ACeI+8nXS/UsRrobJYAmNM4AI6NjX/cN5qeGvAL/SwAB3YBMBYFNwCPDXaCxwVgS0JCxtvkkwG4u0pY5eUVarkAOF1lLczWAE6S51GgQwP43/bt239FiqscO3Zi2wx9eGRu8ZkDHP2xMd/7B1haMFobc5uAKQKnrKpVk7qkcIk/3Yt4Nzc7xOZ/94SuEbvv1x8Ij/YXf64fPYJtAEYw3/LoqQ2btCVaQ0bPjJao8znz5qkMDdtFOTkqLz9fmtmU6PuPK4q2kATJVdfUKn1IUbXL69Ty2nr5uqbakuqaetn/jaCMEaBbu9wh/KzWek5l1XJVVl4tAbtS74GiTez1KGgSsKtZkY/lLVvvO/PUrPhZsv4ZE6n8JS0ZB9pkgBo8mMIjw/Tn9ftIz7W3Y2Jiti9cuDDh+PHjX/5cLOSjR48C4PdGcyqxAbiyZrnq1BpwU/M6GYQlS63oWQNdArWMAGXPlKTeaLv2SGrPtCZPANOcHQDTV5RF7gLwXPF/sOB9QVhdtKQbMzIy3mUD5dTMBsm9XFZcKj7XRTYAmwhoQBs5PUoEHy85vRTUYJOX1CKtSfVGeuMDNjVwMZ8V6sVJuUKegwYcOXW6+KbRguPjZj3qG80uJuh+sxKTPjQANv2AAfBsrW1EzZipAWn5f7n/wNeMiwVgV85pb+Tja8BzVEV5larTmzUaFWlmycmzpdQiAK6urr5wzz33XBEAYwmqq6v7IZs871uKWzg0YCBs/MFjx7rM8+wvoaZk5YQwN/Ea8fwpAOwZfOVPMFXAaOUX4C/V60bqtTvSA8AIKVY8GvO0iZo2QY5ETItWrMeDDnJJ+gDEWiMtDHM1xVHIKsnLy5P1t1jvycVLKAe8zKrFr0FaWlapyiqqpR5DRWWtWEaXL69X9XUrVENdo2rQc66xsUmtbFojrGjWQv/4dRs2qA0bNqn16zaqtWvXyd7d2NgogGeO8j+AMtkPzI9589JkzlB4h9gF/PSDBgxRd9xxl7rttjtUv363i7aM1szn1p/xg7i4uBMZGVnpDz5wqt9ndiG3tbXdkGsDMKZGuwmam4o2vFhv2lcKwAivsaphlUs+IYO3cuVKyk3KpBof4g5gqu3oibXYtzW7bdJf0gvtXb3hXGSBYjkQAC/VY1lgTX4XgI32a4EXwaeDKS7YkdcrOb19DGB+D4CnTZ0hvn2qY8XPSjjlG03367nnnnMAeGwXAFPaEwADj6sH4FRVqTduAIxlwwJwihPAWgO+YgDm2rdv3xpS35iDfAYrR32shpu/E8LcH8tSEywwNRC+VgFsIGxAbEzURjMGxnxexsqME3sAEdSJiYkSvEWRFPZUYJwtHeVyRXJy8kQWaWVsUW6uxAWx18v+n1sgQZzWY4HEb4jpOa/IYYoutKyZWES1oHU7xlzA3dTUrNZpSK/Rc7ZxRZPMWWCcRX9yvR8RlIn1CysO93+Y5tLtt9+pQXyb+pojtcp0ixo5YhTBmhdqapYXfCYXslblRQPGFEMpSgCM3b6yula1awBzsqmqtgAMGA18GRAj/MxERHPjewtbeyS1p/AaoqepbVteVq5PWg0CYQPgkOAJFoBT5zgBrH9X6NuaXddrr712Y2ZG5o/ZaNGAWXxElDsBrDVg/IWcOjEzo/VOiZwuAVYUOgmWDkbjLZOzY8P6JAA2YjZ9bwCmxjcBdvwOWFAL2gbgh3yj2QXAtxkAh2gokIZEIQ60TjRgTPcGwNx7gpAMhM1hyByIegPjTwLgqsoa0ZYAMKVGZ89Okec4mjT8+86dO68YgJ944gk/Pcf+h02bz8p8Zs8jjQvxtx1Q0ISNFuwJ3y7FNjzB65HuZUHXnp4X2K24pSCNcUB4tAVhP4c/2Jii7RD2FE8QI/x9k8pkL3mJlsy+wJjFxsbJXoBgfWL9JSRqSUqWlqUIFQfRVInbwP2HzJuTJsVfpHe33pMR/Mlo2RkZGXKwZm0DeZquEPwJwLHCkZFB7/dSvc8jaN4SD6LnDG1KZ2oeTdf70qSJEfJ5MEsDYiBMRbCBAwerEcP8uLcf6Tn/jD4QLGzraL/1M7OQ29vbb8jNy/+Jf8AYB4Bjrj0Al3sBsJ70mC48NGAfgG3Xt7/97Rv1pBcAsyDdAFzoDmBM0AAY+BJ8gl/LQNeY64yW0BcARgNmkbKp81xOvwTXWZtBwgO+0ewK4PiEpA8ZIwBMFDQa8LUD4BQBMBowvZ7RgOekzpPNlBKVVVUVF/bes/uKNtjYtm3bKybIyVh0AC/VxNj/PK0E1yKAEW+acHcgNq8xgVsmr9j4ju1WKfvnMhXCxA9uS82SetlaKKBDqiBCvAZtJqfq8SfQE5keNUNrplFSswGNm+qFpE0Bdta1pI1qbVc0XgfUBeZz0wTQmMLZpwA185n9gL/HHON9A2IpMiKa8R2qf/8BoilzvxOTk97dvnPntM/EQm4VAKMBGwDHaQDnCIDbOrZIIwbM0fhkgaYF33yHWcKS3PwClZdfZAvI6ireAOwZzCWvL7CkUL+meOkyVVJaJidmTwAz2TklMWicrFMxp6SlFfm2ZrdN+kYNtR+zuFiQ3DfMQMUOAC/MzlEpqXNUrAB4ptPsTEqGtUFZ8A0gghY/2ccCcFfpDYD5uQEwJ2A6Is1KSPQB2IsJOj4h8UMgYvKAPz2Ax3uR3gVhTXHkAU/XAI52pCFVVWKCrtcAznQCmHEVAFdX/Pv9D95385W8ZydOnChk/mOyNYFXxvzsCWDuEfeu9wB2BLYFkWdt5OMBOCBQvwcgPMZliiYYS8QWGc1hWjRhPw3hkSPcZcRIr2K0Ymc60yh/NVpr/gGjA6xH/fnHBHocnMcGuYRUNj4Hnyko2PF5TST9eGlpiTjvjTOtS8OcgDZaNoZNlMBAAXi4BfBpkTOcFe+I98AdNis+UcXHJYgpmsyIhZmLRHNmr0dLnzx5ipqg/wfve9Dgweq22+9Q/W67Xd1x511S6Yv7NX7ChL8mJiWera2tDbrGAdxxg4bqT50m6Og4CTcHuq3tnRrAq/TXNaqoeKlophZ88yRQy4jTN+AAcG+1XW8AxhSJFBUVqaVLlwp8S0pKugJ4nB3AqdaJKm1+vm9rdl3PPPPMlzIyMn7EponpzQDYqum9RGVlL5Lm7TFx8eL7lShnvXBILzLmZrMYewteF4C7bjA9AXjx4sVS5YwNnQ2LRUmFLKqcJSXNPukbza4AjpuVKCZoA2Bqtn86AHt2R+o9gGkzOHXGNDUNzUcDODlltuXzq68XM6TknM+1CoSQH1xaXX7h6MkTVxTA586d++Lx48cfwDRKyqU5ZGKCFmuPI1L8UlqwdwB3LS/ZWwCPGWuJADjQBWB7NSxv6UmUoqTXsSUjLRnpJx3FPMVozS7xk7rrCJXCiLvw9x/jNMk7TfMeYt2jAC8S2FXMAd4m3WVICMiDLYATPAigSVFEcEcR05BA3/d5CwTKAJoiPjSaod851b+o7kVBENKayC/mPul95s8pKSlPl5eXx1yzANYa7PsGwDMMgKtq3QC8+CoCmLzBXgLYZ4K2Xd/85jcJwhITNAAGdi4AF4urgfw8e1UrTrkmKvRKAnjJkiUSkSml9YLGSxUsKbKSmEzwzn2+0exqgnYH8Dq1YmWTWxR0qIYFALiaAGbdArzs7ByJdMWMWFpRqsprKy8cPHHslit93yh/2dnZeYH7ZrUoHO+Y82OdxUrMfQIO3IdrBcCeICY9aaRDPg2AneLnL+Z4u1A7e5RNiE42/9/9fY3pIqO8iLfnAXaTp27mqT1fHVM4Jm+Ai/ZMkRn2fVyQs5ISZe4FEzui7+VgamP37+9sSoHGz1hMnjz5L/owmMgcaGtru3ZaNB45dvwGDdH3/fzHODXgrOw8VVFZIwBmUVdUVcuGDSAxOQNdIqURvrcD2ETAeZas9AZbeyS1Efr9Ipgk2ZSBL1F0LOQVK1ZICD2bNgODb4lT9WwTGDB3jg/Atuupp576UkZ6xo/YFIgaxFfHpshhivHJJDczOUUDOFa0Xyoq2f2+3vy4vYewe1F5pKcoaE8Ao8HZAHzCN5pdNeDY+IQPOSwBkeY1ayQPmEAWAbA+wFAtjs3flF80G9vlArCzocbkCBeAZ8yQYi5JyclODRgAM7ZE3OIfLi8vVdU1Vf9++PCRm6/GvTt69OjqmuX10h1JunQFj3d063IVLBEAE4wV5B6MZQfvpQpsGOgCctca6h7ATvESGW2HsVML9rdFSRvxG9UVrCN7B+ARft7F/N4JYptf2SkeoEY8tWnRqP08ZJTraxfgrXrdRusOHIOvOkQyX+wmbHzPcQmzVMrcOVJnnE5blN01/ZNJWwLGRhuOjIz8vZ6L96xatcrvmlnIj3/9iS9m5+S9z80xGnD2onxV3gXAS7wCGC2K5u4WiPO9gvZyARghog6QsAAyMxY688dE5swp8G3N7ibozIzMdwyAKVtnNGAAnJG1UABMABZBFmgCAYGBfQZg09mlOwDn5OQ4xxZ/EGOLGdqnAXe9yAPuCcB0Q7IX4bBrFpcLwEYLlgbyDgBHzpguAThUvbJrwACYw3NMTLQqqyylScO/79m3/5arce8ee+yxr+zdd+/ZZaVlsucFO1oHGq3LzHO5Tw4t7FoAsKeYdKUuwVpdYNg1gOtKANhTm0accEbbdpi//Ub6u70P+Zmf62do8HzP68YEOPK1g0KsOaqBG6r3EuYdEKbnNBZS9hfGAMufKX85ePBg2YP0739XUFDQ2draevdVX8hf//rXv5iTm/f+KCeAYwSwFMDY1NpuVdeprJING0ACWwNeIxaAXRHRBqaXgq09ktqIPbfY5ALjH+QkXVdXJ6HsbNIsAkzQpiGDoxRlrm9rtvu8zn8pIyvrnaDxwWqQBjCF2csrK+WecqAyGjDFN7ifnoC9EgCeHDlVzZ6TKqXysnMXySmW3xM5icZENK0G9DHfaLpfL7744m0xcbM+xKw3LjjEC4CjxadmmVUDnNGvJh3FG4DHhbgLFdR6ioQ2Ha1kHPWaZOMj0p5IaPJMyTm3a8AWgGNUeYUGcE31hYOHj9xyte7fg6ce6bdtx65f43qhSQCxD6ZmNlqWMR3bC3P0BGH8yYgJVrIClsa5NVuwxNuaGvOxxF0rdphxRzm0yVH+3gFpk67acA9maS/aszdIewNwT2IHrB20vRGeS8c052HS4asnVYn8YczSwJj9DoWCOvgAGJM0/mG0YebuggULXnrs0ce+2NLScvVKXPLPteb6M2OCFgDnXvsAZnOxAxifgF7gviAsNwA/awE4xDuA0zMX6omaLMXUMe+YjjlXC8CLcnNEk2JzJ22BDZtiAT4Ad73Onz/fTwP4Ny4Ar+0K4BAbgD3yQa8GgInfAMAVtCmsrrqwbfuOm6/mPdQAXkUfZcvyM9bZOYr7JlXEHClFvQHwOAeEryyAxzh91phsXWZb/08oo7sEXQF0z+f1yrTs525avpwANhCmZC2f2QRzOSuYTZqoOTZDmlBETJ2i2P84OKAJkzuMoBkzp/Uh/5F77713QEdHx9XxCzs04J/52TRgQFhaXqU2tX06AHuHbr5X8H4cAGNKZXF40YB9APYIwtIA/qEngCnxCYAXZGRK+8nwyVPlQHP1AZwr+YT4FskZZOMmv1tD2Adgj+vJJ5/8mrsGvM4JYCpheWrAAVcJwKxZO4A5WPHz2traCwcOHLjpat7DI8dO3Lx56/YP16xbr0aNDlChEyaKf5F1AGiJIvc0QXsGYV0NALtA7CXyuJvArd5JgJcAKffoa57nLbjKpYF7ES8Q/rQAtov4jv1dMQ6B3PPgIBWmQUznJ1wizFWgi0/YBGkBZOZ9SkrKv2zZsmU0NTGu+CRsbW29wQ7gaTNmdjFB87XJATYdLpCMrGyRhYtynBHR7oDNt4kdtLldxPV6F8it7krLVGFBoSzk5cuXC4BZ8CwSAJw2P93pA9abdZ5va7Ydrp54/MaMhRk/8maCZjypVkMENLWeXZt1oFskqCeIrxSA4+PiZcPWhyo04CO+0fS0bpy71eUDDnGWojQAJnUDMEh/ZVsBBjuA7fC90gCmFvThw4dvvtr3sWPz1katCUsjmdH+Y9Xk8GkqIjxSrwc+22Qxa5qylN6ioa8mgMfY8vJd69a73/iTAtj6mWv+dAdgE2fg7yV1qYvYgGz8vZ5yKSDT49kuxk8sf5/PHDhG/On0QA53FIphzqIJY44GwmjCBGgxPvrA/25NTU2s5uEXrg6ARxsAR9sA3OEEMBopmi7AxXRp4NszgL1JrlsKk6d4A3Cufo0+MSt9gywATwoXkwNBWB4AzvFtzXY/4XNfMgAePHSImjQ5XPoBA2AsGvMXpAuApfiGI1/0agGYlmm0SqOKDhs7nVLYuDFD63E95BvNLgAmCOs3BsAUwDcAptLQtQZgAux4xLLBz5cvr7nw4IP3X3UA7923/4a2js61GsT/m5WZozfwQAHwtGnUIdafK2Kq5KLiFzbQxVQtVaK0xmxM0VcbwC4J7NFn3NPPPP+etQd4+Xte8nu97QHeNXRHP2Z/VxT0pXzFvQGwHcS0XiUvmIA0A2PmN3OVOctnBrxowcYkDZj1PL6o+XLPqVOnbrxiE7Cto/0GDbxfjPL3AuCWdr2om1RJWZVbf0cDYSP8zJ6W5IKpC6jeYGteYxdXbnG+aGm0MuT0TAlFhHaEVoRbsNSXpR405meRuXN9QVi26+WXv/Xl9MzMH43z4gMGwNRvpQLWxPCIjwFgbxtB3wI4JSXFpwF7XNKMYdas33KPuadr1q1Vy+vrpXmJADhyhjMFyfjpRFORqFvvAPYm3ZWktKciMY64hUw5SiBM9x1XP+B08e+n67VLaVEHmC889NADN18r97Olpe3RjvatKmX2PBU0boK+f9H688yQmuimM5jVK3iiNChB+Nr0A5ZIaJP364h+9gbgLhHPY7sCboyX5wV6zUoY22NlLef/DLTlGNvkUoC3Xt/bA3hv94WuYPaeG+weTOYnxUZM0BeQdYijGQXmZSOeQLZM1Fa3KDN/gTBR0WjCd91JT+K7ResOnThJ1SyvK97Y0nZlzNHPPnf+Rg27X7g04CgHgKvUpk0dAuBlpZXSePlaAjCTwfiAfQD2fr3w4vNfXpCR/qNxwe4AJg2Je5s6d550QJLaz9cagPUGTsoZZkufCdp7EJa+Rx8KgPUBa7UDwCXXJIAXyF6gD4MC4OpqakTX/9uDDz50LQF4ZHvblv9obe1U8+al688eakF42nRZH0CY+BhTKx0BwgbAxhztBuFrEsCB1hwIHON1jXaVsZfs991delVPMSQ9acd2X7a98pdJZSJ/2wljW1coF4RHuImlNY9wa1DB++NrA+A77+wvEOZvz4yN+6/yyurSRx473fea8MuvvQqAf+5VA97U7gRw7icAsDcxQVz2PGIjdggbAGOGpkQhOYUIWpGYEUYHivZLJw4ThJUyJ9UHYDuAX3gBAP/YDcBVLgCnzJknGwunvmsJwPyODRx3A+M9Z84cH4C7Avhr8fHxvzEANhpwSZkFYPopX00Ax3sAOCcvV2VkZgmAa6qXiwb84IMP3nwt3dO1azZWdHZsU62bOkUTHhsYomLi4hxWosmyVugWR9CiXQseHxrmFpTl2XrwWgKwt1zjqwHg3rqw7CC2R107c4ttjSm6AHjoCDV0yHARSzMe7ib8XR773zXA0oIBcf8BYlLXisnF6trly/p80r3iALArCCtKIAh0N2gAL69fqZYuK1c5uYXycwNdImiNAGR7RLQBKb5hvu8Jut7EAnm+s88wRfoxWyHpC9JVaFioE8D2UpQ+ALtfzz///JfT0tN/TETggMGDVGj4RFVRXSVWBXzstBbDtDYhbKJEldvLwZnCDZ4wvpIAZtwdPmAfgL1owBrAH3JfQ/T9tAOYICyqBAFgxvHqADheaj4vb6jTe0S6zLdMvU/QXpJ4jhWNdReO3XfgmgLwls07bl7dvH5Hy6aO/wXC6QsW6sPpZBUdM0sKFEVMnib7o9U5zCrdCoRDbf5hgbDpiOSlOMfVAHCg17/XVVifboVERIJcJvWepMvrvIPavShJ9+LNh025ZGSUbU7bG1S4tOGRbgAeMmSYFCIy4jJVD5fX8dwBdw8SAN+hteCBg4eqsXruk+a3qbVtQt8Gc5x/9sbc/IIuAC4pswBcu3yFAHhRDwA2QVmemuyloGsP5PJ8vQEwgiZES8KKigoxSbLo7QCm0TcAnp2a4gOw7XrppZfcfcB6o6ysqXZ2tgLA9P+lBOW1BGB+ThAPrgdHKpIvCKvr4corgJeVXhsAjnMAuK6hwQHgfLUwe5FowLQobGxcceHw4YM3X4v3trWls2zTxvaL+lErD/n6/k5UkyIiVfTMeDFBc2gleDE2PkH/fLJowVbrvokCYskPDhp/3QO4p+dfGsTubRrdg78Cne1RvdXINhHUAmInhC344vdF+Hro0KECYvPcQQOHiAZ8Z3+tDd89QNZMUvLsf9uz554ZfTfZrChoacYwRJ8EXACu0ABuUbV19WppSamYhO0ATiMFKD3Darxsi4q+lHabYQOv3YztfP2ihSprUbZURcovKlQ5+bniC3Q08e4WwGjBGsCLfFuzm5b05YysLMsHPNTlA6YJNk2vuWeYKt1qBvu78ve6h/ClAzDsPiez6HsqRUnJUUqQsnmTi0kN6EWLclV6mj7kpaX7AOzpOnr55dsAMPcaAOMDrmkAwGUqIWm2BkWkROKKthBglSmkZGFAYICMRZ8DOD5O7yGlYoIGwHmFBR4Abrxw7733fuVavb8avqXr17VcbGnbrIq1AjJ+PMFXESomNkEfWq3OYfROn5WYJFA22rCYo/U9CRo/wcMc3T2MvIH1EwMYc/e4cW4y1hscvYoLtp49jT+J9FpTtkWOO8XrIWKco1a9q169Pc3Krg17mqVFCx48TA0aNERk4MDB8sjPALTRmomONvWjgTTunczshf9z76GDIX0G4EU5eT+lH2ZXALfKAgLAaKQAFI3XDl8LwFlaeglgm8brFcDZFoCR3AJ9atZaEIFXtCREC0Yj6g7Ayakpmb6t2R3A+n4KgIfoSdgFwMmpkmIhNYOvIQBTaN0J4HQCsTIO+0bTuwnaAnDIZwLAjCcAbqhvpLHKhZMnT/4/9t4DPK7rvPNeyWq2emcneu8E0XsvgzLovRGNAAiC6ARJEOxF7CLFIooqLpJlFZuiJBaRlCXZSZxk13HRZr22Y3uziT/Hcb7E3VF49v2/9547d2buoBEUIeue53kfDAYDYOaee87vvP2u+XyNt0zs6B9Zv+nayOhGzgQJj4gimAWJ2LgkjpWBLxg+YZRzTUnLUEGsBGgFqdqwVjHLP8glnEwAOwMYe4V9+tbkAHbMdXaG8DI7AEsIQxYuWKyBWDZxAIAff/xxriAXGByEGIaLb7x57p4bA2CdBoxAA/SJhSlL0YB7OW0FAFY0XyvnjyqiPFbM0KVOpmhXsLVJqfZ7GojLSjUtWEZOArpoyIBG3hqAvZx9wJk52SaA7Tfp2+l6fgc+YLTpggmao6AbmxnA0lQ53wAcSRtdJkEEGzYacRcUFpkasMN4//33701OTv4FNh6c0ofHRkVXX68GYGho2Kw4YMXDnQUgvhkALi6xipq6OlFZVa0AuK9fDAwM/J/Dhw/fOd+v8/jE9u7B4bE/9Q+MisGhMXbF+RCE0cABeyUgDH9wcmqaCuJ0PvwgrgIm6bCQCC1fWN+8QQLZ2BxrAtg4gM3PAcJ+kzarkHWv9X5haMJGENY0YtVUDfgCwgsWLhQ+/n68d9bW131/557dHnN6g3EtaB2Ao+hmAjyxkDeMj7MJuqlllSivrGaQSu3XgghkVfCc9AXrtVk9WPU+Y0exhzCCuhQIl1dWcA4hAnHQLQdmaD2A0Q8yP69AK8RBALaaW7MDgEtLv4sbCCbo0IhwAnCHDcAZ0wPwdCMWbxSAi4qtJoAdxtWrV+9NTEz8BU77uKbD6wnAa9doAAYYsEEpaRtK03ZowTcHwCXsTqqqrtEAPDg4+LMjR47c+Um41hs2bcntH1z/x961w2Jt3yAdJppUDcyPfcFI5YP2i8eAMOqrQzOOpDmQRTvsgrR0EJZmantt2ATwVADWZIquUTZN2E2Ljp4cwgu0QC1UzFpEiguUFz9SYqAJd3Stfn5Ob66TJ0/eWlFZZQNwjB7Amz8WANtDuEQTaMMWgq8EMDRgK/1vpZqJM4CzTRO03XjzTW7G8KH0AUsANzW1iGoCMNJV5jOAK+meYw3YUmSaoA1M0AkJCQxgfx2A4S6SGvD8AbBVATDNL2qP9/X3i6GhoZ8SgO/4pFzvDRsnygaH1v9qTW8/B6YiTRPR0IAFzM4wSa+MVgK0UtMzOMAxIz1LJNBr0EgezR0ca0k7asQQ7sjk62cCeI4ALM3RKMbhCGFHn7Aij2sQhkADXrRkEVfVQtvD5NSU349PbI6dOxP01i23lldWfegIYCzksQ3jqAoiGmnDRioRAAmTM6CbX1CkCZ4DlJ212VINsHqfsU2KVClmP5Ei8rXKVxSLAICbm5tZA0YQlj2ALdyyjiUv1wSwbpw7d04BcJANwMjNbGhq5qA6nNSxUfsHBrEZzNOhqLp9mTrXEc+e3l4s2Nwdq+zYbQ5+vgKHAZwkcTPDJ20I4MhIkZWVxeULEYBH82+mIRkAmDTgf8Ec+fn7icHREbG6t4cPy44AlmX99D2B4ZZwKj05HRATfDF/kCC1F2vYlAAuFjWN9aKqroajoxUAD/7s2Weevv2TdM23bt2+eN26gZ9hT2zv7OK9MSEpmSsyefkE0N6ZwBIZFUefP5O14ezcPPYPY1+VBTxk7jAKeCBYS9+DmetK+weo8LRpwoCyM8z8pwVWXwcgK1B2jm7Gc9rP6f7ge8TfAMZqdLdeZDtGvRhB2fB1k/RS1stsAcz1q93d1Qhpm18Ye+KCRQTdhQs0kb5ffFWCtxZpr8f9D8WBlMErcwxgmKC9nQG8UQFwww0HsF6s2t/F/0GxCPSFBYChAQPGuAjGAM4zTdC68cYbbzCA/YMC7QCMLlPw6dsAHDxvAIw6whLAqAFeosQAmCZoh3Hx4kVowAxgXx2AsVY/PgCTJhwaIsLC7etBQ5JT7IOwahvqRU2tAuB+AvDgQP/Ptm+duPOTdt37+weDunrW/AifC13iVnf38N4I6Hp4+YngkAjOGY6JTWStGPDNzM5hjRjrDVozmp8oMFYKecBHLP3ErBkHBvE6wRzBfQRhYLJmqBcTwNMFsL6iFjRiyOJlS9i8rAcx+31VQboScoWlSRrPgT207j7auHHjxNmzZ6+/UtbxkyduLS2v+IEHLc7FS/UAbhPrN2ziG0wBcCUDVZqd8yxFXEsYgu8RkCVN0Tbo2sArA7f0pmtLUaEmBcWKALzZufl0w+byTYsTJDriSB8wNGBXAM7Nzzc1YBcARjMG9Mm0B3Am+woDgq4PwAp4vQzrzE4F4OjoaAYwotyrq6sNAWy1Wk0N2GFcunTpAQ3AtHEOjoyIzjU9NLfNqg94JR2KfLm0HgraXy+ANaF7KSAoiEWBcIgIVd0Jei3YMQq6rqGBAFwrUlNTEYAlhocHf3r8qaN3fRKv/fDo2CMdq7t3khb8bzBFQ3p6+2mfbBWJyekcpIUCHjJfGNCF6T09M4u1YkhyaoaIjVdKW0aErxShoQRkziUOJ4iHchcfrFtYr3h+AozMwgHTMy2rENeLM8wV0YA/CYCN7gs/tSOUXqRZXS9Gr5sNgKcThGWUI6wXpab0MjsQs9lZB2GpAUsBwHGfx8fHi76+voHrvpnQjKG4pOR/ox/mkmXL7XzAADDdaLyoERkNqErtV8JXAljxBVudoGsH3EIH7bmwgCWv0CLyChSBxouTIuCAjQQQRlN29AQ2ATxzANPcfs9P7YYUHBrKxfolgOGrwkaNiE5syrMHsOtC71MBGJs15g4ABnBdaMAmgJ014PsBYGwu0FgGhkdFZ88aAl0TrxuUToRbCfVy5xTA9DqAAeII4Ei17RvmFKUo9Sbo+kYbgPsHB8XI+uGfHDt+9M5P8hy0dXQWAr7YI1E5sGP1GtHXP0yft0IEBYdzoBbMzNCCAWBETUMrxv6WnWOhvc1Cc5Ur0lKy6NoBxFHcAjEEMA4P42sbqILYPyDQEMBG2qij+Kkw1YsRWPHcdF43bQAbyFwA2FUa0mStF40AvNwd9aSX2UFYFuuQPmAU64AWDNM1tGD8HvgDCNO+9E9Xr1599PqCsE4/fWtJWdkPHAEME7QEMBY1ngNUJXRz8ws0wffSZCzN0TMCsAXg5VKSvHngZoUAEPgeTdkbVQAjCjo8PFxrxgDtWAKYAG4CWA/gc1+7nQtxBAVwIAEWNQCM+toAMDYGBnDwzQcw5hbAxckSG3l2drYGYDp0nTRn00kDvl9GQUMD7h8anvcARi4wm6BHhsTA6OBPt+/ZcecnfR5a2zsqaK/84apWaMJdDGFow51dvbz/YR4QVASTM/ZWaMMo4IGqWkkpGXQ9SCtOzxFZmXkiPS1bxMcli8iVMSI8cgX9bjivEwYxB7+FOEiQ5hqYas5Yk9aJEdA/nQBezgCWEAZw9WUr8T0EAJa/h70M9zlkaGjo4tmzZ++d9Q304pde/ExJadkP3Dw8VR9wLBfiQO7vDQewKgi0gqmZ8+hSUgRtLCyoB5yZmWlngkZRDix0G4CVZgyIhqbXmQA2ArAaBS0BXF/fSHCroeubQSe5lbyYNQDrmmXLziF2fUQNeoEaLYLJSlEielaeIlF6MgsacFsr533HJcRzFHROdh6nSiEK2motNTVgh3H58uUHlCAsuq60wQPAqwl2tfXNrGGhxeRkAJ5uFPRk/mAAAFHQYQYAhg+4uXUVwaiHgyzr4AOuqxFJqSlicHhYDI0M/+T4yZO3/znMxcTE1jtamlvPtbV1iJaWNtHU0CrW9g6Qpj8s1g0M0t5ZxWbp5e7ewtc/mP3DCNJCwBaqauH7tIwcTVLTs0RiciqthQSGNvKKUfLSVmlLqbYlWyMGqB2ZjIQrcgXZHvu5gCB8sX6Aq789MP2NgEl/Z7aiDzjTB57pc6PtDgV+xgVLjLoqObc09LJTKJx6D6v+YBmYJQWargSxBLDUfhXx4jmANQONOrZs294w65vnxPETtwLAy1UAozawAuBVGoBrSWNCWhGAKgEMU7EU+Vy+I2gNYKs3XUuQZ2bn8qaRlJLKJkgsYGhCEsDQgGGChpkSGjA2bvgssTkXFijFONAVqaCgwASwnQn6LBfiAIDZBxyhasB1DQzg1NT0mwpgbNjRcQYAXhElcnPyRU2NBHDJKXM27ceVK1ceSEpKYgBDw8JmPx8AvHLlSvbrJ6UkOwC4gQBcy2AeIgAPj4z8w4GDB2/7c5mPvrX997S2trc0Na76TkNDi4CgmBHSONcN0NyQRlxsLWfoAsaeXn4iNHylGqyVxM8jeAuSkJTK1ilHgT8ZZmz4jRFkByhrVbdCXYsSda0IYO0oDOZABbZOcDSC6CTANxIcAOTvSu19PgFYX7DDsb2hhK9SM3oZ72Eenl5chxrzAKmpq/+Lr71x7vZZnt4mbrWWlv29mwOAG5tbxOjYRg63r6UNG1HNgCqAyeDNzVPNxnmqFmzThCcDrg28FiVXjrRemJtj4xNZ+5YLmFMZaLGmp6ezD7i+vp4jZREFjcWOiSkrq1C04PxCFgJwsbk128Zrr792W0k5AOzPCeWaCfomA1jmASsAjqX7IJs2q1Zu2h6XEMcAzsu1iLraBlGKfPLiElMDNgbwLyWA1zGA104KYGxINxrAUgtOSk7SAbiITdC1dXW8pocJwKOjoz8++WeiAetHe3v3HQThvprq+r+vqqm7hmYytfVN7COGWbpv3RDtqT2iqLiC7vVUTl9athwNGGDOjxARkcglVnzF+IoqW3iMdCc0f8jIylZjZLLY1YDArtT0TEV5SVBKZKKcMH4Pe7kC62gOtoTgvoDIkplKX2MV0MhTDgq1M3MHqtozN2xRga0HuoS/43Nan+QQG4QDnEzorvOhpeghrK8YNhmAGbwSvm724qYGJfKaIPDqxUgb1vcZxmPsiYgqx9pC9ggqn+FgtHli6+y0YFTCssIE7W4PYEQ+j45tYADXMIBLGaiK1pvPJmMpeE6aol0D12auxlcJX5zscNPIUx1vygRgaMLJycncFUcCGBqwHsDl6LKEg4EKYPqZCWDd+Pp7VwnAJQRgP64FLYOw5heAYxjA2KzRgCM2XgfgOhPAkwE4MTHxl9iEfGmTWjc4Klav6ZscwO42AMPPdjMAjDU9NDQkRkgDPn78+O1/rvOzeTOnd24gpeWPiLdA9ayqmgZu7AA/cVf3OjE8Mi7WrhthGPv4hojHHl9M69SNNCxfNlUDxjBxSlM09mbFj5zImz7M1FBeAAEErcoI60xuTJOn7dPYa/GcrNIFQelM/D4EfwuVu+IJ4HEwq5LEkqYNiVb/rw3mUSwKzCNZ0IhCPpYi4a4APtzWP9kAwE6asIuSnXoteFIAu9vga6fxunlypyQpjgCWmrBe9BCWwVg+uuIhuG7oGd25uuuvrgvAehM0/L03CsB4rcyJA3xxM+GEJifSCMC5OgAjCloCGKUKy0or2AxdYCkCgAvNrdk2vnb2dZsJmjRgnEbRIk4CGGUB0XnoZgGY/YWsAeeIptYWVQOOFyvpfoBboY57QVeYAHbtA/4lrrEva8BTA5jN0B7eHwuAEwnAmNPuNQqAG5oaRV39pwfActQ3NrlZCq0bCovLfonoaNSShtTBTN3UKto7ugWqa6HEJYK4YKZG60PWjFlj8+LHAUFhnNqEn0VFxbHpGuCUwoFdSUqAFzRhBdApWkArtGcjs7Ze0tIyRTpp02iEAkE1uozMLNayoW1LrVuCXsIeX6GFK5LBcIfGDnM6TOtoYgHB/i7LcuorgmkNK+YhgPUQhuCxN+15sATAHx5E2j+uXb6l4A9PP/1088yDsF7+8mcIwD9artOAAVsAeGhsTKzq7BSVdHK1WEtU368CXVx4KYopOt8uMMtIAF/p71X8GXEchas3YWAhwwwNE3QS3VAwQSNPtI7eA0zQEsC+pNVVkMaEpg0odQcpshabANaNCxcu3FGsRkGjHzAKJ7S0tfKBCqVFsTBx8EElLGzkMlFdijRZ2otRzp2PkxiVp+Qo6EA1Cjo8jA5eSuEGpBxhblH5CsF3GoBrFQAXmgB2ntuLFx9ISIz7Ja4/TuR9A0Oiswcm6AZeXyHhEQLFdVClCSX4eMNRzdDYuDgXdDZR0AYADg1XqmFFRK7gOY2MWskwwJx2d3dz3AYK6SAQi4OwRobFyPrRH+/dv++OT8t8kaLwICkJtYWFxedIYfhTWQkpD2VVoqK8hnsOA8iNTR2iu6efFJ/NYv2mCdHbPyxaVnWJsvJaup4ZIiw8Rvj5hwk3Dz/hTuLpHSC8/QgEDOcVdP2jWUtdGa2areOTWViz5ejrZBXU9Dw0N9qD9ZLIME9mAbwh/D2AjlxmvC4xRdOc9ZKWlsVR3BBEdWdkkGTmsiDVCtHeySkZDGW8P5jAlaAyxUwdoDNTBzgCWYWwrVSlvxoNbQ9gzezs4WEAVmdBBDQE0dBSXJml9aZp/H28P+7/HBQq4mIT6HNnkoLY9utTJ0+HzQbAP9b7gOHvvREAhuYrgwlgSrHBN1QTaZrExozNGHmDSEmpra3lBY0oaAAYhQBQWxZak6wdXVJeZgLYEcAlJSqAFzL44GsFgGEWw8LBqRQnufkAYKQd4dAlAVxbUy/KK6pEQbFZiMNgbgHgf/Xy8lAAPDh88wBMaxZV1sIjI3hOIQm0dgHdrq4uDcD1DQ0agEfH1v/45Omnb/80zl1RkdWSk5P33cyM7GuoZYD6CkoHOYJyebWopPu+jrTjzp4+sW5oTIyNbxU79x4Ue/YdEZu37ha960boNS0iJj5dBIfFCA+fEBZPiHeQ8PIOZJO2H30fQMAO8A9hCQpUWiSGhUbQPhvB1i/swRAZUBQJkzMpRlHwI8cnsPlbatnS5I30qSQCTnJ6lkhNy1Kjt7PYFI7XJCelMqzl78jfx96vsCOHv4cpWwkiC3UWg8YVNwPARtoxLEp4T7h+cOFBsF/Bpbdjx66tM7oZzp5747ZiAwDXNzWLQQJwCwG4opYAzHWZC+z8CVLwHACsiC06GoFWNrOzTfNFkAAmXdF6Q3QSqqWnwAydQJOPoI1M2qAlgNGMwRHA6J6kArjI3JrnB4AdTdHTBTAOXehRnE/3DTRguBkKrSVmHrDz3D4oAYw8YEUD7nUJYMiNBHCIpgWrAKaDlAQwrFZoJwoA4/mh0RExPDryD+MTE7d9WuevtbX99szM7NiMjKxx2kP/Ks9S8FFhcRkXMiooLqX9tpT2s2paq82kDLWL9s41omtNvxgYJiBv3CI2b9ktduw+ILZsf0JsGN8hBkY2izX9Y6J19Vp6fQet7yZRUFRB+26xSEnPE3GkQa+MSaY5iqG5iqa9NpK0Tlr7geHCNyCM7odQ1qa9SDz9gu3Eh56D+BLEfQJChDeJL2ndASERIjAEmiz8vlEigg7OUKxi4xLpACY16BTVLJ7IWjgEzwPGiqk6RauTrfAgXOulLM3UEsBIlZIQlvnAejM03CtKAJaH014mA69mC2D8PVnC0p3+DgLCEKsSG0MsC4/ktMnUlHTR09P74auvvjr9/PaXvvLyZ0rKCMCqCToyOoYBjNzfwfXrRUsHTWZNLd0QxQxYCV0lAi9brVaVq/MH59vBWEJbSTNK44sNs6c+Uk4vEsB6DRipSNIEjdO0PYCruGsStzAsLyswt2YnAP/dzQSwnT94GgBG+hkAjPxu+IArKqqhIZgAdp7bhxQTtALgtf2DoqN7/gCYg7B0AEYef0NjA/v4h0dHxcj69T9+6sTx282Z/G//rbS88taCImsRaZDv0R75R+yblsISUVRcxgLfMaSUgFxb1ySaV3VwRHUXaciwevT0DYh1IxtJYdosRklb3rhtl9iya5/Ytf9JsffQcXHw6Gnx5IlnWQ4dOyMOPPmM2HvghNi5+4jYvuuwmNi6X2zYtFsMj20XfUPjomvtetHaNUgwHxBNbWtFTWOnKKtuFgUlNSK/uEpkWawiLadAJGcC7OkiIipBhK6IISCvIEAHC28fdFYjQHqjhV8418lWtOdUBrESqZ2gQRkaNUp4RkXHs5+bg7cMICzzlfVasN4XbIuC9nCGsIEPeCoA6/8GvtoKeyhrCBpwfHwit51EPA0ycqAwfPGLX4yb9uR/8aUXFQDrCnEwgBsB4DEGcHl1Def0zhzA+QxfWd0KfTMlfDnvTM0Nk4niRgCGBoxALKkBawAOCeLKOlU11XoAmyZoZwB/+5MAYFmKUg9gFAyppPdZaJqgpwRwX//QvAUw1iw0YARi6QG854m9d5gzaRtr1q67lfZWT9IOuzOzc56nffPbtLf+Jjffcs1SaGt6g/25pKxclCIItapWVNY1itrGFtHQ0iYaW9tFc0enWNXVLdoJzl19g6KH7g34kwcI0sPrCdIbtoqx8e1inLToiW17CcB7xdad+8Q20qi37Tkotu89JHY+cUTs3KfI7gNHWZ44/BTLviOKHDh6Qhw8dooenyDQPyV27z8qdtLvjm/ZRf9vhA5c7SLPUioiVyaIwKAI4U+aMwCrpFrFqZHdcRyoJSuDISeaI6wNIOznAOGPC8B6+Cp7mlIREO8PEeOJCckcMV4IRpImvGfPnn1btmy5ZVqTfv7ixdtKy8t/KEtRRhKAC0thgm6hhTImVrW182aNGwAVp7JgcoaDPV2JlMNil9FwsnmChK8SHaf4fGPoYq+IWOkQdu7cb1T2F0UkJTZjADgtM4O13SbkARcXcbAHFj+0YhTwLy0pZd9wWVmZ2Q1JNy5evHgHXZdv4zqjvimuGaqJcRR0ZQ37asIJwAEMYF+nRPXrA7DeH6wsEpht8L9wD2CB4eQoAYz3hbmUJmjczLJiV2lJmQlg57l9gNbHL7kWNG1Ea/sHuGgODleocIbrC5OchK8jgBGR7lgzeDbR0DKiPUzXkAExHPABNxB0O7u7uBlDI8G4gbRgZDcgD3hsbOwnmzdvNgHsMCYmJm6ByO9Hx9bfV1xiDcnMzGzPzs4+lJOTcz4v1/JD2uh/k6e695RMk2JFUJiokL6n/Tq/qERYSINmsZI2XVohrOVVopTWPsBdUVMvKmsbWGoamkhaSPFqo72/nWDeqUoHacGdoqV9tVjV0SVaO7tFS2cvachrCfB9dOhbJ1b39Is1faOib3Cj6B8eFyMbJthXDb/1PgLzkWNPk8Z9lH4+JopLq1lbdvP0E/7BESIsMlasQB3syBjWlJXo7jR+zsk/rPMJy8hoH0cztD4SeoooaKOIZ1cAdtzzsH5w/yNgGAWjYmPjOGocfOzuXvOLF154Ycn0FvI7lxwAHCcKSkpEQ3MLnVIVACNiFpOcDchm5nAjdwZwuj2A9flnitk5U7Pxw1GNllsBumorRqdqRwAjKCeNNODK6ioCcLMK4Ehe+EhNQgs7Aq8oJQ2YxATwnxGAG2hTqK6uNUtRGs/t/fMRwDIdKS4+jnN/O7pW85ptVKOgMd+Dg4MM4AMHDtxpzuTMx6aNm2+tralfZikoaiAt+URyavrfpmfm/i4jixSk3AKRSxA2krxCKwvArDwu5seQAqsC6gJrhSgsqWIpIlgWlVWJkgpItSp0IK6sI4BD6hnk8nFFTZOoqm0WVXUtBPNVomnVapaOrj4C9LCY2L5XMYM/dYb+fo1Y6u4vlnsGiCBEcBN8g0k7RmnOFStj2SSNeCQ9hO18wiqEsacYAdixEtZcAVimVMr1gr4EyNRJSU5hbRglkWGGPn369JFpTeY7V67cVlJW/iM3erNoRwgAI+K5ngA8DBN0axv3u0SlK9Bdwhdh1xDZtUiappXEbxlwlczw5TqmBF/nXK/JASxzgdMy0tnU3NjSZAdglKd0ALBZiGM6AMaplxYTIhWxUSPAYb4BGNGhJoAn14BjY2P/hYvDE4B7+9YxgKtqahnAoaHhPH83D8DxorahjgFcoAIYGrAE8Pr1639y3PQBz8lobe+8raCo9LHM7PxgAnEWaZANKWlZw1nZ+YdzciwvZGXnnc3IzP16ZmbutzOz8n5C3/8iMyv337Nz8n+fm1vwp7y8wo/yLUXX8vOLSaxShMVCcC4sEYUE58ISmxShPGwp+sOXk0YLqWAwlwHMJKUVpF0TkKvrmkRlTSPdk00sdaRZt3T0il7ShLfvPkRa8l5RUl4v3L38hZuXnwiLiBah4UrOMMzSCNKC21IGaEGBcwzMQj0IRwhLENuVojSohCWDqvQyHQDLtYM1EBoayozCHgYAZ2flsuzetedfv/SlF5dOOXkvv/IV+IB/KH3ADOBiq2aCRl9gDcCZOUqSNjRfTtzOYBOzrSxatlZtJTEllU8w8PmijJlxtZPpATiVAVzDJq3JAExfTR+wM4D/zhHASO/BKQ05fUhJwEnSBPAnTwOOjo5WAOzjJ7rX9HLRnAq1wpkE8NKly2+KCRq+XsRoKAAuVABM6xfrur+/HwD+VBTimG9j3bqB2+rqGu6mtfUIHcLdaJ0FWvILI0lzS8rNteRkZ+WXZWbk1pN0kvSlpWWO0R6/nWQf7etP0h5/mvb4L5HidZa+v0LPf4u+/oDA//+R/CYnt+AjBJAhottaWslpVSgOU1FZT5pxs6I1E5TrmjrE6p5BsXPPYTo8DovlHn5imbufiFgRq/mJwQ7ZxpErbCHi2kELZgirpuhJAeyiFrT7FJHPegBz0RtaNyhig/WC+x8ARrYO3LPYT8FE8LG9vVOcOfNc05QTcu7tt24DgGUlrMjYWAZwXVMza8BNLc4AZs3XBYBltDMuGjRfwFe2ppoJgFcaABiLWO8D1gNYFRPAunHp0iVDDfgTCGAzCtoZwPfRtfsFbw7ePqKzq5sbw99sAGsasArgzq4uBjDiN7BeI8MjxLretagF/Q8nTp4wAfwJHmMbN9xy+Mkjt46Mjd2xbmDwc63tHQ9V19YvKS2vCMjJs2QRGxqzcvK2kJzNzrH8r1xL0e+Ly6pFSVWDKKlsEOU1zaKuuVMMjo6LDZu3i6ycQrF0mbcIDFqhpDVFRrEFFTxB1DTcZYAwNGE9hKUWbLT3OFbHmi2A4eoBgGUFOX0QIg6VeXn5nAuMgiUIxAKEn3zy2CtTXsQr714FgH8k05DwgRFphzQkaMBoS0gXlJ39DNj0TLV0WTqbCCBcxkwrLZnEGyhCtHFakdCVPUS5H6VB1OVkGjBs7AAtoiplFDT+FjqsVNKmTe+fo6BJCzYBrBuXL182BDAKxONQBf88zDuIKsTNiptSX7YQbgl0/dDLdQHYoBY0Kp7JfsASwCgIgHzI+sYmNqkWWktOm7NpPy5cuEQAjvs5z5eHt2jt6OY84MrqGt6wYLLD/CGu4+MCMPxhUgvG2sWa7ezsVPOAG2i91oqg4CDRQ9r6yPD6n546ecoE8Kdo0KH6UdKSCRW547l5Rd+1WquulZRUi/KKetHS2iWGkcvcO0x7UhTnA2NvQrEOMAm5wzHRcVp0tGP5SkDYUQu29wm77gtsJw4aM9aL/BtYN0o/5CC+76XgnkcxKhRTQTnO7Nx8Lv05Mrr+t1/+8pe9J70o5y9euE1fCSsqWgFwLQC8fgNpnasMAKzAV9YZlQL4oncltCrHQtszBvBKZwDr05D86e8gqAPBWTINiQCcZ97musPVlSuGJuj5DuCVpBWjOpAG4GIzD9hxXL369XtjY+N/jmASN5ordNtp71rD1+tmAhhiBGCuBd3YIPxDgkQXacAjAyM/O3rwkBmE9Skd/euGbystqUzLzSn4y3xLMec41zW0it61w6Kvb1h4ePmxFVVW6YIGnJKcRlyIYQBLCOtN0dIXbFQnWu5Vtlxez1kBGObuwMAgbqkK87O0/MAEjfQw2esAAcmtbe3i85///L4pTdDFJaU/1jdj0GvAKEkJsmsAzlAA7AhfBFzhd1Hj06jDBYCph+9sNGB7AAeKmvo6pRRlaYlSD7q42GLe2vYAtlqtrAEvWLCAN0vOt62pUwGczABGTt28AnC0vQZcZPYDNrBuXL2bAPxPSnUfT+6ys6q9S8vvDgwOFThU30gAy7mUG5GEMACMecV8AsB0D3LKYG1DA9f87SJNfXhg+B+fPHTws+ZMfrrHmjXr7srJK2yyFBS/X1hc/lFjUzs3p0CA1xK6Z2XXJewJCfFKtyZUnkJTByctWJeW5ArA16sBK260QDv44n5H0wquYlZkZWswFAj0wX7uuef+8cUXX3zA5QV46/zbt9GLbZWw2PynB3AzJ30juhnwhc9XAhfFvfEVTRXCkWaEiNpg484Wjkn/MwUwFrN9JaxA9jGVVVYwfOFnKigoME3QDgCm62UHYK44xQCu5BJxKIiuB7BebhaAUQwGNzDuPbxXa2mZaYJ2GF/96tk74uMSf6YcmjxFXX0za8FIGYRlA8Vtlrt7fCwA5mIc6oYkAQzffkVFhWhra+M1i8doR+jnHyA6O3oIwEM/P3xo3z3mTJpDjpq6xqgia9nr1pLyj7p61rA7BXsTLKuAMEzQkJWR0YYBWTItSd8x6UYB2LELWGJSEhdKgWIDVywep2dkiN27d4tnn33WdYnkb/3t39wODViLgnYBYKjVgC/+OE7YsvkzXo9qSsjTQiUrVLaacwCnpXGVJAlgLHANwLSwkehvKSoUFhrmbewE4P/xyQNwHHfkgvujurYOMDYB7DBeevHlO0gj+LEEcGVVnVg1jwCM9YvMBNnDG0GSNXTf4X+3t3aJof7BXxw5tO8+cybN4ThKyys3wZIDCMPaiqYLcG0CvAjcRE0JPYA13ugiop3bFs6NCVoCWO5htrS7BGEpLKZDQy1rwHicRrxEJbgzZ87sdPlh//q//+3ttMH9ZJmbh1i4eKkDgNerAK7gDha2Xo8pDGD08XWyxTtEN0txXOyOC14PYCxiuTlzIQ4CMFrVSQDjZ9hgUHQAJw68XxQKyc/PNwHsCGC1FOVjBGCUgGxe5RrAM42Ctt3Myg06VSnKyaKgoSnBzYD5hkUFAEYAYE0dNOBy0wfsMF5++eXbEhOSf8gFBZa5i7LySqVqXXkVl8YLCghhd8ISOlRDpgLwbPsCy0AU+MT0gVgAMHy/cs1Caum+w/y3tLSLgYHBX+7Zs/sBcybNYXBvf6aysnpHZUX1tYb6Jt5PEFek+IOjObsGSh+3M5wmgI37B3s6iTN8vbQSlDINCfe+vN+1tDsCcH5BEcfXyJa7iIzGfX/y5Mm3ZgngMQ3AsqykBDC0XzY5q6q/Xq4LwMHOAE4lAMOEJRczyn/ZAFzJp43pAFhf4u1TBOC/kwAOCgnmdJBPBoDLOAcdc0wANn3ADmPr1q23JiWmfKgEYXmIwqIS0dreMSsAzwa+rgAstQKsUYvFwjWg4QPGY6xhzH1tTSMBeOhXu3fvftScSXO4GqtWtQ1VVdZcq6lWLCfwB4NPADFM0lyg4yYCWFp7cK/HxMVx4yFo7gAxWFlQWMQWvQMHDvzDM888Y9z561t/8zcMYJir9ABGFPTQyHoOhLGWlrEGDPOzjHaG9gsI4gOzSPj6X68GHOwM4NRUXrxYzM4a8PQB/CnVgGcEYH2lmI8DwGg7KfOAbQCOZwC3tLZLAJsasMFITkr9H7K6T35+IUddcn53QooICrQBGLnAEJ5Td2VO5xrA+mAsuX7hWkDuL0zReXl5vIYx72hCPzg4/Ju9e/cuM2fRHJON8vLKgw0NjSKKNd+VrPkiNQkQdgVg7DN6X7CrwCxDAHt4aaLsaV52VbBkHrATgGNiRXYO3eOV1WyNQrZQQUEhF+nYtm3b71944YXFhh/wm3/5F7cVWa2GGvDg8Ch9bRRF1lIGMOCLwCu8Bj5ftITCh8OHxQeXOVJzbYIGgGGCxmKGWcvRBK0DsJmGZAfgy3cUlxZ/Rw/gqUzQ+p6ZHweAYapEu0npA3ahAZsANhjpaZnvse/e3ZMLwbfSgQU1vlFiFNcYcynhC+E5dbMH8GzhawRgvS8YGxPmFYeq8vJyfoymKdCOCyzFor9/8E+0MYWZs2iOycbBgwfvoL3/VElJyTX4gqNiUCFrhU0L1pc4VgEsxTEgazoA1teSVl7nre1hEsC4750AHB3DxTdggUITGRSpslgK2H2K5iOnTp3KNfyAX3rppTsIuD9zBWBsgAAwTNAIvoLpWW7aCMrh1mb0AecDgC0Wiwlg3bh8+RIBuOg7jj5gJQ+4ki0Z8wXACNZxBeCSsgrTBG0wsjJzLnAFM5on5Eii/J1ssiE14I8TwNiUZHQo1jDWLYInEYCFx1i72LBQUa9v7br/GtswmmbOojmmM+gg96FvgD+3uoTyJ9OT5guAsY+hAl0J7VtNTS3cH9jC/ROyRE9Pjzh69Giv4Qc7+/abd+YXFf3jUlqcShR0NAOttp4APDRGG2ATN4NOy8hh0xYi0fCBtR6M3rSgfWiD9aVFTRdoJmJoAlN7xaLcZFRsjIhPSjAEsFIJCyApF/mFBSKvwAIA55u3qm28/8HVO4qthd8JCPCzi4K2ATiRb2b01UTnHH23EDZDG0ZBu64yYxwh7dwPGJo4esdGRtl8wHhfNdU1HPWuB3A1AbjAan3anE3nkZ2b9xXMnQfNBQ7GqAUNAGPx2wN4KQu6vci6tpgLrMHZ9AM26gus14LZFxwRTvdXAmcplNIaTUpNEfkWC883yvX19vaK9etH6sxZNMd0Rn19fQ/yfwFTlFnFY7AIJmlk36C/PEoeQ5kwAjC0ZyeZRkaHNyuZ3nbmZ3nYtAdwtIiPT+Qubqto30I5SqU8ZR5ziwB81PCDfeNbf/nZvMLCfzIE8PB62qwbNQAjCRrRaPyBPH1uMoADVABX0PstZAAXFBSYPmDd+OCDd+8kAH9XAhibJYNO9Z3Hxs8/AKP/MwBsLS3nqF4AuLC01NSAdUMGE+bmF5zBhgMAQyNAEFalBHDAzQGw9AWHEoSxfkvKSkVFFXIjU0V2Tg4HpcAMrQJ4zLH/rTnMYTT27dv3UEpy2u8WLFgkgoNC+YAZGxvPKYsAMOpPzBTAcl+yF/ugLdl+cGoAx2gAhiUKX3Nz8zj4EFagI0eOfM3wg128euVzlqIiFwBWNGB0tkhJyxLRUbH84e1UeZ+5BXAgbc4hMGGtiJgUwAFqLejyqkrOAVYBbGrAunHh4lsA8Pc+MQCuUQCMRQUAt7a3i6q6elFUWmpqwAYQzi8o3IeNB5sOSk+idSh8UAAwTHJuy2UU9BKWZcuWcZH5uQLwZMFYAHBkdJQotBaLiuoqkZqeJjIyM9nFgNd0d3eL0dGRM+ZMmmO6o6jQ+vqiRUu0zBuUpUxKSaV7P0TRglUAGwVhzR7AvloLwskAHB0dI+JiEwi4haKjfbUoQ/VIOnAiBx5BiMeOHfsbww91+evvfjbfTgOOYQDXcRT0BgYw2kslJKWx387fP/CGAhgXMxiBHBLAiQm8KSOCsrGx0QZg0pQbmhpEZU01l/zKK2QAmz5g3bj67qVPDIDhA9YDGPXH0d2nqrZOWMvNNCSjYSksWovSrx68Dv04ZxoLH74oVwBGz1PM1VwC2FEbZl9wmGLFyqJNqLyqQqRnEXyTk3h+sZHhPly3bt3fbtmyxWzIYI5pjZrqWiviR2B99SHAogYFKjRiDeg1YD14nQHsp4leu7WJ8+/qWxC6AjCioFGlCzWh29s6BfKX8RiBh8QlcejQoZ+fPn3aOe/9vW9+Aybof5YARj1n1oAdABwdk8jBM44lvhQTtNecAzg8UgEw/EgSwEhDkgCGpowC72hTiFM2/MAmgO3H19+7etcnFcB4f20dKoArKk0AG4zK6to6RINiniDI15cA1pugP24A8waFinYE4LSMdHYTZefmcGU7WLNwLyAyemBg4Fe7du160JxJc0xnjI9vXBYbG/uRhwf2Hz/mEToPoS6FH1dbDOLGMpMBGHudlOkA2JdeB/jOBMAdHatFW1sHPc7lAMRc+nrgwIE/fOELX/AzMEFf/lxeQcHP9QBWoqAbOQ8YmzUSizn1iD6wr9rySW6+7l6e0wKw/BB60X4WYNsEUIgDJiz4iZSADXsAQ6UHgINCQ7g/cHVtDdeChhmaAJxr3qa28f4H791ZZLV+D9cVUdCIhm5SAQwNE4E7OPDgNIhUFlmyEAIIy8IN+ghnfZTgZDJtAMfFspbU3LqKYFvDwTpRcTFc47utAyboGlFWbQLYcXR3d9/a3NycjTUCvy7AmpGRweau7Oxs3iTwHHy/KEcJWbqc5hbNNjyVoJLrjYI2ArAewgjGgskZ7wnrNjY2jlOkYD5EkMqanrX/tX37Tj9zNs0xnXH62ZN3ZuZk/m+034TVB9BVug/laoFYDGBowSz+Otg6iz5i2qX4BThl7hgDOEYrq7t69WouQYkALAAYzz3xxBPXTp06leX0ob721rl7cvLzf44FumDREk0DxiY9ODzCOaO5+RYO8pAasH4jdvP0EB7ecwTgoEAtlxCQxYfCqRkAxolZAhgh3yFhobxp19bXcT/gwuIi/MzUgPWHq4tvE4CLv4vrywCma9zY0qym9pQzgHHj4mQIbUkPYIgs3KCvhzr3AI6bEsClVRWmD9hhbN++/Zbe3l4/Wh/XcI2h3WLd6AEMfy+edwSwm4cyL9KndSMALDcorF9ZihJ+spiYOC2KtbOjS2wY21RmzqY5pjuaVrUchcLg6a24PRGAiy5EsAShD4FmhnYBYCPI6qs4zgbAUVGKBgwAY+0hvqGvr49ZBW4BwPv27YMfuN/pA7158fy92QTgxUuXaQCGxisBjOLSOGHA/yvTj7DBynJdcwrgQFt7M6kB6wEsfcAAcHBYCG/aCMQCgNGQgT5wjnmL2sb58+cB4O9JACN1q6G5ia0buGZ6AAOy0Hql9svwdfNyyu+dcwDHx4nM7KypAGxqwA5jbGzs1s2bNz+Umpr6b1hL0HYBW4AuPz+fD7LQjI0A7K7Oz1wC2MgUDQ0Ya7XAUiBKrCUM34iISBG5Ioo3w4aGJjE6MjZuzqY5pjuGRta3AbIeqvsTXfDgesFeJlORbBD212BsBNvpSIC/c/MRfelV2XgkljgVS3tZBu1lXT3don9wQBRblS5gubm53BXpyJEjh50+0NUP3rsnx2L5ZwlgmJolgAeGhkVFVTUX4QhT6z7Lgg03A8AyChrlC6EBt7S1cpNvHYBNE7QzgL+P6/v4QhXATU0cYIc82/kA4Nj4eLq/TADPUgu+LS8v71tYM0gxWrRoEfubAGBsDjcTwLKojqyIhYNBSkoqpzGuiFjJLg/4y3p6el8xZ9Ic0x2bNk9kBQQFX1N8uj7cthQARpVGZAIEqKbomQCYyyerMjWAA50ADB7ZA7hHAXCJVQPwjh07xN69e19y3qQvX7on12L5OZofoxIWAmCUNCQbgOeLBiwBjOcRZdna3ibqmxpFabkGYLMZg2689dZbNgAvsgEY9b3nC4Bhgp4UwLUmgCcbVVVVRwA6gPbxxx/n0ndY8DCP3WwASy0YxVVwKEhLS6f3tYL3EtxLaKre2bn6pydPnrzVnElzTGfs3rtnRXBo2EfeBFf4ewHfUtRezshSakOHhM4cwLpOfrPRgAHgOAngHALwGgngEk6fxXqkw7LYtWvXhQ0bNtziBGB9EJYEcDUBuG9wkEs9ZmbmsN8Gm6enjwJdvTgC2KjspA8tdkcxjILWAVh+MCxgOLMBYJykY7geaDhv0AAKAAwfMMHZ9AHrxhtvvHEn3QQfIvhqwaKFkwLYyAe8zM1NmWMvDw62g0xVvk0Tby8tQh5pahBZxk0/v9GxMU4maMw5ktc7Ozu5iXupmYbkcqxevbqEruc1wPaxxx7j/Plcgh2uqxetyeUeblohDsBYX4xjJi0Jjda0FP0BWouoDrT1Co6Pj+dIdzQox8ELGQwB9LMly5eJ0rKyjw4cOOBmzqQ5pjP27zsYFBER+Sfk+eIgV1VTy5KTl88A5qIcQcEOwViK4DmINFMHGMrU/a+hQEBCiUEojYlsHcA3LiGe41l61vaKweEhYSVmoTsSAsW27dgpdu994huHjhy1P2xeunrlbiMA1xCA1w4M8gkDhaVReeRmARiRlAAwfMAagGmj6ehaLZpamjnNARow/cz0ATsC2Gr9EPM2XwGM4uqOQVgIZrAHcJnZjMHF2Lhx40O0Rv4FUc1INcP6y8nL4/Q9PMacAbx6CMNfDAjDKuHnYh1eL4D9dQU6ECWKQzQOWrB4+APQ9Dzur5VRUWJ0dLTBnElzTGfse+JA5IoVK/8TMQSJicnsTsN+Ziks4j7BqG2PPgGTAdj3OgEcrKtVIQEclxAn4hMTae3lir7+fjEyNsqplEoWUaGY2Eoa8J69337y2PHbHAGsmaBdAVjWlsViw0bqCsCOYJ0tgKHey6begC3K1yG6U2+CxklaAXALAxjqfom1xCxFqRvnzp27s7C4iIuYyyjo+sYGrcMVSj4ichABDTcNwLHOAMb86gFcXmWmIU02UlNTvwVtFoCFXwxlH1Mz0tnkjzlwBLDUgh0BPBmIJwewztVkAGDMNQ7SGZkZIjElmeHrSfcDDoQepIl3dXWdMGfRHNMZW7duz41cEXUNAM7PKxCNzau4Zjya8aBN4XQAPFMN2NGtEkL7lwSwTKWMS0wQCclJbH3qHxwU6zeMcQlWABjvbev2nQDw35IGbA/gC1cua2lI+kIcEsAoCcgADgrlxerl/fEDGLnAiKKUUdB6DRjdfeAvtJaVQgMuMG9RewBbigq/5+PvpwEY9bPnFYBjYILOdgIwOiMBwHUAcKWZhjTZyMnJOYO1A6gud3cTQWEhIpkg7ArAkBsGYGjDqsjNC2ZorOXklBQuSRkaEUb3nCebyD3o/qE1/aPTp0/fa86kOaYa69YN9KCLWmBAMO0NDVwtD5KbX8A96uEDnmsTtBOAw8K0Sm8SwKjYmJCSRLC1iMHhYTE6NkaKQxU3vkGa1PaduyHf2rFr92fsPhB8wBLAsh0hA7jBEcAhnLzv5e01LwAcEakAuIU2bpS6K0EglukDNgLwd/UArm2om4cAzjIEMBLa6+rrcMAyNeBJRmFh4WqsGazPJQRXtJ1EINvNALANxP52axpBYdiooJ1HRq1kV9bS5cuEN71nmKg3b97ca86kOaYaq1a1PcddkEjT7e5eI1Z393DFPPhZUavi49CAQ8PD2P8bERlpA3BSAlt3UBJ5eP2opgGjjgasyDt27YEW/P6mzVvsfcBvv3MRPuBfLF66XEtDklHQff0D7CtEiHdAYDCbtzxUAC93d2eZLoBnEgXtZILWARjJzQqAVygm6FbFBG0tLQWAzTQk3UAUdGFx0XdkGhKudU29KwC7aZuzFKNCHBLEejGEsgGAYSbFDa2fX5igHaOgY2PiRQ3duKs7u/mUW11TZ/qAJxkdHR1RiMYMYr/qcu4Uho0BvlY3tUqWBLCEMIp0cI9mh0CsqcRoHevFCOQyGAvFdXCYho8f/1ceBHBwsFqtP+/s7FxizqY5jAYyWM489zztZyU/gKYbn5gkenp7RVdPL31dy6myMwUwsnocBW4RvQQ4dPrS97vG/SzjlBKTkrkkZkGRVYxt3CSGR8cYvqijgUyi3Xv3EYR3n3f6YG9eOI9SlL+QlbBgRzcEcFAwb6Lw2bh5fLwA1mvAKGyNBQznd3tnpx2Ai4uLTQ1YP7dvvnmHI4Cra2s/MQDu6urhYg0EYNNHOMnYuXPn7SkpKf+Ma4v5wBpFqVaUGeWgSQcAQ7SuSGqbtbkCsBGM9cGVcsPiwwLdYwsXLtTS1PLz8w+YrQnN4WoMjYxGxicmXwsJC2ew9Q8OkwwxgAE/rtYYEsZ7miN8jYKwZgtg7F2yAIfkU1JyCnOyvKJKbN6yjd5Tn6ipq+csIgSK7Xlin9i778AXnc2U599WNOBlbi4BLItdKwD2VOBLi/p6AayZo/1tMJaLFacMWY4SHxDRzwjCQj6hHsDSBA0AE6RNDVg3zr7xVScAA3IIDIBfAgF3Nx3AMUZpSAmirraBTUyNDc2itrbeBPAUIzc39wIAB7PzYwseZ/hi8/BRq2RxTWi1KQMEz0kAz0QLngmApehNeWyKpjnHe0UwGCK3pVZO98Sv1q9fv9CcTXMYDQJZJyAH0AK66FUwOraRg7CQ0aEA2JYHbNd4QeYDBwRNSwOGGwcSFKwohFLAJQlgLsBBLGIAc3xDBu+tCLiCWRz+X/CzpbVd7Ny9V+w7cOiA04e6ePXyPTmW/F8smQaAAVkAGGauZXMKYP9pAxgFrl0BuLSk1NSAdePChbcJwIXfhT9OD2AZGDAvNGBOQ8qeHMA1JoCnGiUlJdsCVEvSIgKsLx1qpwIwd0XSNRu/UQDWg1hGRQPE+P+o3vXoo4/yV2jl8fHx36yqqnrMnFFzGAD4NQAYgcLjE1vFxvHNYsOmcW4ehM5uYRGRWl9gQBc1o+cSwNL8zA0YdL0KkCaLKm8oBtLUskps27GLoYt9FiztpsMCALz/4KFBIwDfl5Wb90v4gBGEpQGYSL52Xb8OwIFOAOYgHQ8P4YlqRzhJw6zsYvFh83USVDPxw6Im8Q9gma4GjECO9tWdvHFzFDQ04FITwPrx7tcv31lQbPmeb4Afa0XYjKtqqtk3gZvWOQhruQrf5UpFLDd34e7hKTw8vdisyYIDl0vx5PsDMjMA57gEcENjs6iuqzd9wFOM1rbW6MSkxGsoEODJbiJ3AnAgr0d3d7QlRF9ggvDiJSzLlyMXGC0kvbnDGa/BaUDYFVx9jcRpvfsp0dFouhIawqlKy2kvefDBB8U999zDhUQWL14MzeKrExMTnzFn1RxyPP/85xcUW0t+i+IbTc0tYjtBDprm8Oh6kZ6Zxda8sIgVmv/XS21BaAOw/7QAjEOrZnZmACtFN5D7i8hnFIBaQVxaGRUtYmLjON8e5ueUtHT2Q3d29XDEM9x8EBQIgT+Ynrt24NBh5zTZNy+evy87L+9fFy9ZxgCGGq90Q6oXvX02APv6BzgAWBGcWnGSlRGVfgbRziwGvRftOk5oZcGcARxvCOAoJQ0JAFZ9wFYTwHbj6rsX7rQU533Pxx9mycd4/irU0HgEC0TFxM44ChpBM46iRcTro6XnFsCmBjzF2LVn9115BZYfwbSLNYiDlAQmLBhLlixjWbxoKQvm14O7IvnYusTMEsC+Ruud5tqw36oGYUXDQFYFtF8AWEJ4+fLl17Kyskx3kjm0MTQ00oQ+10hB2k3a5N69+8T+fQcJeF2k/SawVoxKWNL/K2tFO2rBUwE4yMHnK6teIe83hKOfI1hJRbByTFw8AThRJCansvkZsO3rH+SDAXzUADBygDdtnsBzfzh4+EiIawAvXaZpwNCOYMvu7VvHxa4ZwAE3D8B6DdhisWgA7uzuIlW/lQGMNCQSE8C6cfmKCeBP02ha1dKP6yoBjDWm5Ad78XwaAVjW+gaEZ2uCngmAFVeVrwLiwAB+HczhAO/dd9/NEH7ooYfwd/9nbW1tiDmr5vj29658pqOj4/242AQxODgsTj99Rhw5fFQcffIp7msO/ys04KkBHDhjAMuqV4Avak8g9WhldAz/v7iEJGYjtF+Yn+HWW79ho9g4PsElKBVLYwnBdwdKUf7LoSNHH3H6cG+/c/F+AFhWwkJfRT2AoQ3fbADHx8Vx/m99fb0WBQ0Ao+0TOiKVKvA1AewwLl1+UwPwo48/xhCsqKq4LgBLH+9cA3gVzWNNXR3niSbEJ3H6kQ7AZh7wNMbE1i0Pp6am/iuuMaAGwbr09PDWALxo4RIG8NKly7nZBnz8ADCarEzHj+s7CVj1Yqj96l6H+wFfoQ0jGExqwZ/97GfF/fffz8FZdI/8urGxMWDLli1mZPSn9Z7esvGW559/ZjWyYIoLS8TLL78iXnjhC+Lo0afE1q3b2ewLDRQaKczPshWhAmDfaWnAqHFhE1uzBfh8ZdUrPYCxZ0XHxnMqlNR+8T5kABYCw7DHIgIaz3ERjl07f7BpYvNtRhrwA9n5+f8qK2HBBA1q4xfXrF3HrQkVAAfeOAD7Tg7gOB2AoQHjOfiA0fYJGzfDt4IBbJqt7EzQFw0BjJPZfAZwfHwizXWjBuCqWjMNabojLy/vTaxBzBECrzA/0HKXL3O3AzAeuy2n+XLzZE0YAMb8fJwAhvior8VhAdAFhD/3uc8xhKEV0/3yNw0NDY+Z6UmfznHo4JOxba2rf5dA2uaB/YfE2bPnxPPPfV48deyEqCivYvgpKUgrhb/aD1gJwLo+AAO+oez3DVUqX0WEifBItfYz7ZuIuk5IShbJqWkMX5iaYQ7f/cQ+sW5gUDQ2t3AtaCixgPKO3bs+MPyA5y68/UB2Xv6vEIRl04AVAPf0rqM/XEykT+ZIZQRaISBnGdqaLVc2aCMATysggxe7GoDFGrAijgBGqHe8A4BZA45GKHoPtyREP2AWUwN2APDlO/MLCcB+PuKRx2wAhnlESUOK5ZB9PYChGdkA7C7cPDwJrl4EVUWmC2CtHaH31ADOJgC3ttoADBM0ANzT0ysaG1tEjQngaY+qqqoKRGniWiOgSZkjL4atHYAXL9NaT0ITZjO0ah6eLJhSH1BpCFidTPYzvi9wP/E94sPmQgT/Pb5goXjgwQdZE4ZJGuZof3//D/MLC7IOP/mk2bbwUzReeeWVsM7O7p/ERMWJvr4+8fb5i+KVV14TL3z+C2JoeFRkZGSJ1LQMEUPaaFh4BBeL8rXTfn21QCwftX0h9jsGNUkgARcSFGyTYFVCQ8JEaChJWDhpvxEc4KX4fqPZ9xtPB4KkpFRuVJSVnStKSsvFGGm+hw4/KdpQHrOtXVSQBrx95y6xaXyz2Llr1xnDD/nWpQsE4LxfSR8wOkrABF1dCwD3M4Bh64YWi1Oy9CfJxWsE4BmLv3PSvgz3xiYtNWAZhIXvV8ZE0/tbowGYo6BNANuNK1feIQDnf58B/LjNB1xeWcUAhi8DJ0EPL2/eoAFfewATVLF5k6CHrDunInlOywds1A/YCMCwZuSoAEbd59RUBcAowAEANzW1iKrqWtMEPc0xODj4cHJy8i/91PQjJapdWauYWwlgqQXrAaxpr6rVyneKdWsIYHWupxIv9TCnRNh78z2GgyAOfQsWLBL33nuvuOuuu1gjRp/j5e7u1/Is+Z34jFu2bTW14flqMp6YuBVyPX9j8+bNt7zxxhtew8PDv09MTBKlJeXiwoUL4txb58VLL78inn3+Bd6/0jOzRVpqhoiOiuXSlCglCWuqPYDtU5Bg8ZOClCUIcoelBAcrgl7VYSER3PIQ6U2wDCPQC75faONJiSkCQWGZGdm0f+VxzMrOnbvZN409q7lplWgi5WHPnifE+Pg4/WznRsMP+8b5tx9kAC8xAvA6lwBGGsOcAdjPf9oARnNjVwA2o6DtxzuXL96ZX2D5PjbVR9gEDQBXsm8ClbBmA+DpBmFdF4Bj7QFcXV1nAngGo76+fjgkJOQa1iW0YJifYeEwAjAHY91kAMt7TIGwN2vCMD8/8MADbI6+7777OI/dw8vzt1GxMaczs7N8zFmeN8C9xRG6uudumQ2Mz549+9DIyMhfpKWliaqqanHxwjviva9/IF7/2hvi1de/xvm/aPGXnZsnkuH/RQnKoFDiR6BAn2CZgmTTfqcPYICX4RsawRKuwhc+ZsAXEdeJCLxKThPpaZkiOyuXAdzZ2SUOHTgiDh48zPErqOSH/Wvbth2CrgEAXG/4Yd9+5yIDeJGDBgwTdFdPH31QK+c6oVqVBDDAK0UPYH1S/2T+IsfXTaUBSxM0NmgAGA2+bQBuZwCjHSGJ6QPWjYuXzt+VX1jwfZgVH13wGPtkoQGXllfStSrlmwpmGTfVRDl/AVxrmqBntineRYfUf8S1B4AxlxqAF9kArA/G4mhoNTBKQth3Jj5gA8BOJjZXhg2+y909WZB7Dv81fMLIEWZT9KOPMITRwME/MPCf6eDtZc70zQevEYQdfzbTv71ly5azGRkZvBecO/eW+OD9bzKEv3r2nDh+8mlWIND/FxpwQlwS7SWR7L9FDBE0YJibDQtwBDoD2AbfMK4jrYE3fAUL/jZMz9B+AV8ooygGIrVftETMzy9g8/PJE09zYBg03xJrGT+3efMWBjBJrCsAP0QA/jeYoO19wI1idXcva8BwON9QAPtNzwRtBOC2DgC4VAI4x1watnHpnYsA8IdKecIFCoCrFQAjvewTBGCzEMcMR15e3jEZ3MQBVyqA9fDVB2MhGprnTRcodTMAzPeah+LmgPkc0dGA8OfuvUfcTfLAQw/xvewb4P+PdP9sr6ioMLXh+QViJ/hOF8L79+/PGRoa+jYyXWpqatjs/M1vflNcufIug/j0mWc5gBTWu+zcfA6+WhGxUoQQPAFgxBJBA3ZVglIP3+kAOIK135UMX0Q9a2lHBF9ov1kIvsq1iJKSMrFjxy5x4sQpMTgwzHuWfE6B8OY/Hjx4cJHhh37z4vmHcvLz/w1pSIBw+IqVrB3V1jeJzq5ekZtfxE5nbOJYnFgcXAXLIAhrcgD7Osl0AawPwpIARvAOumG0dXZoGnCR1WqaoPUm6HfeAYD/p6IBL+BKVtCA0R5LAXA035junl5c2xut7JZolbCW03MEVA+lFKUH4DsbAE8RhGUE4FidD7jR9AHPanR0dPiFR4T/yZdzgm3BdVyQY/EyOwjjeURDu+uq2ska0XMPYG8WT08vFg8VuBA3dw+le5O7cl/Jwxu04YUE4ocefkjce9994r777xePkEaMkpr0899GR0efp32hjja6u8yZnz8DvtypIPyX3/qrW7Zv327p6el5Nz/fci02Nk709q4lrfcD8f57H4jL71wRb791gVOPkBFRBusdARjBV1AgAEv4bOH/Zfh6G1e/8kerwaBgTlWSEhgSwuCV8EUeMXy+DF5ovsTClTrTM+AL7TctPVPz/QLA2KuQFnXkyFHR3NLK5ue+vn4uGDI6MkYAnvi+S1P8W5cuPJRNAF6spiGFhq3gzbm2vpEBnJNbwG/AS00dwALRpyGhoLqHh62zimsA+znJTDVgvQ8YXXTWrF0r2u0AXJxt3va2cfnyZTsAQ4Mtr6xmAMPKgbZe0ge8jAG8lAVmPohRLei5LsRhBGBYXOobm0T3ml7RQACurDEBPJsRn5j4V5w6SPMnQSsrYukhrAVjqfMpD9NzD2Cl6AfEdj95af8Xh3kItHZlX/HQion4cJT0Mg7IQooSgrNkqhJADCUgKSnp3baO9oRtO3fcZs7+xzc2TWxmuI5v2nTrli1bblXAu/nWrVu34rEGng0bNthB+K/++q9v37Fr51ar1XoNez32dRTXeP+9b4h3r75HGvAl8eabb4uvfOVV9rGWlVZwQFZeHlJR4xi+8NdC+3UFYH3vX6eUIwRdEXglfENU+AK8EPiWY7jgRiJnAiHnl9OOMrJEVqai/VryC+nA0Ceeeuok14BG9Su4b5/Yf5DrVQ8PjYotE9u+4vLiOZqg8SYYwA1N0wYwFo1+4d5oALMGrAG4U5RWlEsAZ5nLwQnAfz/vAZxtDGB0PEFx8yoTwLMaufl5PegNjLW2dMlyBi00YScAqylJch3ruyTdTABLCON/Yk/w47rW7myWRnoSAIwALZio0dABIKZ7/aPQiPDvxScmjNOekDE+MbEAQJgxVDZt4t9Zs2YNQHJLWVnZLY4AMdL4pvBt3nLk2NFbNqmv20xa4dbt26f93sY2bpjT6G+8X7wn/fuebtGTcYLu57/4hVufOnFCge/4+K0HDhy49dSpU+wLBog7OzvtAIzx2lfP3j4+sSW0pbX9cGV17U+hUcbGxIpVq1aJl176sniPtN53SOt9683znPP73HMvMHwrsW+VlIncnHyRnJQqIsIjNdMz4Ar/r0sABxrn/OrBqwcwwLsyMpr2pxgRp/p9jQCM94JcZPh9jx8/RTzqo32rmbszHTh0RGwanxAbN46LiYmt611eyPOXLz2clZv7/y9aspS7IUkA1xkAGCZMdEACeLFBSwDLzir6/qLOUZLXD2CYoKEtoTRltE4DRiUs1QdsAtiFBvwIaQ7wryGAwRaEFc0+4JsN4KysrKkA/LQ5mzMfnd1dd2fl5HwTvjGuB62CVkLY0RcsgaeH8GTiKrp5cvPzzACsdOVSWifKloa4f7Df4OeAMbTiRx55hKOm4SN++NFH6MD5uFi4eBHdg95/CAsN/VF0dPSbKSkp47R/1NE+krRuoN9j+66dDx47/tRtG1TYTgXjmfpGDf/W5k3zJoVqy5Ztc/JeNo5v0szMOKzg8XPPPXfbmTNnHtq4cWNQdXVNfUVF1V6rtfR8Tp7l5zFx8deCgsNEUlIap7q++srr4vz5i+LcG2+J118/K1577aviC1/4EsOrtraeIWeF3zc7l1OAoJ1C+9XDV/p/fXxcF91g6AaHMrihOesBHKb6e9nsTIoJco9j4feNT9QqXqWkZXDJyYzMbPb/WiyFXCwIRUF27d7L/mlwE5WwUHxjbMMmMT4+cW3njt0rXF68C1cuP5KZAwAvmRLA2GSVLkhTA9h5wboGsP9sAByn04BtpSjNICw7AF/SgrBQiEMBcCUDGBrwfAAwiqo4AhitxWB6RiW25lWtAPAz5mzOGsIrVkSs/B3Wm9SAXQEYsJuPAIbIwwH2C31fVtxT+laLDz/2qLjnvnvFZ+/+nLjn/vvEAw8/xIBGRDX+Dl6L945GECujo36TlJryYV6B5ZK1rPRMY2PjaDuN3t7eisHBweyhoaH4bdu2RWzfvj34iSeeCNyzZ48/fQ04ePCg36FDh/z279/nf+TIkUB6HEDaXyA9H3D48OEAPEePA+m5gF27dgXRz4P2798fhL+x/9DBoAOHDgaQ+B2k1x6i1z755JMBx44dg/iT+NH3Pk899ZQ3/R2v48ePe9NzPkefOub7pCJ+pEX7Qo4+9RS97oT38eMnvY4dO+Fx7Nhxz2PHnqKvxzyOHj3qhb9DGqn3M88843HqmdPuJG6nTp9efvL008tOnzmz5PTTZ5Y89+wLS774xRcXkSx8+csvL3j11VcXvP766wtee+01PF74yiuvLvzKV15dRLKYZMlLL7285LnPv+D2zHPPej3z7Bm/YyeOh+7Z90TC2NhYztq1axtI691YW1v7XH5+/t9lZmb+Gus5KSmZc/sBQHdPX4JdlBif2C5eff0N8db5d8RXXz8nXn31rPjSl15mczO9J9HW1iEKC4tFWVmFKKa9Koe0TcAXGirycwFR7l7kr+T+Mnih/Xr7OsEXIuErAQyAg3Wh4Su0PF+OdibNl83O9H4hKLghNV+GL4E3KyeP/b9VVTVi16494tSp06J/YJj2rGY2P+87cEiMbdzEB4gNGzb9cM+eJz43mQb8aGZOzr8vXAwAL+Y3xEFYAPDqNfSPLFwxCQFYCI5YrrYhXIpAneVKvVkZiDWdRasXRxPXTAAcQ89B5W/vXM0FuUvKygkqRXmzOZX+uY53Ll+8y1IEAPvpNGAlD1gPYJimMZdL0LKOZOkyRWQ7Qq0lIQfNeDoJgndYdC0JPacZhIW5xWmytbWdAFwvkPuHUyeCr3p6+0gDbhWVtXWmBnwdIz0t82VoCmyKRtoR3QdGEAacsJ4dfcHTAbBTlLOXroWlKp4GAJaBWCwIvnJHeUw6zLm5c60BGRCI9ya1Ybw33EfYI9BXmGv2kuB9QClAlPRDpBHfhzzie+4Wd9+NTkv3ifvuu1/cf/8D4uGHHxEPPfqYeHzhQrGQoA33m9JW1ZuvEVqkBgQEioDAQNLUQq4FBAZ9FBwS8hE9/k/6qkooS0hY2H+GhIb+CULfk4T8KSg4+D8Dg4Lx9U/0u3/yDwikr6rQc4HBwX/0Dwr6YwBJIL4PCiIJ/mMgvieh1/+R/s4f6PEf6PdJAv8QgMcswX/A7/rjOfoZQQjye5LfsQTZye9DQsN+Hxwa+vugkBAS/vo7+p+/o/f6m5DQ8N8QjOhr2K/p639AwsIj/iM0LPzfIWHh4f8RFobvI+j5Ff8RHhH5a5LfhK+I/G14ZOTvV6xc+cfIqKj/pMfXVpCEYU1Hx4hIAlnEikgu4RiEZgYEPJiaa0ibHd+8VTz9zHPiK69+VXz5K6+Jl15+Vbz8ZZKXXhFn6PntpDmiiAX8vRBrcanII/gmIeKZtFNoriHBNtMzKl/5+KJKox8Lz59/oGZ61gMY4JXarwSwHr7YD1HUQ8IXgpxfwBclL5H2BADn5lkYwB3tqwUdgFhwYICpHPvYvv0HOfp546Zx+jw7RiddnG9duvBYRnb2f0D7fXzhIn5DaEFYhyjozh6RTQBGGLYnbaDQhqAVIWBDpqpIv5ErAE+WjK8H8Ux8wImJiRyVBg2pnT60AmBE9hZPmQd8vVVaPknj0jsXCMCFH6KM6KOPKz5gwFdWwpJpSIiC1gfoaOlIsha0TlgjdhQHjVimmEwnDQk3OZLZcQMjgR2l3eLjEjmXDiboxpZVorKu7rSJ0dkP2siyaOO5ho0HjRkAPsfuSIoWvIQh5+gLno2/F8CVqWtaCpsGXWPR7ic3L47K1u8zALAUvVkaewX2CewXcGegVi9aHUoLHe5Z/C1U17rvvgfEvffcz1/vIbn/wYfYZP3AQw8TtBexBRC1EKQgJkYvRs/LCoJTCf62a1nMey8Ej+Xzrn7f1fuT7wd1/fUi43umEuV36VovV8rQKqJ8rzxHez8dkDy9fdhqhq/wsyqpa348x7L4BSKLoTHCkrVj125xgrTE5174gp08+/zn+evz9BUVo1rosA3oQuOF9osAJ/hbsUfA5yuLZEj4Kjm/UmzpR1rgFQdaqalGQSH8u0gv4upWoc7wBef08IXGnUwHB9ntSAIY8MV73LZ1B+f+PrF3v1jV0sblc0eG14sd23eJ9es3iImJLb/atWvXo5MD+KIxgFkDNgAwFsdcA1iarScDsGxHCA1YD+CO1d0agItLrGYhDjsAX2QA+/r7EYAf5wUC8zMAXFBUPG8BjG5ILU2tNgCbGvB1jcHB4btSU9M/hOaAjUtZt57OWjAX7bBpmZjD+QhgPYix/+A9YM/gewrtS5MSuXgQHqN7DTZcuXFLXyHKXvJ9T5BRGtHYoCatgRKOEpCA9GMLFvJh9pHHFFEePz6lPPyoTRy/l885vl75H/I5x/+pfIW2by8L1fepl4UGrzP+Xf0hwAb6pXyNZJ42IMtaJYENhZsQoJRDWiFclwAuGhBs2baDTbGHnzwqjh0/KU6dfobkDGm/z4pnnn2eHz957Cn2lUJrRIAVi7WMfatI84HWi0AomJ2l9oo5DAwI1szONgDbRBbcQJ5vcKia3xtin2Ikc3z18I1xgG8KCm4QfPXaLyQfjRdI8Tt27DgDeHh4VLQ0t4rKimqxb98BMb5pgjVg0n7PT7k437x4/lEFwItVAK9QNGAXAMbC0HfMmSsASy14KgDDXwgAIzKtt69fdHb16AKLSsw0JDsAv31XfmH+hyii8pgaBY2DSkVVtZ0G7OYx/wDc1NSiB7AZBX2do3VVezltZn/CBoaNC8DDWmYIy4hoArArLXiqspI3AsASwgqIl2k+XOnvxfuFIBAL3/P95+XBRYOgCccnJYjUjHSRk53HFYuQvoLIVXzPfjx8n2/hsobo+oYOYXrBGkFVQOWrTVAIQgr2SnyFCwxrS4q1tEz7mePrZyelDDj8fxye0SY2v6CYCyXZSyF/LiNB8Qp8bkgmXYOMLEfJpefh48zVXZ9CroZYUFhCn6tKVFbVcaoNQNtC4OzqWcNN6AeHR8To2AZOvdmxa484cOiwOPrUca5cdfLpZ0gDflocOnKUW/MNjawXjc2reN+2lpazmbmQPgsqSsEdJcEbHrZCMTnr4Cs1XykALvYwfcGNAA2+uiArfXENNdUIAJYlJgFfrnQlNV+10UKaDLxSOx7hfqkjTfcAHS5O0yFi79592t6FWtD79x9k7XfTxs0oQ1kxHQA/bGiCbnBtgr4RAJZasKtCHOgHORWAraWl1xUF/efmI0YQlqXI8n30XMXp9hMDYJpbmKNg4Wha1QoTtAng6xwTE1vvbG/vfI+0gGvYfOCHlVXtNC1YBbDeFyzncT4DWA9hNjt7eagBgN4CaVjYeHFPYYOHhlVdXcsAAEBQynZVWzvHGuB7PG5t7xRtHZ0cAIh9EBH5UhBog9+Vgt9zfG4ywetdCX4OsOlfqzzXTGL/PiB4b3X1zfaC5wiQeqmtb+DgIIh8Do+rauwFxZfk/8f/RjpN86p2ui6dYhVJO/Ggu6eP1yWgOzA0LEbWjxF0tzBY9zyxj8F7+Mlj4sjRpxi4MD/jdbBU4n0o+3S5Bl/sQzgYZaRnMXjhgwUgOUo5WDEdyxQiCV9YMBwBrC81KQtr6EUPXi3PlzRfWWRDCvYjNFqA9svwTc/UNN+cvHyG8OjomHjh+S+IUydOi761/Wx+hhb/+c9/kVOSoP3Sevv1ju27HplyYcIHnJ6d/RsJYARh4aIYAdhdg+9yVSSA3ecEwD7qBo1Ug9DQUBuA4+PplGS1AzBCw3vX9YvV3QTgSgJwBU6eZaYGrBtXrrxzV0FxAQHYnzVgbIo4qbsCMBpyQKTvSB+EpQVjTSleapWj6QM4JztXtNNGWE8LND09gyMPm3UArqqrNwE8B2Pb1h0hubn5P0ebNWxmbjApEvAQULkIWrAKM6kF6yOi7SqbOYphqUkvW+CeTpzB66WriqXeQ/S+AGGIGwdkeWgAhrgCMGTBooViweJFYqkbAqvced/y9fHjoKqwsHDa4GNIu0kRGZlZIo+0mXLaN2pq62hvaSTItIm29g7R0blarO7qJtj0cCCgo/SutZeenrWie42zGP3uZIKgUinT+x36H2v66H2u1aSrp5eVktlIx2rbY+yr0G7x9/izrOnj5jxr+wbYxAxZS/tvX/+AWDcwxEDG+1b+fzdBu40PDtV0bQFbBH8qbsIyYSUpLLRyMBNSegA8RB6jrCQHRwWHicCgUJaAwBDh549gq0DaP5Q0Ix9fPw6+8pMiK10FKpWuglljDieGRIhQaL+o6wwAr1DMzpFqcwXN7Jxgk3jp90XgFQGYU45y8oiDeXS/FIjKqhpx+PBRrsyFCOjKyho2P2+Z2E5a8RGxceOE2LRp8zXSfjdNa1ESgB9Pz8r6rR7AMG8YAtjd3W4h6E1VswGwUxNvP9cAdvQBJyQlibX962jCu0V5VSUX4ygpNwGsH1evXr6rkAEME/TjrBWUVJQZAhhBFjIYQwJYS0OaRNtlsfu53GSnB2DMLeYUAMb8ogg70pBw+tYAXF9v+oDnaPT09Bym9fVfIQQjWYMZwTUchKMDmmNEtB1cvR1EV9t5cnEFYMce057a/WTThG1pSUYAlrJwiU0WLYVGrOxReN+4/7C3wLqGPuPIpkhJSeHIexzscR+i3zhqERcWFvKewybSUnvzcjniKEjQ7xWCx6UGglgLRyl18VpXov+/jiLfm5GpWgpM6NJkLQXP4Su0OZjeIfJ7veh/pv9d/B/9+9C/T/370TRc9e/BfIsAJpiZOdiS1nnUyhg7H73UdH39g1l8/IKEt0+AIg4lJrF3IQfYscCGPtJZar3wVcPfKxsroLazZnZOSHSqdgWzMyQTUc+5+aylF1iKxDo6gKA4CMzPfb2kAHZ2czrSCdKGN49vExvHJujrlv+7ZcuWu6YL4AUE4N/Za8BWBnDHPAEwFooEsIyCng2AP21pSO9+/cpdxaVFH8IMJ5sxKACumtcAhnsB5kC4GJrpqwnguRs7d+4MWLNmzT8HhYRdg+YgmyAsYRfEEjst2LEwh0wvupkA1ucG6wOyJJT1AJYiNXpZrwCuLri5sMesXLmSYYz7EDDG/QcYY5/Jy8uzgw9ABkEELATmbOSpojyihKFeJoPmdGUqn7CErBRH2NpLEYsEK3zf9tAtUMFrL/qfG/+sQPuq+JrzNF8zgpcQRYw0pMTkFM5wiImOE5Erohi80rerwddfKawB8Pr4BjJ4vbz9FfGxARj7FgSvdyywgb+rdTJSS0pK+Ep/L4CrmZ1V+OI9ypQjIwCj5++hg0fEF7/wIkc6w+wMGRgYEocPHRXjm7aKDWObEYQ1/e5tb106v1AB8GInALd3dHMhjskALBfpdCMm5wzAKUmif7BfdK/p4Q4/5ZUVgLBZiMMOwFcB4O8DwGjlBp9YWUUFm4RkJSycJG8mgDGX2Og6Ozt5fjMzM3kxtLZ3sFmrhb5WNzSYaUhzOOh0HtXQ1Px/4SvzDwzi1BKIBuBFS8WiRfbg0gdl2YqrzC2AjV6ngVgt0jEVgKH1suhgrDerS6XBsXAQgCzziZFbHBkZqVRqi4tXN+wkdnuhID8CdFhQHQnmSnXjRqUkvaRlZF63OP5Ne0nn/6sXQEQveL82SZ5U8BmNBBYpyGQ/xzWCRMfG8b6C9B4IYopCw5VAKEQkM2yDQ7SAKhYU01Cj06VoWq9e1ApX7PMNVNOM1PQiCV89gLmqVWS0ZnIGfKH5KtC1gVc2WcA11cOX/b4EX6REVVXWcIQztF+kHTU3rxJtrUrcyqmTp8WWLdtk4Y0/EoD9pr0Yz51/e2F6dvbvFqqlKAFgpRJWM22CXdPWgKebMziXGnD/4IDo6VUAXKFowaYGrBtff+/qXdYy6/cDCMDwjUkAy1KUOBHipsbmezMADM3DCMDYDBAEs25gULTSVwKw6QOe47F7776dK6Kir2G9c5EMbx/NvLto4RINwICbvt67h0Ols48bwHox0oqNACzh7Lh3SRO7NE8bBYM61gsO1UXSyrrBkVouaYydYN+8XnH8m/YSrWl2UhTwrdQEAJSC9z6ZONZFluLYsMDVa5TOQqGce2trdq90HkJwlJ9aNlIrH6kGUskSknqR0JVaMDRifbBVQJB9fi+DNyRCMzvLuYGJG4LrhcOUXcCVWuUqSc31lfCF1g4tHto8UqJg4RgaHBEvfunL4ktfeok7HaEEJeB7/PhJ7oSEvr8Izhofn/jGjBbi1956cxE04EWLl2gAlkFYiAbMzsnnN+/hbR+EtVRtW4fnsOl6e+tbDqrw9fHRqiAZAhjPq6+bNAgLALZaRUNjo8ilzToxKYkBPDA0yD2BK2sAYNLsyk0NWD/ee/9dAnDJhyhMsGDRIk6YdwVgzOViOoQt5pw/pRKWEYAdg7LcdeZCCWAFws4AlhsbtAwJYMwj5rRzNQG4qZFOnVkM4PaO1XTAGmYA1zY0mCboOR679jyxrHN11z95efteQwALV0JT533RoiWaLFmyVAOWZh5Wo5y11oJeXnbBVJPLDAEsq2TpDnyTARifYfFS5T4GhBep8JV5w5r2LNtuopofqm95eNpF8csDo59/gCIBgZrGhjxUSFBgiAgOCmWRbe30Aj+7s0RMQ2yvV/JYXYjB/wSUAnUSEByia8EXPKlolaMCdaIv6RjoQhzKPkrzsP57H3+lWAaqVsnqVfbAdShVjAhnrdAG/ga05EA12IrmIMjWyzckVMnxDdP18F2Bg9FKNFSIFVHRcWq0s70Wz719CbwKfDMVrReNFljzzeMgsSJiYUtLG9d7BoAPH36Szc7QgNH7F0CGORppR+NK84X2GS3E18+dXZaelf172YwBJyUJ4FVtHWzHZwAjcV2XAyz7i+I5BcC+touparReUwHYoCKWIYCTErjZAkLxc/Pz6cSSLBKSk8Tg8LBYs7ZXVNVUM4DLy8vNfsC68cEH7xGAy/5eAfAS9qHomzEAwHhumRplusRhszICsJuHsxilJukBLCEMAMu5BYBRuQjzmGvJEx1dq3l+M7KzeGF0rO6i+R3lUqN1DY2mCfoGjL1799at6xv4nb9/4DVoEm4enlolJLaG6CpkyXuCI5Qxvx62spL2pSVnKl7T0pQNa5C7uRkIPb/cPlXSEb4MYK26k63qk4S5/FsMY1QOw2f1tH1WreawHhgGBSEkiPTiCCtXYvS7TuIXYJcTy9qkwfvQV4m6WQIWwMqCIh6uRP96u8IaUutVS0rqy0rKcpKyqpXe+qA3OUOkC0FKklblKpO13nS1yQLaDMLvi6Cr9rZO1nBffPHLDOGurh4ulQnzM+C7f99Bhi9yf0kLPkdy54wW4WtvfG1pWlbm7xYTUFH1JCw8UmvGgECYzOxcNnXcTADHOQE4hTfuodER0dvXRwCuYRO0CWD78Y1vvP/ZknIbgHFjy2YMADBuWNz48w3AMAshFQIJ+yg1agL4xowSa8lnDh068mJFRdVHAAv8wdINwRBevIzN0fKe4Mhoel6ZXwWMNxPARlqxDNqSJXP1OcTTBbBe5N/jtCjt3rb/7CxTAMUILK5lmsDUNSCQYgw3BX7zQWYLYM7v1QVbSXOz5hZQi2pIX6+9v1eJcgZ0pclZih6+sswkwAsAI9AOft9XXnmNG0Qg5xcARneml158mSOhAV/4fsfGNv77+KaJx2e8CAHg1MyM38qapjhJcD/g+kYdgG+MBmzUlEFfiAOBENikYXK2lpaKhuYmkVdgEclpqbxxj46tZwBXqkFYFRUVZilKZwD/L38G8GINwErdbCUIy2aCngTAum5IswWw9K3JNBDMLTohJaYkizyLRXR2d4mmlhaRmZPNiwT5hMOjYwzihsYmE8A3aAwPjd63Z88T30xNSf8vT2/fa6jxu2Spu1i8VM0L1wp0LNPWvITRxwlgI5+yIYhVYNqD2L6rEn+v1Tp2nzGAHeMduKiJgSj73w0Ubx/7Q4CX+pzD65TazdMRb6fiKdcj0wWwLbXI385yIE3jSnENBb4SvDLKWcJX74OXAJZ+XmlulilGUvQlJsE56fNF0BXg29vbxxHPKLAxMbGV4dvY0MxaL3oV7969l4tujI6MIfjq8KwW4OvnzhKAM3+LoBsJYK4FbQfg6JsK4AQVwI0tCoBTMtJYC2YA9/epJmjk5VWYGrADgEsryn/w/9r78uiorjvNWCjpmOlJpx2MMfsuQCDEvoNA+y5VlaRSlUr7LiFAEkK7VJIQAoNtdoyXgFeMPdhgDDbBGC+xE5K4k4zjJI7jk3bS+WN6TmY6STs9p9vc+X2/++6rV1WvhNhssOud8516ql11373f/W3fT1nAuLjNCFgKcdw6BIzJYSRgsoAfC47mTUzIGtgR8+ij3/2MFq3LWAQnTp5OJDzRRyHLQ8CwKtU4X78b+toJ2ByG2LGuXe9xLStL+YYQ8BU8QzeSzMxgpiw22eR5Zt8tEL4IAlZlRcr1PlMjXZXEpWK9OvlGLvDSc/ZNelPJVop4VX2vcjkrqExn1WIwSSPf9PRMdjPv23tAPP3UMZaYBPmi3AiJV98795rYs3sfBDdAvKK1pf1yV5d76rUS8Ni1MTFMwCoJi9sRuvJ9CHianw40wIv0lKlMtlAoYcwIkwibridZmcGogBUGAp5pTsCriYAtNhst0EW8WK9dpwi4ldVY7A4ni0sELWDv4/WLrw23ZFk/VElYuNBt2apzlIUvXkwALkNC8goIeNxY7gksCRhJVlPlRMcCq8kXDgVTjKpJtAGbrml9G8cWGt8Yx2TaVFXVEgGXFNNESNAJGDJ3mgUcJOCbeJSXV4YMbNu+scvt/jRspnT5sTjHmPFyno8br/cM9tp4TxzMCr7eJCxvmKlqBVLgYujXItS+JnIbVY7tot8w9xweKqZIaKphRkzipESJG0lwkwNgqM/ze91Qvx/9bpOm+mDKEL+ziUVtfMyMgI2iGsZEL08G9VxDQpumakWkO0/JSprEfD11vt4xX+9s51g/8oVISIpGvujE9sADu8Wzx55jrec6qIDReoS6b9qocs9ikC+ynmEBEwkfu+bJd+rsmTFEwH8dO04SMP5RLM7QClUEDPOeB8KEgCfgYp46RS6yM2YwlDVrTO33LTnyLT/i1w5CwDYi4GKykJKTk1m5Bj8mxL8hhZbrdImcXCfc0MEsaMPx7rvfJwK2/GbWnHCNgOGCztIJGBczJoWsA5YlHGPGj+VMUtbUVRauYQKZWzEmloihDzBvzgzeDdRZQgABBLxmXRRd+GlEuLWiqLREJCRJAq5ZX0fj285yeAVFxUEC/jySsnbeV9fY1HQZbr9pYTN54QbpKo8XmjYoAkai0+AkPPU6ypD8YbbomxFwIF1qgPXMJ0uYxpI1+UsjrsZ6vJEE7OtanjJEl3Egq3ho320ql5h5Y+o1WbvS+2nuYvbSbza0DpyluZqVlrOK7wKRhu5F8w1SksZ4r6pFNrqdlbiGVLfyEC8aTqDUSJYbJemKXw5Hntj94F4m2T179omG+s2ivr5ROIljEAu+ePFN1ntG0hUImIj4F/T3qGuedKdfOTuaCdhgAV89AU/+Agm4kb9rkID9jwsXzoOAfxseMVsnYGuWRyIuEAHjfMLkifqCcTMJOGrdWpGSnsaCKsWlpTQZEmmyRLPWbUtbO1vChUUlQQL+HA53b0/Ijl073+vu6eXseCyUcK+ChLlpw5jxfq7oiVoZ4q1MwOo65AYRRCogYtMY8hBdyzfbdTt5qklsd6q/O9doZV6tW9oUU28kAYf5yUYGygIH+RrdzYp82dpd4CFeBdU+UBGvIl8plrJGvzVmOhvjvaztrJNvMlm/qUy+CL2ilAgZzxDXaGxsEvWbGtnyRfejn//sfRbigNULtLd1/tnt7p10XZMOQhxRXhbw50fA6vkg3rBZM8UMVfxuUEoCAa+NikKGsygpKQlIwHbauQSVsHwI+PXzw63Z1o9mz53DggT4zS1ZUsoO7dZwcSsXNLJB4XoGfAnYa3JdJwGrGmAlQ2lGwFCkgQ60gYCPBEfz8zl6+npX9A9s/1NVzXoxdVoYKxShd/CE8TKjGLdGEoYl7BsLlrh5BKyuxUFFfozdmvTr0EMwpolc10DANyIu6kdeQyTgG/3aKdOmaSpnHqUz0+QvLivyhsfClQib4d+pSAloeBNuhJ/Ih4d4F/sQr3eSlVTeWuFFuEZ3MzbyUlzDaPlK0pXEm8KWLwwScAg8bmiy8NBDD7N1iySs/PxCTsC69MMfswUMgua4bzO7nnuue8K9fO6Ve9ZER/8FpQeQosQPACnKW4mAo0wIGC4FLNAQa0DJVJCA/Y+Lb1zwImCMEZLZsMHCjg8X+mAEbLpg3GACXhu9TqRlZrCgSml5KZeZgYChA93a3kH316Ez0tHgaH5+R33j5rkDO3Z+ChECkBDKP5BkCeI19gTXSXjiZP+ynFuSgA0wtZYDE5eZtXm1xDq08hyZyXyt5UWmBHyF8h+vz/b7raZfU3mVl8WrtQlUiVW+yVW+SmNGd7MvAZuVGJmRr5KWVMpWvuSrWgtiLUSTjNb2TvHk089w0lVba4fYULdJ1FbXcfOFX/zil+LcufNccoTHQM6E35L1+63rnmzohrRmHRHwOG8CRlzVQ8BLmICRjADlGJ2AJ5gTcJgG/hskHBbmSczygrZjmkkDRovzjPBwPwJGpiysJLQNKy4tEUm8QJsTsC1IwN4EfPHCnUTAH8+GC3rMaN7Rop7am4ClC3rCRKmENFZTCGJ1IMPCopc0KEH+K8C4e+bNFsILs8PFHBDwAhpbCOCvXEkEHM3fB63V0JsVSXaYOBs2NfCkwP1FJaVBC/hzPrq6e2p6+7aKxMQkXsRhCUOQgjOgtQQn1Ruc3dA+seDALQp9k4QCJWv5lBwZYp+DEbCpHK4OIwEHICpf6KU80/RYslnCER73helnBCwrMhCcpgzli6l+CLsKzBgCjERs8t28uhF5x3RngGwVZvkraIF8Z3kRr0fRy0i8inxlnHeJBmn5QmfaV5vbN9HKY/16mip4yDdFI98Utn7T0jO5vSDWmSNHnxTHjh0XA9t2cL3v5s1bRGFhsXj77XfFpUs/ETt3PSBaiW+2EPm2tLb9jsh4+g2ZaC+9enZUVHT0X40WMDpqILMYDamj6csrCxhdU2ApGYvYzZKwzDDDBObF1rN9+sUuF1FkJUHpqrhMWUjSr48fDs2e0ZwaBJyTkxPMgvaOAd9pybL+TsWAsXhkWDI5/gsCnjt/gR4DhisRFo3RqlEEbJyEfp1wAoBLzwwxfng4kI09J5IIeOEC2sXK8jJMErjE4XIuK6/kXSkIGKGFto4ujgUXlZR9Nzian//R3d3duXPnTlFaWsrXA7rVQBGKr41JU9gy49K0iVpClldtrHky1FBilqZWsYnVaE7AM0xgplEf5qdoZUZKqpzS23tnJoxh4uEz+y5XFN+YOUSxDkM/3BlXUsK6TsyUMIvfQrwFMLYDVJjlk81sZukaCTeQq1lBCmr4E64RRnUr7mbE9b1Gy1e6nbHpd+UVcGz3+PHnxcOHH2XrFglX62s3MPleuHBRXHj9oujr72euQciztb3jUzL8lt2wSXbyzOl7oqJj/ooaYBDwnMh5/AWzaWeAukwskFcm4Mk3hIBld4vZXmL9HgLOYQKWMULpXsACDQKWjZ9dwm63B+uAvQj4wvBMq/V3ID50Q0LySVqG6gea9sUT8JrVPFEUAZcGCfiWO1pbWwfo4IQUkC9bwiBOzeIFgYF0dQKedHsRsJcesalr1Ru4jk1lIXG/D9BwwBdXkp+8kpSll6yl8X1vMAEPVT5TuZaNxAvBDIbWxMGsmYOxSYRZrNc3wzlQrDeQtKTezSgpiZOsJAkn6W5nxH0H+neIEydOckMFkG9lRTU3XSguKmW3M5Kudu/Zx55WaBIgJNbR5b6xuvQvvvzSKCRhIQELgEsAXzIrJ5ctYBAwdijQiTUjYCzqmFhYaM0uQoWhEjDIV0kV6k2ziYAhtlFSXirLVNat5R9aEvAWIuBimQmdkxN0QRsJ+LXXh2dYQMDhTMAYr9QMT/PtiHnzByVg5e6bOt2o6TptSPCN8c8InyXgCo+IjBSRcEFD4SxqDU8UEDBivmWVVbz5MyHgYBb0F0vCW/v6+kRVVRU3W4Emr3JJ4zoJC5Mt5ECeSpjHtyHHVK15w9CShvwJ3Cxeau56HhoBq8fwvRV5mZPRDP/17CYSsJH0roaA9fefET40HekhYCia1YEIGN2JzDooGcuKfAlYuZt9M5w98V4PAZtZvt4u50SGJN4UqXKVls5rDTqt7d67Txx/9nluroCMZli+yHiGAMfrF94Q77//Abukm1vaWY9gS0sbEXHHxU53z+gbOrlgAa+NiWUChhWMDhtYnCHa/0UTMMtQrlpFP2q0yM1zagScyISMRbq9s1s0Nm0hS70Eakkg4Pjgcmkk4IvD0zMzPwH5jRx1D9f2pmakDZmAPYudv6ttaAQc5vGAQON7Dgh4LhPwkmVLxeq1UTxZMq2SgMuDBHzLHo2NjVFExB+jFRv636q4MKxIzoSma0i1lmNpRq27kDcJ334EbLqemZFV+Cw/6P1uDTCSlhHGRKWZhs5EZs9VQN0swgLcyF57/5lDbPYwVGI1QiVQGaESqVRLQG4LONej0+xv7S7yQyCr17t14CrTRCuzLGdVXqRqfFWZEUKVPX394rtHH+eEq+3b7+OORk1NzaK4uJTVrt566/vi0qUfk1V8WHR2dIvm5jbOjiau2b13/8GQGz6xiIARA/53ZQGjBRa+sMWWQ8RWTv+YigFP1iTbAhPwjFn+F+Ggu0bDTkvX+9R2TRgYDAJ+8OjoaOFwODgWhX7A69YZCbiZNwoyDuwIErDhOP/6BSJgyyf4fUeOHMVjlkwXYkpGpiTgSA8BQ/lI9QEex8l1k3XXszHZwrvDyZWF1Y11gLzBmhvJExEJFZhAZgS8LiZGbGpEFnQb93suKgkKcdwKR319/dKGhsbPIEKQlprB1i5bwkSaWBsgDIG2fViYkcBk7BXOMM3GnW6StWz2PO/NHcMkjmu+0R88JAaFNuB6uhddETrBhpvAm9xU/9xAZKuTrpGw9c8y2QzMCr/pBOzrajb2GR6MgH3res2aKKhMZ2UBqyQrJSfJXYwSfGO9EiBehNzynPnc1QhNFB577AiT64YNm5h8IS8JC/ijjz4WP//5+1yGpIQ2WlvbRGdn5wm32/2NmzKpTp19efSaddGfGgkYXzzTkiUKi8qGTMCwdniwZxvgdRH4DPJM/2JsY0o63BLIdsNuJ4YWZBAwypDQvH3t2rVeBFxcWsaddJyuvCABG47vXbgwPC0j45MZRIIgYFi2ioATh0TAYSYlBt7ZjwETRHwWH0m+83gSYsJhMmHnioljsWUFCfg2ORrqG6to4foUCkE2WzYTMHq7IlzhuW5mcM9W5HPA2hyMgKcFyFoeLDN3sCSnm0LA4dcPD5HONoE3qXn18NX+DjdJcgqfbdbrdzZXG3hj9hV7ATPCjX9H+EHV7Rr7DxszmQMlWaGmV0G6m5d4ZTj7CmrIeK+RgL0Tr5SwhrJ6jYpWSlgDLueklFRW/ausrhEPPriH+/mChNG9CO5mZDrnuwrFffftEv/03s/Ee+/9lBOyurt6mHzxvO5u9+Pbt2//5k2bUJCiNBIwflT8M/CVX5mAJ2kEPEVe1ES6xp2dFwlfYZcld1OelHR8JnZBbCXRgux0OtkCTkGZSlSUDwGXcyKWqyA/SMCG49XvnRuenJb6e5SEjRw5kgk4KS39KizgML+kjCup2viOrafofq7u2cBud+XqNbxzxbWGSeJLwBvr67nZBgQ6iICDSVi30FFTs37Z+vUb/q2qsoablXO8d9p0vjbGTZjE7QyxKQcBI5wEkjO6oK9EwNMNHhSPR2VoWcY3g4AHcwNfLRCG8UdEQCgLc/acCNNMY//XmH3GnEE/Y6gIZO36WrxGy1cpWZm5m83UrLDmSwL2kK+vqpVRxxlZzmYEzI0VMiyio6tbPPPscxzv7evr5xKjLU0tHPfNzrazstU//+734kc/+gkTNItsoMMREXBnZ/dHfb39d97UySQt4HWfIgMawK4K/1hGpo1d0NGxiToByxiwJGK1SE8ylCCBdDHgM7Vd1+wIpe0527B7Mt9JGXdNGDQMEmq88IODgPPy8tgC9ifgLUzAhcWlsIKDBGw4Tp89MzwpJeUTLFZ3j9AImC7M5PQMkUC/IzLe/QlY21hBXlAjYOmhGGTnrHbpBvF0z854nqFn52KtW8lKVqmRtXnmBFy3aaNoam4WVbU1orA0SMC32kHkG1NTvf63ZWUVItfh5JCC2rRNxjVF52h+AGJD6zjkdiBEBe+Jp8RnBpPtYARsVuajE6mReFVT+iESsCJdiMMoDMUNG5hYh0pic0ww1wcmBBwx15NdrMH42I0mYP/vNDdgRvNQiNdT17vUz+o1xno9LQRXeWU6+5Kv0nKWZUaSdJXlC+JFWLJ/YId46plj4pHHjoitW7dxhjOIFY0VQL4PHXpY/OL9X7LK1dEjT7DiFaxeoKen75f09+KbPpE4Czo6+t9BviNH3csWixkBw8o1ErBapFFyAvczSFfGcMnSmRfJ2a58O1+e+6akmw2iUfdTxQi5lisuTrhcLraAExISZAw4WhIwhDhQvlJUUoayqbjg0mjYXJ1+aXhSason6Eo1YsTd0gUN0fEMScCziSAHI2AsfFiIVGweMG6ajJsnXxjjPsr1pMgXEwrjmpScxgXxHgKulgQc6yHgaibgkiAB34JHdXXtN4iA+wqLSi4XFBXzOOKaGT12rBSsmCxJGIlVrO8+T14X2Jih69I0rXuarzU6Y6bR46JCHiZWbNgsf9wEAr4R1uPVEbAJ6WFTOwgBG8nb//0jBv2MoSKQ1es9zxeZZjUbY7xm5Otr7arevcrdrFStPB2MEr30nGFYoCMekjYf2L1HHDv+vDj6xFPC3buVvaQoo4OqFYh3+8B9nOUM8n3p1Mti5477WWISHY6IfC93d/UMEPl+/XOZRETAo6NiYtgCvvueUVxUDdcgAtco78E/rfoBc8/MSR4iZi1Uzf0sM1wjxdz55gNktktCprPCggULWKBfDRgGQxEwfmxkOSPWix2P8v9DNF4RMCxgspCDFrDRAj59+r+lpqT/HhbCiLs8FjASE7BTBHl6S1FO8IQWDAQ8y+BCxqYKY2yE3psT8V3sdHkCwouxWMeipUs08l3D4wfrF98Doi9QowEBV9XUMgFHx8axEhZq76pot1pcUR6UoryFj+Li4sNFRUXspUI3GYz/qFGj+XrCegLLGNcV1JzgNlUVDuyenjXLu8ZWk6TVs3pNal0HhQ+Zz5oVIBtZhca8wmbmVu3VkNO1wJhBDEREmBgrEYM/70YQ7FCtXePm2juxyl9Mw1c+0tfdbEyy8q3nxTqhAE5SkpKyvjdFu5Xk66Brb2DHTvH0sePixIkXuZlCS3ObTLTa3My6zshZgJ7zJ5/8Qfzo0k8ErY9k6faIrq4uJFqJtrY2nJ+g8zs+t8mj9QP+Gwh4xEgQ8Bz+R5NT01jcAv1aQcCwlDCRWLZQI2HpppwqNZxR4zkPGa7eXSykO3mJWLDYEHjXgvBQulLAhITohurlqILtctcTz98FGwL86Erns7O7R2xq2Mx1XRoBB5WwfAk4Nf0PKLUY8Z2RrOWLzQwuWFzAcEErAoblCxgJGO5nY3IcxhIlRBDSkFjIRLt40VIJyMUtXsZYvGwpjeUyxrKVK8SK1Su1soFYJl9cX8gzgLsIqmvYucIChkWMMQchb97SIiqJlF3FxU8FR/PWPYh8hzudzjoi4D/CwrDThiqW5inWBZQ2ooQRLmeOFU+WJUMgYd5wE7BxR8hqJnJG6DUzZ4XrROmV9asR8qyZswPDYNEC4eHhftnDgCJdfG6gWOzVkKuZF2ioUGU7CnNNnjP3Cs+7ng3AUP4f37aAvnFdo8VrJN5ALQO9CXi1qaCGIl8kayryhQGG9QMJVtjAwzDDRn3PvgPi8SefFocfeZTbBSKrWXUzys8rFDXV68W77/xQfPjhR+LNN9/meO/27dt18u3u7v4zYQf9/Z3PdfKceOkkEXDspyPvGS3uGjFSt4BBcFio8cMpAlYdQBT5SitpOu0iw9nVAfLFwmwmom1snKwAoQ0QLwDNZxCwGhQQsLJ08V3QbtDpyue/1SChTnTDpnqdgEtLS4NKWIbj7Nmzw9PTM/9ZETCaqiu3DgByBQErC0WRLwDlM+l+nusVw/WybJdolu0SGje4k5A8gQ0Ub6IgHbeC5SZR7ws9b+XNwHUFy1e1RQQBV1bXsicDEwxji37A9Y2bmZRzXa4ng6N56x9EwJEuV8GnWVk5wkrWBuYsxnzU6DFsDUMkQipnTWYShgW8CJvv5XLDNo/WDlil4bNn+xGwnnSknZuRqkS4CT4fAjZLRBoKvowEbKZk5R3nNbd+veUk43QYk64k8Rby+rB3/wF2Nx95/EkOSUJRD65mJFrB+s2g9WX//oPi95/8C2c5v/vuD8WBA4fEtm2SfIl0hdvtvkzI/0ImDRHw6HWxcX+5+557mYCx+CJNHPEXLLj4ASMMyTpG4D6WGIT7eX4kTaD5clE28fl7dkAELc0c3XAAqF3p0FPNY/QfH1aThSe0QydguDKhUAKxfiTvlJSVi/Ly8pS2trY7gkuhTsB30mL4EUpF7r77HnEPjTGsYCyGWGAQh1PxX5Cv0QL2JWCVGAfCxWK5ZPlStmyX87itFqtWrhGrV0WJNavXslDDGpBuzDoWUUFMNyY+TsQnJuvZibB+MaYgYSzUKIQvLCrhSYbxBfGiFWEFEbOjsOCJ4GjeHkd2ln211ZJ1wWLN+i+MsZXIODE5nRbv+QItT3H9odYX1ilIeAatHwhjYN0AEcNTApU0hDMikGNgIF3EPXHf4IjQgbizhP9rPa3w5sp8lcjI67NiTcJsQwX+10i8h4KJmzfSEOZRwPOu+N3marjG/8uYVKVyORYavZkBSFfBSLhIqpXW7hq/xglY7wFldKn6XmX5wmMHCUkQLzxje/btFw8/+pjYR2Tau3Ubk/HG+gb2iNbW1Ilcu1NUVFSJ11+XqlYgXyhb7dx5P1vIne3dTL6E7xP5Lu/p6flieOOF06e+ExMf/6eRo6QF/I8j7uZyJJVsBcKM0FyVSr+VCXiKFiOkHeucuRHsmmR35PKlfn7+QLue1bCODFizZo2Xlqe8jaVdTwLHBqHOhb8VAdc3NoqKqmq2gNFJp6AwP5V2NXfQj2r6YxJBf6XI+fz583/nyM37RfisOUy+IOERNMYYZ4zxlGlh7M0A8Y7WiFklYmGMFQHL2t2l2i52uTaZVrGUJEIUINx12DARotfFihjescLaTWDEJ0pNVowhyBekC/JVBAwLmBZuvsX44rMQ7wdKyCrOKyo8EqS22+uwWG0xGRbrmzS+n4GIOdxAlguuFZDvhAkTuDRpxsyZeu0qCBGb+EW0qK9csZo3c9jcIbyBuPK8yAWSoCIMlmCkLyK9ACt7rkn8FMSrk+88DQHIR8U3B8eia8aCBYu8yXVB4OcZMd+EpI24akvc5D18+/L6ejEDJVepUKLKZg7cMjDai3SN7QNVHS+qXJqaW8TO+x9kFzNI193bx2SLvBFs1hHCgiIiOAIiG3Azg3ihbIWY8O4H9zLxItMZcLt7/0zE271169a/+0InyqsXXrszLinpDyNGjRJ3jbxHfBsLNN2OJUsIizQWZJmsM0NvQI1biKgjOxGJDrjIFy5cqHcvwiK9hON/y7UFG5buKp5MsJKMlpIvsIjHxsTzIo7z1TRgyUmpIj09k4PouG/F8lVMwLB+S2hwSmmhLisrEw6HPYEIOCRQED0QMX9Zj9deey2kqKTsHOJqiO9/hwgYiXYjRozgumBkqMIdOHbsWHYTIl4HYMwRt0OLSCWKojKYOT6vEe+addK1jJ6+0XGxDFi6sQnxIj4+nlXLAIinoHwsLSOd2yFarVaGhXa0cBGhKwnclti1wp2NhQWTiUvLiouJgIuCBHybHjabrd9mzaZxzmBg3O12O0vMjh49mjCWZU99XcxSLW2FnguCtQHzHvkFIOP5GsH4JgMNmYi0BELOWVmgwczqXOgdQjOSkLxviV+Y7dqwJGAs1Rd4jiJ99Zrr2QB4JVEtXOqFhYuWBsxk9pWM9DWwApGukXyVoWVMtIK1W5BfxDHc/v4BsWf3PrFv7wHuXISEquqqWlrz4fGsFHXrN/JtRpqF47yweD/6zcfiBz+4xJrOBw88xIQLd7MBHxCm3RIT5Ncf/zY0zWr9YOykyWLEvaN1Eh6huaT/+7e+zYuxLFOZqGECF9zDTRkWFsbuHhAwYrkrNesIQPwPHW+wYCvCXbs2mgEijYmOMwUIODo6lp+TmJjMMmLIrszPLxQJCUk8AWEVIymrgIDWUagRznXkxPT19QVd0IajubV9S0TkvMvYTIF8AZAvAOJl8qXNFzwgSMTD88aMG8+WMcIQ/gS8gscTHangWlakCytXWbpoGZlMSE1NZaSlpdEGCi3AMmhHa6ONlE1kZmSKdFqQkbBTSTtYZCzCDY1N2sIFi9n9HCTg2/8gsg0ly7fSYrH8OjMz8zLG3aZdA3QfbbDXcPYySFjpS8+e492kHQSwfJkMdUStoeturdyYw6WJaxJEYFRXwvmVyWyxCfyf50s6Zn+btc67WpiRW2AsMyXwhYuWmLiHrwZ43+VeWLTE+7ONSVRGK9dYRuRLvMaSIuVuRlgR5IssZnjGrFnZwukq4FwQdB9CX94dO3aKrX3buC53Q90mGaaitb68rJJJFySdZcthQn70ke9yZjNcza+8co7dzVC4gtULaMT7B0IP4d5bK27jcD4ShnIBItS7R0sSHjHqXraKYDmBiGVscLJOxEjcQWkS4jiIsyCrUZEwYoMq85WTcLBgr5EW7tqoaJ5AOgHHeBCL3U98koiPSxRxsQlsHeEHxy6nva1TuLt76f2X8ySFmwEZlw6ymgpQolRYJGzWzJXBJc/7eObZ574dHRv3u3GaR4PrvUeChO9hwAoZP368Vv87mTdWMrluJrufZR6AJF8seKtoQ4VuVGtjomkTJN3Mss1XMiM5NYVbHSrizUjP0K2fdEsmEbC0gHLtuVy2AnF/TLKHDz8iqitrRMScSFFVVcOeDUw4bLBcRcWPBEfy9j7I8g2h6yGBroOX6PZTEDE8IFarjT0f8HCBYJHlPElL9ITXDTrGiB8b3bSLFi7hRD94wbCYI7FPJunE88KO+2BhgQCkqMNqA2ms0IhkmRfgsbsawpSN4Y1YeRWQbtpA720s1wkEv9ctMSf1ocCz2cBr8N4rdSxZttLr/5OE68leVsDa4GvtGslWlQyl0jijXhfhJZAt4rZwL7e2t3PPXWQ04z4IvLiIkKHTDMMLPIA2gbm5MlwFTjh06DD37IWM5BsX3xLPPPMsW8mScN06yAL+E5HuLsJdt+TkqG/cnDx7buRn0+linzB1qhg1dpwYSeQLYQ5g1L1jdAlCozRheISs6eOevVFRRKCx7G6EBZSUkiKS0lJEclqqSElP4wkGgFQBS6aNYbVkCbioALghQao4t1hsfI6BgGA2ejbiFjWt2P3ueXCvsKRbRG62g8i3WBQVFAh7tm1BX09PSHC58z7yC4sOqG5WsG6RDS0xVowbN47d0NhMKfEDJGjBJSX1muM47V91FIEbGZasus2EOzk7S2TlZDOy7dncuxkkC/1uBa4RJdidDlFAY4WQwcaNG3lModO66777xTqatHBBP3f8f7BlXFJSxgRcVFK6LziKX56DNmexCQkJ/xebsrRUuTZgzmO+Y9HF+gDLF+EulZOA7GnEeFWdOeLCyvULslGqeUqakBXfyLIy3mKjCCKQlRVrGQilwEsHKOvNCGNDAH+sHuLz/OGr/mTMl/G2KgO/3jfHxhdDIXKv7OTl9N7LiVBXrGGsWLVWI9iVulvZt/G9WQwX6wV0JBD3R1tbJE7Bm4VkWWQpo9MZ8ndQ64/YLXJ4ICWMlrJ2Rx69RpaygXyLikr4mkhMSGYjDR2LICv540vvibffeke89eb3xQsnTrK13NuzVfT19rPLGQYaNJ2JgC+2traPu6UnxNEnnhqekJz6swnTp4kxtBiPmThR3D1K1gWP4C46k7TesGE6kEEL6UEIaICA0SABkpEJmkWUkIxFm5AiraMUCECg/CQlnTupAPp5moQiaJwj7gtrGOdwQWMHtBgTb8Fi8QhZS7WVtSLbliNsROLlNLjF+fmXc3OypnV3dAQJ2OcY2HHfnFVrov6KmD0UisaPm8ixtzFjpAsaFjA62UyjxwGUoiH+pRomeCYWLW5JiTy2ADZXKq6baZOAhQs3c1ZWFi2o2YycbEnIIGYmb7KMAdxnz3EwVq+MEoX5ReLtt98Ru3Y9IJwOF22sSkURysvKK/qDo/jlOpKTk6fRWtGVkpz6AeZ6EiQEaS3gTbkNmzgHJ+whqQ9kjBriCViHoD1AaxHHiiMiDHHaJbplKhN/pBtUVVMgZIUsfNSZoy8s2nKmkmGAW1zDMBJQmy4JW52n8vNVP1lf4P1ANtcCvFZ27PG8l/G98bn+SNXPzV7ji6F9B+PnpYnEJB8kyw0MNt9KOAfkirEB0jOt7D5G8hPGDACJgnRRo+sqKOJQIQgWwP25TkmyeA1u1Tleh8dwnkHGFfgCt4j3onXg6dNneH1AgtXpl86Io0ef4KxmqFixklV7FxMvke5ndPvz9vbOerKG//62mBD1TVuK1xCBjqOF+B9G3M1JWFiUlbULC0rVihrF+pEpGxEpa39VjMB3F+nvloj2C8irx6TsmIwVYCJhYiETD5YvXA9vXHhDHN53SNSWVohCZwFfIPlFBbR4O/7Tnm0Z2dXRHiRgk2Njff0jqNEer8Xa8HviFi3lJmoqWAAsZGS/K3F9VYKkxte3eN63IbYaP5UVvc5wrncwiY7jnACULsHtiJ3twX0HxccffSyeefIZUUFj68or1BtwEDYFR/DLedBG7O9jY2MfJzK+jM07yDiFNuYZGVa2iHPtLraEcI6wFFzR06fO4B7EyNxX1ypq2nGd4hpVFhuuVWM80rgOGfvIGuvTFUA6RuLxBUgo0GNXgiSwTI3AJIznGRarUJnjgeD7GjN4PscM9Hi6VUd6Br0n/ea+78GflSGRYclmoHIBUN8DpGz83Xz/X0Xa6m/8f4p8YfVifOEBgcGFZF2EKuH5RNvAi6+/yZbu+fMXxKuvvipeeOEFceDAAdTuchkRRDRaWtBcAd2L2vH3Xwh1hNuLB144+dI36zZs6su02j6dRzvKKZqousp6lg0YJrE7CIs0FmuljAXLiltuhZu3sfJul+W5b2a4p4clzlXR+zyk2S9aolthZRVVLJb97vd/QNbvo2LLxkbRVFsr8rIdIj3NwlnQLqf9EhHwN3rdXcEkLJNjz/5947vc7ktOV8FlxM8gcjB9mqdhOTwcLAE4W/VknsexN1WCoMotvDMiFfyVblBGAnJdSSTLNcIrVSkC/c0laFEiPj6RY8CI43zwPz8Qhw8eFuWllaK0qFQ4yAKGhVxTUyNqa2uDEqNf4sOSaQmNi4uLICLuio2J/2l8bOL/S9QadaSmIVyVJWw26ZZEMibigKm00MO6xXUHbWnp3ZmuqfPN0HtPKy0DaMsbN41mGbke9aVYvQTS6Fr16BLEGBKJYnWxoKuB/3vG+pTiDA6z1/hi8O8QFwBm3y/BB3FespDYvChtZmVNK8lbScDKYpZd2GB9q4xn/C8IN8LKbW1p53aBzz93gtcEAFYvQlIg44GBASZcAGQL6UgA54RfdXR01NBjo27ryXDkyOOrH3n4yEfbBnaK9Zo+r9JahvuAazY1VwOEMZTLQQEuBEeei3c2vLvJL2DXA16Pei68F2IB6NGI94biEWQHoem8pYV+0I5ODsg3bN7CmbC4fezIUc5qO/LYUXEffa/m+iaxsaxS5GOBrqoUjQ0N/1aQ55qTbbWG0LYnSMABjqePHRu2/+Ch3TvoN+zscAv0dAUBEsHxmMh66koeJ9ljuZiBcceY+o497sNjeA5LgZaVe8a0bqPYWLeJ23/hMyAN17C5iccZ5QX4bKjVuN29LI7e39cvujvdorykXBTlFwtnbp6orqoWba2tv2psbPxGcPS+Qu7puOyJsevS2mLj4t6MiYn7MxGySEpMEQkJyRy2woINMoYynootKjU8XI+4PmF1YaFfHbWWCRg5DSBkEDPCZ9xsIVzCuOmMnL/ArwzJuPmESIhn07nMB8tN7l+ubwAA37997/d+fIXn8WXmCVZLBsusXrqU4f89te+1ZIVYhExnPeN5mf4az/t6krKW6MlZPt9jqfa6JapMSmah429serBRAPFi/cBYIcsZDRPQpejY8efEqVOnmWhPnjzN/XjRInDvnv2cnNnW2sHEvGVLi2hubmZLFyCy/Y+urq5LhC46n0/4+pdmApw8dWbECy+e/j0KnntoYUSWGoqd0XEIJAvlIhRIp6Vn6m4HxCdUT0ZfVw7cFBYtroPXAiBnV4Fn8cZ7Q0wDBICFHPfhcQwaakKxaO+ghRquyu72btFa3yz6ut3i/vvvE7XlMkknNEi+VzwOP/LYNw4efPh7Dx16VHR393Jd3YYNG3gBwxirhQzjI6UizV1YakyhdJRtt+sbMHTFwYaroMAf+YWFmmZ3mXA6pdsJsX0kVvR09fDmaktjs6ir3SCakZy1636xuaHBERy1r+6RkpQwJWZtzCmyjP/GlRIxslKC80foOsy02jirFsSLTaMSZdjU0OgFbP7QurRONyoqeO3BRhKuVMR7Yc3BuoWVbExiknK8nvpbVVvsrxy1UMyOmBegrV9kwKYJxucG0pX2FcvA+ZxBJCjN3sP7OfL7Ksyd511DvWDBIoMAyVImaJDv8pUeUQ14DGDx4vfDmo65XV27njfZPVv7xYN79glab8QTTz0jnnrmWfHk08fo/GnuUnT0iSe1+54Wjx99Uuza+QDHcbEpx1rfQsYY+vLib6xRzVtadeuX8B5h2Zf6wn/kyBOr9x86/K87dz3AJAz5LwhfgCCxOMOHL90JiYYyAG8YpQexWCMjDhYy6r3yZXYrTxoMHBbugiJNfEGzvDzWV75ejtTV0SO2b71PPP7oE+Lks6fE7u0PvttaXTOiKT41GPsd4vHkE8e+tXffoWM77rtfdHS5OSNRSnpW85jg97bYpE4zElYkPDEdtamScZxcXsTQLAOvkwRcrNfsAaUlsqSoUAPOZVwvV9Z3uwpFRXkVJ1AMDOxg7VbCv7jd7qKGhobQ4Ih9tQ+XyzUsJTlt9Nqo6Mx162IGYqLjLsbHJf7FKMovY4s2PZkH16JcY8p4zULJi/K0waBobkXZC1lXHZ2iDS7Nzi4N3awxj5IYDzrYasNrmlvb2FMHGVyUzHjQLhoBWie5/Z1Cs0TTFvmcpqZWbrMp0cLvo38XHZ38HbzR6f+d6HUtbR2mwHPUrTnoPdt7RDutp+2dbtHZ3cfNbTpRutPplpnEgLtXdNFj7u6toq9nQPT37RB9/QPca3dgxw6xY+f94v4H94g9+/axLjOMtv0HD/HtgUPAYQaaJcDqhZpV/8B27mQHTyfGA5rN8JABmzY16B4zEDGR72Wyfv83EfA5soBriXjndXd33/mVuPDph15JxPub1vbuy+2dPXzxYYeDRRSLLsg1mnajMQkpfBubmMLn8YSk5HSO3+TkumhxLuBaLiy8CK5XVlSz1VNTvYFRXVknystrRGmp7OurLOCikgruSVzM91fQwDSKluYOsX/vIfHcU8cv93S436IB4xTzSV/7WpCAr+KgyTDc3bf1TE//ts/au91iI13s5ZW1wkFjZc3K5cUsBQkWFlrcMtMZfI5kCpQY2GjXi9IiDjHQBqmkmAEvRnklLXiETZswseo5jltdXS0qqqtEcRmNa2kJPa+MUUznDlcelyU10kZgz5494uDBg39obW1dFByl4BHoSExMnBwfH78pISHhTcLfUP6oBF9Q3gShD6huIQsfZXC5ubl6ORx6i8O7hs0irld4fWAV19ZuJJJuFBvrm0R9wxYi0FaywNp4zWltJtJq6RQd7W4iQ7fAekjrIpFgp45mIrVmkBsTpnxOWxcROpE6E11HH9/X0dXLkKQnAZLrdm9ldBnuDwS8Hu9lhHpf9d7qPNDz5Hv1ExnSLRFip7tP9NB9vUS2PT39ZHgNCHffNtFLBhjKe7bSfXAL927dTiS8wxv0uKq/hbXKoS3a1IMv4HaGx6GY1avKRUVFBa8HWn4HC/HU1tYxQMBN3L+38c+0drza1NTk2LJlyz9+ZS902uGMqqrZUFxSVnWyoqrmPSLHXznyXB+SRftrIuAP45PTfxOXlPohEJOY8hsi4A/j4pM/jKPbxOT0DzMysz5Mz7T9iqydD+x2x/tOR97PnE7XT/PzCwjF7zFcRT9yOFyXcnNdl7Ltjkt2h+PHObnOn+Tk5v3E7nDRed4/OV2FPysrr36vqqruBy0tnS/09/Y7qyurOMXcsXxFSH9ne9D9fJVHY0vLiLLq6oyy6pptlbUbTheXVLxld+S/k2HJficxJfXt2KSkN2OTEi7EJMafj01OfDU5M/10mtV2ItVqPZFus53KynWcs7vyzxcUF10orSg7X1ZR/kpZZcWZyuqqMzSxztbV1Z1Zv379aZpowCm6/1RFVdUpet6LRLwn8osKn3cVFJwor6x4trKq8rFN9fUDXV1deS0tLRODoxM8hkjEoSkpKaOIhFcSCTcRCT+cmpp6kW7/SGT8HwRW37JoEqhZNq08TguHGfNXYCzQ9c+A0eDIKyTSzhdOR4GOPGch3+/U4Mgr0PNdcL/d6RLZ9F7ZuQQ7EgnzJXIL+H1z7HmmyFbn+A4K2ncxg3qNF3K8Yct2anAIG22q4R2QcDDgvYL7nnN5HPI97PQ6B906cqE+SP+bM5+9W07k87ikIZWXX+wHJZoBQKEqX8sNkSHGEibfEjK+sNEGAVdqm/Sqqqr/Igv4fxF+TFbvsxs31HfUb2pMpzVgVEewpNT/ePa550Nee/2NkOPPnwh5+tjxkD37DoU+uHt/6LHjJ4Y9+tjjwx56+LvDaHcVsmfvQXrOiyHunv47Orrc10SO6nVd7p6QTkK3u++O1jZPljMaL+xqaQ4O0g06aEcc3MQEjy/FQcQbasm03EXW8CwocBFJFxMJbyPL+DAR8QkyINAo4ud0+0fC/yH8hzXL/hnhMkEnK4RJsoms+Jbuz+bHiMy0W5RH5RCR2blkigiMCC87RyM97XlZIDtGrrwP78335wqLLUfg89Qtf2aOQ8Lu1IDNQp6eAKlDex7eJ0t7X4tNvhfDamfo5UOWHLrNEZnWHL0ZChMzf342v9ZKQMa5LcfB9+don6XCTSBs43fLsctNjIO+H/I6QMCuvILLRMD/6Soo+jS/sOhfi0rKfk0W8DtlFZXYiB8lbCXkE1YSJjU0bP5m8IoNHsEjeASPr9hBxDC8pKz8rsLi0qmEFQVFJQmugkJ7Xn5BOVl+jU6Hq4fIZVeu3bnfbnceJhyh+58mwjpmzcp5Pivb/iKR8Gl7lv10To7zjM1qfyUny3HameU6k5vtOmPJzjmTmZ111pqdfZYI/1XCK/TaVzMstnP0+lfob7rNPp9ptZ3PyrGfI6Ljx+mx1+j8HN13ns7PEPG9TOcvEE7Q+Qt030lbds4pugVO473pFjiH1xPwPmfkLe6zv5KWbqXPyzlLm4GX7Q7XmUyr/WVrlvOMxUrvnVX4UqbFflb77O9ZcnPP0Xd/NcOWdc6Wk/sKfd8zNno/+k4nc3KdzxHpPk2/w2OEA05Xfj8RbntxUWltSUmZq6ysIqm8vHJ+bd2GiUS636pv3DwseKUFj69VVlaGBN0awSN4BI/rPdo6OthbVF5ZcUdWVlZIY31TSGVVfYjTVTysurQ2ZH1Rw7BSV8OwmoYtwzY1Nw1ramoaVl5eHrKxvjGkq7s7pGZ9bUh3b09IR3fXsPauzmG1G+pCcd64pWnYhvpNoZsa6kMbmhpDm1tbvo5zuj+0tb1tGF5TVlEe0rB58zB3b++wkrJSOm8cVlVTG1peWR1aVk63FXWhFZUbQqtq6kJr1tN5VW1ofmFpKJFhaFXt+tA8V9Ew+nuY3ZGP89Dqmo2hhfnNw0pKGkIrq2pCq+k5NXjPjRtC61tahtU1NISQlR/S090TUlFZfQd9z6CnLHgEj+ARPIJH8Aget9/x/wHoe1KR5BqnHAAAAABJRU5ErkJggg==';
const MS_WHITE = 'data:image/png;base64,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';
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
$('map').value = ['trail', 'track', 'city'].includes(cfg.map) ? cfg.map : 'trail';   // MAPS는 아래에서 정의되므로 직접 비교
$('len').value = ['short', 'normal', 'long'].includes(cfg.len) ? cfg.len : 'normal';
// 거리 옵션 이름에 맵별 실제 길이 표시
const LEN_LABEL = {
  trail: { short: '단거리 · 약 210m', normal: '보통 · 약 390m', long: '장거리 · 약 670m' },
  track: { short: '단거리 · 200m (반 바퀴)', normal: '보통 · 400m (1바퀴)', long: '장거리 · 800m (2바퀴)' },
  city:  { short: '단거리 · 약 230m', normal: '보통 · 약 400m', long: '장거리 · 약 680m' },   // 모퉁이를 돌며 목표보다 조금 짧아짐
};
const syncLenLabels = () => { for (const o of $('len').options) o.textContent = LEN_LABEL[$('map').value][o.value]; };
$('map').addEventListener('change', syncLenLabels); syncLenLabels();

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
  scene.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: mapDef().S ? trackTex() : mapDef().city ? asphaltTex() : dirtTex(), side: THREE.DoubleSide })));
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
  // 출발·결승 현수막 공통(3m): 전체 체커보드 + 가운데 ms 로고 2종(흰 판·검정 판)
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
    const imB = new Image(), imW = new Image();
    const draw = () => {
      // 현수막 전체 체커보드 (0.5m 정사각)
      for (let i = 0; i * sq < W; i++) for (let j = 0; j * sq < H; j++) {
        x.fillStyle = (i + j) % 2 ? '#161616' : '#f7f6f1'; x.fillRect(i * sq, j * sq, sq, sq);
      }
      // 가운데: 흰 판 + 검정 ms 로고 | 검정 판 + 흰 ms 로고 (체커 칸 경계에 맞춰 스냅)
      const lh = (H - 2 * sq) * 0.78, cy = H / 2;
      const lw = imB.naturalWidth ? lh * imB.naturalWidth / imB.naturalHeight : 0;
      const pad = 0.35 * PPM, gap = 0.5 * PPM;
      const panel = (cx, w, fill) => {
        const x0 = Math.floor((cx - w / 2 - pad) / sq) * sq, x1 = Math.ceil((cx + w / 2 + pad) / sq) * sq;
        x.fillStyle = fill; x.fillRect(x0, sq, x1 - x0, H - 2 * sq);
      };
      if (lw) {
        const cL = W / 2 - lw / 2 - gap, cR = W / 2 + lw / 2 + gap;
        panel(cL, lw, '#f7f6f1'); x.drawImage(imB, cL - lw / 2, cy - lh / 2, lw, lh);
        panel(cR, lw, '#161616'); if (imW.naturalWidth) x.drawImage(imW, cR - lw / 2, cy - lh / 2, lw, lh);
      }
      tex.needsUpdate = true;
    };
    imB.onload = imW.onload = draw;
    imB.src = MS_BLACK; imW.src = MS_WHITE;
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
  // 한가운데 ms 로고 크기 (센터서클 대신, 하프라인은 로고 위아래만)
  const LW = 36, LH = LW * 239 / 480;                                // ms 로고 비율 (480 × 239)
  for (const [z0, z1] of [[-HW, -LH / 2 - 1], [LH / 2 + 1, HW]]) { const [a, b] = P(mid, z0), [, d] = P(mid, z1); x.fillRect(a, b, 1, d - b + 1); }
  rect(L0, -16, L0 + 16.5, 16); rect(L1 - 16.5, -16, L1, 16);           // 페널티 박스
  rect(L0, -8, L0 + 5.5, 8); rect(L1 - 5.5, -8, L1, 8);                 // 골 박스
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: t })); m.position.y = -0.05; scene.add(m);
  // 운동장 한가운데 대형 ms 로고: 잔디 위 흰 페인트 (관중석 쪽에서 바로 읽힘)
  const logoImg = new Image(); logoImg.src = MS_WHITE;
  const lc = document.createElement('canvas'); lc.width = 480; lc.height = 239;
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
 * 28m × 2.5m 판, 코스를 향해 서 있음. 앞면: ms 로고 7칸(바탕색 번갈아, 밝은 바탕엔 검정·어두운 바탕엔 흰 로고). */
const AD_W = 28, AD_H = 2.5, AD_LIFT = 0.7;   // 7칸 → 한 칸 4m × 2.5m, 땅에서 0.7m 띄움
let adTexture = null;
function adBoardTex() {
  if (adTexture) return adTexture;
  const imB = new Image(), imW = new Image();
  const PANELS = [ // [배경, 로고]
    ['#ffffff', imB], ['#161616', imW], ['#f7cc1e', imB], ['#ff5a36', imW], ['#ffffff', imB], ['#161616', imW], ['#f7cc1e', imB],
  ];
  const PW = 320, W = PW * PANELS.length, H = Math.round(W * AD_H / AD_W);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.anisotropy = 8; PERSIST.add(t);
  const draw = () => {
    PANELS.forEach(([bg, img], i) => {
      x.fillStyle = bg; x.fillRect(i * PW, 0, PW, H);
      if (!img.naturalWidth) return;
      const h = H * 0.7, w = h * img.naturalWidth / img.naturalHeight;
      x.drawImage(img, i * PW + (PW - w) / 2, (H - h) / 2, w, h);
    });
    x.fillStyle = '#2b3242';
    for (let i = 1; i < PANELS.length; i++) x.fillRect(i * PW - 2, 0, 4, H);   // 칸 구분선
    x.fillRect(0, 0, W, 5); x.fillRect(0, H - 5, W, 5);                         // 위아래 테두리
    t.needsUpdate = true;
  };
  imB.onload = imW.onload = draw;
  imB.src = MS_BLACK; imW.src = MS_WHITE;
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
// 판 전체에 로고 7칸 세트를 sets번 이어 붙임
function addCurvedAdBoard(c, R, a0, a1, sets = 1) {
  if (a1 < a0) [a0, a1] = [a1, a0];               // 각도가 커지는 쪽 = 안에서 볼 때 오른쪽 → 글자가 뒤집히지 않게
  const L = Math.abs(a1 - a0) * R;
  const uMax = sets;                                                              // u 1 = 로고 7칸 한 세트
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
    // 트랙 러닝: 양쪽 곡선 바깥에만, 꼭짓점을 가운데로 곡선 판 (로고 7칸 × 2세트)
    const { S, R } = M, o = R + edge + 2.2, half = AD_W / o;                    // 2세트 = 판 길이 2×AD_W
    boards.push(addCurvedAdBoard(new THREE.Vector3(S, 0, 0), o, -half, half, 2));                  // 동
    boards.push(addCurvedAdBoard(new THREE.Vector3(0, 0, 0), o, Math.PI - half, Math.PI + half, 2)); // 서
  } else if (M.city) {
    const T0 = mkFrame(), T1 = mkFrame(), r = CITY.CORNER, Rb = r + CITY.STREET / 2 + 0.5;
    const turnAt = d => { frameAt(d, T0); frameAt(d + 1, T1); return Math.abs(T0.t.x * T1.t.z - T0.t.z * T1.t.x) > 0.01; };
    // 1) 코스가 꺾이는 코너마다 곡선 광고판 (로고 7칸 한 세트) — 코너 원호 바깥쪽, 교차로 바깥 연석까지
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
      if (!inCamView(cen.x + Math.cos(mid) * Rb, cen.z + Math.sin(mid) * Rb)) boards.push(addCurvedAdBoard(cen, Rb, a0 - ext, a0 + da + ext, 1));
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
function buildCity(camA, camB, boards) {
  const { B, STREET, SIDEWALK } = CITY, H2 = STREET / 2, T = cityTex();
  TERRAIN = { height: () => 0 };
  // 범위: 코스 + 여유 140m, 바둑판에 맞춤
  const sm = courseSamples(4);
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let k = 0; k < sm.length; k += 3) { x0 = Math.min(x0, sm[k]); x1 = Math.max(x1, sm[k]); z0 = Math.min(z0, sm[k + 1]); z1 = Math.max(z1, sm[k + 1]); }
  const M = 140, I0 = Math.floor((x0 - M) / B), I1 = Math.ceil((x1 + M) / B), J0 = Math.floor((z0 - M) / B), J1 = Math.ceil((z1 + M) / B);
  const vx = i => (i + 0.5) * B, hz = j => j * B;           // 세로 도로 x, 가로 도로 z

  // 바닥: 아주 넓은 회색 평지 (안개 너머까지)
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshLambertMaterial({ color: 0x8e9398 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.12; scene.add(ground);

  // 도로: 블록 사이 구간(횡단보도 텍스처) + 교차로
  const st = quadSink(), ix = quadSink(), Y = -0.04, L = B - STREET;
  for (let i = I0; i <= I1; i++) for (let j = J0; j <= J1; j++) {
    const cx = vx(i), cz = hz(j);
    ix.quad([cx - H2, Y, cz - H2], [cx - H2, Y, cz + H2], [cx + H2, Y, cz + H2], [cx + H2, Y, cz - H2], [0, 0], [0, STREET / 4], [STREET / 4, STREET / 4], [STREET / 4, 0]);
    if (i < I1) { // 가로 도로 구간: 길이 방향 = x
      const a = cx + H2, b = a + L;
      st.quad([a, Y, cz - H2], [a, Y, cz + H2], [b, Y, cz + H2], [b, Y, cz - H2], [0, 0], [1, 0], [1, 1], [0, 1]);
    }
    if (j < J1) { // 세로 도로 구간: 길이 방향 = z
      const a = cz + H2, b = a + L;
      st.quad([cx - H2, Y, a], [cx - H2, Y, b], [cx + H2, Y, b], [cx + H2, Y, a], [0, 0], [0, 1], [1, 1], [1, 0]);
    }
  }
  scene.add(st.mesh(new THREE.MeshLambertMaterial({ map: T.street })));
  scene.add(ix.mesh(new THREE.MeshLambertMaterial({ map: T.plain })));

  // 블록(인도 단) + 건물
  const props = [];                                          // mergeBoxes 용 [w,h,d,x,y,z,색] (m 단위 → VOX_P로 나눔)
  const box = (w, h, d, x, y, z, c) => props.push([w / VOX_P, h / VOX_P, d / VOX_P, x / VOX_P, y / VOX_P, z / VOX_P, c]);
  const walk = quadSink(), treeSpots = [];
  const CURB = 0.18;
  const ax = camA.x, az = camA.z, cvx = camB.x - ax, cvz = camB.z - az;
  const blocked = (x, z, r) => {                             // 결승 카메라 시야 · 광고판 (점 + 반경)
    const t = clamp(((x - ax) * cvx + (z - az) * cvz) / (cvx * cvx + cvz * cvz), 0, 1);
    if (Math.hypot(x - (ax + cvx * t), z - (az + cvz * t)) < r + 3) return true;
    for (const b of boards) if (Math.hypot(b.x - x, b.z - z) < AD_W / 2 + 1 + r) return true;
    return false;
  };
  const rectBlocked = (cx, cz, w, d) => {                    // 건물 사각형 기준
    const hit = (px, pz, m) => Math.abs(px - cx) < w / 2 + m && Math.abs(pz - cz) < d / 2 + m;
    for (let k = 0; k <= 30; k++) if (hit(ax + cvx * k / 30, az + cvz * k / 30, 3)) return true;
    for (const b of boards) if (hit(b.x, b.z, 1.5)) return true;   // 광고판은 인도 위라 직선에선 건물과 안 겹침
    return false;
  };
  // 블록 종류: 코스에 붙은 블록(전체 카메라 아래, 36m 이하 저층 상가 위주) / 안쪽 블록(고층·아파트 위주)
  const near2 = (x, z) => { let m = Infinity; for (let k = 0; k < sm.length; k += 3) { const dx = sm[k] - x, dz = sm[k + 1] - z, q = dx * dx + dz * dz; if (q < m) { m = q; near2.k = k; } } return Math.sqrt(m); };
  const inst = new Map();                                    // 건물 종류 → 행렬 목록
  const putB = (kind, wx, wz, rot) => {                      // (wx,wz) = 바닥 사각형 중심, rot = y 회전(90° 단위)
    const k = CITYP.get(kind), c = Math.cos(rot), sn = Math.sin(rot);
    const ox = k.cx * c + k.cz * sn, oz = -k.cx * sn + k.cz * c;   // 모델 바닥 중심 오프셋 회전
    const m = new THREE.Matrix4().makeRotationY(rot).setPosition(wx - ox, CURB, wz - oz);
    if (!inst.has(kind)) inst.set(kind, []); inst.get(kind).push(m);
  };
  const pick = (zone, maxW) => {
    const list = CITYP.WEIGHTS[zone].filter(([kd]) => CITYP.get(kd).w <= maxW && (zone === 'inner' || CITYP.get(kd).h <= 36));
    let tot = 0; for (const [, w] of list) tot += w;
    let u = Math.random() * tot; for (const [kd, w] of list) if ((u -= w) <= 0) return kd;
    return list.length ? list[list.length - 1][0] : null;
  };
  const TOWERS = new Set(['towerGlass', 'towerDark', 'towerOffice', 'twinTowers', 'octTower', 'zigTower']);
  // 공원 에셋 인스턴스
  const pinst = new Map();
  const putP = (name, x, z, rot = 0, s = 1, y = 0) => {
    const k = PARK.get(name), c = Math.cos(rot), sn = Math.sin(rot);
    const ox = (k.cx * c + k.cz * sn) * s, oz = (-k.cx * sn + k.cz * c) * s;
    const m = new THREE.Matrix4().makeRotationY(rot).scale(new THREE.Vector3(s, s, s)).setPosition(x - ox, y, z - oz);
    if (!pinst.has(name)) pinst.set(name, []); pinst.get(name).push(m);
  };
  const face = (dx, dz) => Math.atan2(dx, dz);               // 정면(+z)이 (dx,dz)를 보게 하는 회전
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function parkBlock(cx, cz) {
    const gy = CURB + 0.58, E = (L - 9) / 2 - 0.6;           // 잔디 윗면 높이, 쓸 수 있는 반폭(≈15.9m)
    const P0 = 1.5;                                            // 산책로 반폭
    // 십자 산책로 + 광장 + 분수
    box(2 * E + 1.2, 0.08, 2 * P0, cx, gy + 0.04, cz, '#d9cdb0'); box(2 * P0, 0.08, 2 * E + 1.2, cx, gy + 0.04, cz, '#d9cdb0');
    box(9, 0.1, 9, cx, gy + 0.05, cz, '#cbbd9c');
    putP('fountain', cx, cz, 0, 1, gy + 0.1);
    putP('trashBin', cx + 3.8, cz + 3.8, face(-1, -1), 1, gy + 0.1);
    putP('drinkingFountain', cx - 3.9, cz - 3.9, 0, 1, gy + 0.1);
    // 산책로 네 갈래: 양옆에 벤치(길을 바라봄)·가로등 번갈아
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const px = -dz, pz = dx;                                 // 길에 수직
      for (let t = 6.2, n = 0; t < E - 1.5; t += 4.2, n++) for (const sd of [1, -1]) {
        const x = cx + dx * t + px * sd * (P0 + 0.9), z = cz + dz * t + pz * sd * (P0 + 0.9);
        if ((n + (sd > 0 ? 0 : 1)) % 2) putP('parkLamp', x, z, 0, 1, gy);
        else putP('bench', x, z, face(-px * sd, -pz * sd), 1, gy);
      }
    }
    // 울타리: 가장자리 산울타리 (산책로 입구는 비움)
    const hk = PARK.get('hedge'), HL = hk.w;
    for (const [ex, ez] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      for (let a = -E + HL / 2; a <= E - HL / 2 + 0.01; a += HL + 0.1) {
        if (Math.abs(a) < P0 + HL / 2 + 0.3) continue;
        const x = cx + (ex ? ex * (E + 0.2) : a), z = cz + (ez ? ez * (E + 0.2) : a);
        putP('hedge', x, z, ex ? Math.PI / 2 : 0, 1, gy);
      }
    }
    // 입구 장식: 안내판·자전거 거치대
    putP('mapBoard', cx + E - 1.2, cz + P0 + 1.3, face(-1, 0), 1, gy);
    putP('bikeRack', cx - E + 1.4, cz - P0 - 1.4, Math.PI / 2, 1, gy);
    // 네 구역
    const Q = (E - P0) / 2, types = shuffle(['play', 'pond', 'pavilion', 'garden', 'grove']);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz], qi) => {
      const qx = cx + sx * (P0 + Q), qz = cz + sz * (P0 + Q), at = (u, v) => [qx + u, qz + v];
      const tree = (u, v, kind) => { const [x, z] = at(u, v); putP(kind || ['roundTree', 'roundTree', 'poplar', 'cherry'][(Math.random() * 4) | 0], x, z, Math.random() * 6.28, 0.95 + Math.random() * 0.35, gy); };
      const ty = types[qi];
      if (ty === 'play') {                                     // 놀이터: 모래 바닥 + 미끄럼틀·그네·시소·모래놀이·정글짐
        box(2 * Q - 1.2, 0.06, 2 * Q - 1.2, qx, gy + 0.03, qz, '#e8d7a8');
        const spots = shuffle([[-3.4, -3.4], [3.4, -3.4], [-3.4, 3.4], [3.4, 3.4]]);
        const gear = shuffle(['slide', 'swings', 'seesaw', 'sandbox', 'jungleGym']).slice(0, 4);
        gear.forEach((gname, k) => { const [x, z] = at(spots[k][0], spots[k][1]); putP(gname, x, z, (Math.random() < 0.5 ? 0 : Math.PI / 2), 1, gy + 0.06); });
        const [bx, bz] = at(0, sz * (Q - 0.6)); putP('bench', bx, bz, face(0, -sz), 1, gy);
      } else if (ty === 'pond') {                              // 연못: 다리·오리 + 벤치·나무
        const [x, z] = at(0, 0); putP('pond', x, z, Math.random() < 0.5 ? 0 : Math.PI / 2, 1, gy);
        tree(sx * (Q - 1.2), sz * (Q - 1.2)); tree(-sx * (Q - 1.4), sz * (Q - 1.0)); tree(sx * (Q - 1.0), -sz * (Q - 1.6));
        putP('bush', ...at(-sx * (Q - 1.2), -sz * (Q - 1.2)), 0, 1, gy);
      } else if (ty === 'pavilion') {                          // 정자 + 피크닉 테이블 + 꽃밭
        const [x, z] = at(0, -sz * 1.2); putP('pavilion', x, z, Math.random() < 0.5 ? 0 : Math.PI / 2, 1, gy);
        const [t1x, t1z] = at(-3.2, sz * 4.4); putP('picnicTable', t1x, t1z, 0, 1, gy);
        const [t2x, t2z] = at(3.2, sz * 4.4); putP('picnicTable', t2x, t2z, 0, 1, gy);
        putP('flowerBed', ...at(sx * (Q - 2.2), -sz * (Q - 1.3)), 0, 1, gy);
        tree(-sx * (Q - 1.0), -sz * (Q - 1.0));
      } else if (ty === 'garden') {                            // 꽃밭: 벚나무 + 화단 + 덤불 + 벤치
        for (const [u, v] of [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2]]) tree(u, v, 'cherry');
        putP('flowerBed', ...at(0, -1.6), 0, 1, gy); putP('flowerBed', ...at(0, 1.6), 0, 1, gy);
        for (const [u, v] of [[-5.6, 0], [5.6, 0]]) putP('bush', ...at(u, v), 0, 1, gy);
        putP('bench', ...at(0, sz * (Q - 0.6)), face(0, -sz), 1, gy);
      } else {                                                 // 숲: 나무 촘촘히 + 덤불 + 바위
        const pts = [];
        for (let k = 0, c = 0; k < 200 && c < 8; k++) {
          const u = (Math.random() * 2 - 1) * (Q - 1.2), v = (Math.random() * 2 - 1) * (Q - 1.2);
          if (pts.some(([a, b]) => Math.hypot(a - u, b - v) < 3.2)) continue;
          pts.push([u, v]); tree(u, v); c++;
        }
        for (let k = 0; k < 3; k++) putP('bush', ...at((Math.random() * 2 - 1) * (Q - 1), (Math.random() * 2 - 1) * (Q - 1)), 0, 1, gy);
        for (let k = 0; k < 3; k++) { const [x, z] = at((Math.random() * 2 - 1) * (Q - 1), (Math.random() * 2 - 1) * (Q - 1)); treeSpots.push([x, z, gy - 0.05, 'rock', 1.4 + Math.random() * 0.8]); }
      }
    });
  }
  const AX = [[0, 1], [1, 0], [0, -1], [-1, 0]];             // 정면 방향 → 회전 0, π/2, π, -π/2
  for (let i = I0; i < I1; i++) for (let j = J0; j < J1; j++) {
    const cx = (vx(i) + vx(i + 1)) / 2, cz = (hz(j) + hz(j + 1)) / 2, S = L / 2;
    walk.quad([cx - S, CURB, cz + S], [cx + S, CURB, cz + S], [cx + S, CURB, cz - S], [cx - S, CURB, cz - S], [0, 0], [L / 4, 0], [L / 4, L / 4], [0, L / 4]);
    box(L, 0.27, L, cx, 0.035, cz, '#a9aaa6');   // 연석 옆면 (윗면은 보도블록보다 1cm 아래)
    const dist = near2(cx, cz), zone = dist < 46 ? 'front' : 'inner';
    if (Math.random() < 0.08) {                                // 가끔 공원 블록
      box(L - 8, 0.5, L - 8, cx, CURB + 0.25, cz, '#7a7f74'); box(L - 9, 0.1, L - 9, cx, CURB + 0.53, cz, '#5cc046');
      parkBlock(cx, cz);
      continue;
    }
    // 정면: 코스 쪽(앞 블록) 또는 아무 도로 쪽
    let f = (Math.random() * 4) | 0;
    if (zone === 'front') { const k = near2.k, dx = sm[k] - cx, dz = sm[k + 1] - cz; f = Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 1 : 3) : (dz > 0 ? 0 : 2); }
    const [fx, fz] = AX[f], rot = [0, Math.PI / 2, Math.PI, -Math.PI / 2][f];
    const inner = L - 2 * SIDEWALK, H = inner / 2;            // 블록 안 지역 좌표: a = 정면과 나란한 축, b = 정면 쪽(+)
    const toW = (a, b2) => [cx + a * fz + b2 * fx, cz - a * fx + b2 * fz];
    const placedL = [];                                       // 블록 지역 좌표 사각형 {a, b, w(a축 폭), d(b축 폭)}
    // 블록 둘레를 건물로 두름(뉴욕식 블록): 앞줄·뒷줄 → 그 사이 양옆 줄, 가운데는 안뜰(화단)
    // 상가·아파트 등은 벽을 맞대고 다닥다닥, 고층 타워만 양옆 간격을 둠
    const gapOf = kd => TOWERS.has(kd) ? 5 : 0.15;
    const line = (side, lo, hi) => {
      const len = hi - lo; if (len < 5) return;
      const row = []; let used = 0;
      for (let t = 0; t < 12; t++) {
        const prev = row[row.length - 1], room = len - used - (prev ? gapOf(prev) : 0);
        const kd = pick(zone, room); if (!kd) break;
        const g = prev ? Math.max(gapOf(prev), gapOf(kd)) : 0;
        if (CITYP.get(kd).w + g > len - used) break;
        row.push(kd); used += CITYP.get(kd).w + g;
      }
      let p = lo + (len - used) / 2;                            // 남는 폭은 양 끝으로 반씩
      for (let n = 0; n < row.length; n++) {
        const kd = row[n];
        if (n) p += Math.max(gapOf(row[n - 1]), gapOf(kd));
        const k = CITYP.get(kd), along = p + k.w / 2; p += k.w;
        let am, bm, ew, ed, r2;
        if (side === 'front') { am = along; bm = H - k.d / 2; ew = k.w; ed = k.d; r2 = rot; }
        else if (side === 'back') { am = along; bm = -H + k.d / 2; ew = k.w; ed = k.d; r2 = rot + Math.PI; }
        else {                                                    // 옆줄: 옆 도로를 바라봄
          const sg = side === 'right' ? 1 : -1;
          bm = along; am = sg * (H - k.d / 2); ew = k.d; ed = k.w; r2 = Math.atan2(sg * fz, -sg * fx);
        }
        if (placedL.some(q => Math.abs(q.a - am) < (q.w + ew) / 2 + 0.1 && Math.abs(q.b - bm) < (q.d + ed) / 2 + 0.1)) continue;
        const [wx, wz] = toW(am, bm), sw = f % 2 ? [ed, ew] : [ew, ed];
        if (rectBlocked(wx, wz, sw[0], sw[1])) continue;
        placedL.push({ a: am, b: bm, w: ew, d: ed, side });
        putB(kd, wx, wz, r2);
      }
    };
    line('front', -H, H);
    if (Math.random() < 0.92) line('back', -H, H);
    let top = H, bot = -H;
    for (const q of placedL) { if (q.side === 'front') top = Math.min(top, q.b - q.d / 2); else bot = Math.max(bot, q.b + q.d / 2); }
    line('left', bot + 0.15, top - 0.15);
    line('right', bot + 0.15, top - 0.15);
    // 안뜰: 잔디 화단 + 나무·바위
    {
      let lf = -H, rt = H;
      for (const q of placedL) { if (q.side === 'left') lf = Math.max(lf, q.a + q.w / 2); if (q.side === 'right') rt = Math.min(rt, q.a - q.w / 2); }
      const gapD = top - bot - 1.5, gapW = rt - lf - 1.5;
      if (gapD >= 5 && gapW >= 5) {
        const mb = (top + bot) / 2, ma = (lf + rt) / 2, [gx, gz] = toW(ma, mb), sz = f % 2 ? [gapD, gapW] : [gapW, gapD];
        box(sz[0], 0.4, sz[1], gx, CURB + 0.2, gz, '#7a7f74'); box(sz[0] - 1, 0.1, sz[1] - 1, gx, CURB + 0.43, gz, '#5cc046');
        const gy = CURB + 0.38, lanes = gapD >= 12 ? [-gapD / 4, gapD / 4] : [0];
        for (const ln of lanes) for (let a2 = lf + 3.5; a2 <= rt - 3.5; a2 += 6 + Math.random() * 2.5) {
          const [tx, tz] = toW(a2, mb + ln + (Math.random() - 0.5) * 1.5);
          if (Math.random() < 0.85) treeSpots.push([tx, tz, gy, 'leafy', 2.2 + Math.random() * 0.6]);
          else if (Math.random() < 0.5) putP(Math.random() < 0.6 ? 'bush' : 'flowerBed', tx, tz, f % 2 ? Math.PI / 2 : 0, 1, CURB + 0.48);
          else treeSpots.push([tx, tz, gy + 0.05, 'rock', 2.2 + Math.random() * 1.0]);
          if (Math.random() < 0.35 && a2 + 2.2 < rt - 1.5) { const [rx, rz] = toW(a2 + 2.2, mb + ln + (Math.random() - 0.5) * 2); treeSpots.push([rx, rz, gy + 0.05, 'rock', 1.8 + Math.random() * 0.8]); }
        }
      }
    }
  }
  for (const [name, ms] of pinst) {
    const k = PARK.get(name), im = new THREE.InstancedMesh(k.geo, k.mat, ms.length);
    ms.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false;
    scene.add(im);
  }
  for (const [kd, ms] of inst) {
    const k = CITYP.get(kd), im = new THREE.InstancedMesh(k.geo, k.mat, ms.length);
    ms.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false;
    scene.add(im);
  }
  scene.add(walk.mesh(new THREE.MeshLambertMaterial({ map: T.walk })));

  // 코스 직선 구간 정보: 위치·진행축(x/z) — 육교·가로등·가로수는 축 정렬이라 직선에만
  const straightAt = d => {
    frameAt(d, TF2); const t1 = TF2.t.clone(); frameAt(d - 10, TF3); const ta = TF3.t.clone(); frameAt(d + 10, TF3);
    return Math.abs(t1.x) > 0.999 || Math.abs(t1.z) > 0.999 ? (t1.dot(ta) > 0.999 && t1.dot(TF3.t) > 0.999) : false;
  };
  const occupied = [];                                       // 육교 자리 (가로등·가로수 피함)
  // 육교: 블록 한가운데, 코스를 가로질러. 바닥 높이 7m(추적 카메라가 아래로 지나감), 양쪽 인도에 계단
  const want = Math.max(1, Math.round(trackLen / 220)), cand = [];
  for (let d = 40; d < trackLen - 45; d += 1) {
    if (!straightAt(d)) continue;
    frameAt(d, TF);
    const alongX = Math.abs(TF.t.x) > 0.5, a = alongX ? TF.p.x : TF.p.z;
    const mid = alongX ? Math.round(a / B) * B : (Math.floor(a / B) + 0.5) * B;
    if (Math.abs(a - mid) < 0.5 && !boards.some(b => Math.hypot(b.x - TF.p.x, b.z - TF.p.z) < 16)) cand.push(d);
  }
  for (let k = cand.length - 1; k > 0; k--) { const r = (Math.random() * (k + 1)) | 0; [cand[k], cand[r]] = [cand[r], cand[k]]; }
  const picks = [];
  for (const d of cand) { if (picks.length >= want) break; if (picks.every(q => Math.abs(q - d) > 90)) picks.push(d); }
  const DECK = 7, SPAN = H2 + SIDEWALK, BW = 3.2;
  for (const d of picks) {
    frameAt(d, TF);
    const alongX = Math.abs(TF.t.x) > 0.5, sgn = alongX ? Math.sign(TF.t.x) : Math.sign(TF.t.z);
    const cx = TF.p.x, cz = TF.p.z;
    // 지역 좌표(along = 진행 방향, across = 가로) → 세계 상자
    const ob = (al, ac, w, h, dd, y, c) => alongX ? box(w, h, dd, cx + al, y, cz + ac, c) : box(dd, h, w, cx + ac, y, cz + al, c);
    ob(0, 0, BW, 0.5, 2 * SPAN + 1, DECK + 0.25, '#4f7ea8');                      // 상판
    ob(0, 0, BW + 0.3, 0.25, 2 * SPAN + 1, DECK - 0.1, '#e9edf0');                // 상판 아래 흰 띠
    for (const s2 of [-1, 1]) {
      ob(s2 * (BW / 2 - 0.1), 0, 0.2, 1.2, 2 * SPAN + 1, DECK + 1.1, '#eef1f3');   // 난간
      ob(s2 * (BW / 2 - 0.1), 0, 0.12, 0.9, 2 * SPAN - 1, DECK + 0.95, '#f7cc1e'); // 난간 띠
      // 기둥 (인도 위, 코스 밖)
      ob(0, s2 * (SPAN - 0.6), 0.8, DECK, 0.8, DECK / 2, '#9aa0a6');
      // 계단: 상판 끝에서 진행 방향으로 내려감 (인도 위)
      const ac = s2 * (H2 + 1.6), n = 14, rise = DECK / n, run = 0.62;
      for (let k = 0; k < n; k++) {
        const top = DECK - k * rise;
        ob(BW / 2 + 0.3 + k * run + run / 2, ac, run, top, 2.4, top / 2, k % 2 ? '#b8bec4' : '#c6ccd2');
      }
      ob(BW / 2 + 0.3 + n * run / 2, ac + s2 * 1.25, n * run, 0.9, 0.1, DECK / 2 + 0.6, '#eef1f3');   // 계단 바깥 난간
    }
    occupied.push({ x: cx, z: cz, r: 14 });
  }
  // 가로등 · 가로수: 코스 직선 양쪽 인도, 25m마다 번갈아
  const near = (x, z, r) => occupied.some(o => Math.hypot(o.x - x, o.z - z) < o.r + r) || blocked(x, z, r);
  for (let d = 10, k = 0; d < trackLen + 15; d += 12.5, k++) {
    if (!straightAt(d)) continue;
    frameAt(d, TF);
    for (const side of [-1, 1]) {
      const off = H2 + 1.2, x = TF.p.x + TF.s.x * side * off, z = TF.p.z + TF.s.z * side * off;
      if (near(x, z, 1.2) || !cityOnLot(x, z, 0.6)) continue;   // 가로지르는 도로(교차로) 위는 건너뜀
      if (k % 2 === 0) {
        box(0.3, 6.5, 0.3, x, CURB + 3.25, z, '#5b6470');                          // 기둥
        const hx = x - TF.s.x * side * 0.9, hz2 = z - TF.s.z * side * 0.9;         // 코스 쪽으로 뻗은 등
        box(Math.abs(TF.s.x) > 0.5 ? 2 : 0.25, 0.2, Math.abs(TF.s.z) > 0.5 ? 2 : 0.25, hx, CURB + 6.5, hz2, '#5b6470');
        box(Math.abs(TF.s.x) > 0.5 ? 0.9 : 0.5, 0.25, Math.abs(TF.s.z) > 0.5 ? 0.9 : 0.5,
          x - TF.s.x * side * 1.7, CURB + 6.3, z - TF.s.z * side * 1.7, '#fff3b0');
      } else treeSpots.push([x, z]);
    }
  }
  if (props.length) {
    if (!voxNoise) voxNoise = pixelNoise(8, 8);
    const pg = mergeBoxes(props); pg.userData.keep = false;   // 경기마다 새로 만듦 → 정리 대상
    scene.add(new THREE.Mesh(pg, new THREE.MeshLambertMaterial({ vertexColors: true, map: voxNoise })));
  }
  // 가로수·공원 나무·바위: 숲 템플릿을 도시 크기로 (가로수·화단은 활엽수, 공원은 소나무 포함)
  const { mat, trees, rocks } = sceneryTemplates(), leafy = trees.filter((_, i) => i >= 2), per = new Map();
  for (const [x, z, y = CURB - 0.1, kind = 'leafy', s = 2.0 + Math.random() * 0.4] of treeSpots) {
    const pool = kind === 'rock' ? rocks : kind === 'any' ? trees : leafy, tpl = pool[(Math.random() * pool.length) | 0];
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * Math.PI * 2), new THREE.Vector3(s, s, s));
    if (!per.has(tpl)) per.set(tpl, []); per.get(tpl).push(m);
  }
  for (const [tpl, ms] of per) {
    const im = new THREE.InstancedMesh(tpl.geo, mat, ms.length);
    ms.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false;
    scene.add(im);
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


  const TYPES = [
    { name: 'F1', fn: f1, color: '#d8322a' },        { name: 'GT', fn: gt, color: '#f2f1ec' },
    { name: '스포츠카', fn: sports, color: '#f7cc1e' }, { name: '슈퍼카', fn: supercar, color: '#f27a1a' },
    { name: '세단', fn: sedan, color: '#c3c8cf' },     { name: '캐딜락', fn: cadillac, color: '#7a1f2b' },
    { name: '해치백', fn: hatchback, color: '#3fb5a3' }, { name: '지프', fn: jeep, color: '#5f7a3a' },
    { name: 'SUV', fn: suv, color: '#2c4a7a' },        { name: '스쿨버스', fn: bus, color: '#f5b81c' },
    { name: '경찰차', fn: police, color: '#f2f1ec' },   { name: '택시', fn: taxi, color: '#f5b81c' },
    { name: '소방차', fn: fireTruck, color: '#d8322a' }, { name: '탱크', fn: tank, color: '#5f6e3a', fixed: true },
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
  const sp = CAR.spec(i);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  if (!voxNoise) voxNoise = pixelNoise(8, 8);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: voxNoise });   // 부스트·폭주 발광용 러너별 재질
  const car = carMesh(sp.ti, sp.color, mat); body.add(car);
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
  cfg.map = $('map').value;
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
let sunLight = null, skyDome = null, sunSprite = null, cloudMesh = null, camShake = 0;
let sunTexCache = null;
function setupAtmosphere() {
  const city = !!mapDef().city;
  const horizon = city ? 0xcfe3f2 : 0xc4e6ff, zenith = city ? 0x5b9fe0 : 0x3f9ff2;
  scene.background = new THREE.Color(horizon);
  scene.fog = new THREE.Fog(horizon, 90, 360);
  scene.add(new THREE.HemisphereLight(0xe2f0ff, city ? 0x7a7f8a : 0x6f8a58, 0.8 * Math.PI));   // three 0.160: 물리 단위 조명 (예전 값 × π)
  // 햇빛 + 그림자 (그림자 영역은 매 프레임 카메라 초점으로 옮김)
  sunLight = new THREE.DirectionalLight(0xfff0d6, 0.78 * Math.PI);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(SHADOW_MAP, SHADOW_MAP);
  const sc = sunLight.shadow.camera;
  sc.left = sc.bottom = -SHADOW_R; sc.right = sc.top = SHADOW_R; sc.near = 1; sc.far = 400; sc.updateProjectionMatrix();
  sunLight.shadow.bias = -0.0005; sunLight.shadow.normalBias = 0.05;
  scene.add(sunLight, sunLight.target);
  // 하늘 돔: 지평선 → 천정 그라데이션 (안개 색 = 지평선 색)
  const sg = new THREE.SphereGeometry(700, 24, 14), col = [], cH = new THREE.Color(horizon), cZ = new THREE.Color(zenith), c = new THREE.Color();
  const pos = sg.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const k = clamp(pos.getY(i) / 700, 0, 1);
    c.copy(cH).lerp(cZ, Math.pow(k, 0.55)); col.push(c.r, c.g, c.b);
  }
  sg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  skyDome = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  skyDome.renderOrder = -10; skyDome.frustumCulled = false; skyDome.userData.noShadow = true; scene.add(skyDome);
  // 해 (부드러운 빛 번짐)
  if (!sunTexCache) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,245,1)'); gr.addColorStop(0.16, 'rgba(255,250,220,0.95)');
    gr.addColorStop(0.3, 'rgba(255,240,190,0.35)'); gr.addColorStop(1, 'rgba(255,240,190,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    sunTexCache = new THREE.CanvasTexture(cv); PERSIST.add(sunTexCache);
  }
  sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTexCache, fog: false, depthWrite: false, transparent: true }));
  sunSprite.scale.setScalar(190); sunSprite.renderOrder = -9; scene.add(sunSprite);
}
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
  return { init, add, burst, update, R, get n() { return P.length; }, MAX };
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

function beginRace(r, sd) {
  race = r; seed = sd;
  rng = mulberry32(seed);
  disposeScene();
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true });
    $('stage').appendChild(renderer.domElement);
  }
  $('setup').hidden = true; $('result').hidden = true; $('race').hidden = false;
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
  trackLen = curve.getLength();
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
  buildClouds();
  PFX.init(); confAcc = 0; camShake = 0;
  enableShadows();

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
  sunLight = skyDome = sunSprite = cloudMesh = null;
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
  if (!camera) camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.1, 1500);
  camera.aspect = stageW / stageH; camera.updateProjectionMatrix();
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
    const em = r.fxRage > 0 ? 0x880000 : r.fxBoost > 0 ? 0x775500 : 0x000000;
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
  if (!finishCam && !finishCamSkip && nearFinish()) {     // 장면 전환(컷): 보간 없이 바로 이동
    finishCam = true;
    finishCamPose(camPos, camLook);
  }
  if (finishCam) {
    finishCamPose(TF2.p, TF3.p);                          // 고정 앵글 유지
    camPos.copy(TF2.p); camLook.copy(TF3.p);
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
    const tgt = TF2.p.clone().addScaledVector(TF2.s, 38); tgt.y += 42;
    camPos.lerp(tgt, k); camLook.lerp(TF2.p, k);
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
  if (state === 'countdown') {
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
  renderer.render(scene, camera);
  updateLabels();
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
  $('result').hidden = false;
}
function backToSetup() {
  cancelAnimationFrame(animId);
  disposeScene();
  $('race').hidden = true; $('result').hidden = true;
  showScreen();
}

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
  document.querySelectorAll('.fs').forEach(b => { b.innerHTML = pxHTML('full') + (document.fullscreenElement ? ' 창 모드' : ' 전체화면'); });
});
// 카메라: 1등 추적 → 꼴등 추적 → 전체. 결승 컷 이후에 누르면 고른 시점으로 돌아감(다시 컷하지 않음)
const CAM_CYCLE = [['follow', 'camera', '1등'], ['last', 'turtle', '꼴등'], ['overview', 'map', '전체']];
$('btnCam').onclick = () => {
  const i = (CAM_CYCLE.findIndex(c => c[0] === camMode) + 1) % CAM_CYCLE.length;
  camMode = CAM_CYCLE[i][0];
  $('btnCam').innerHTML = pxHTML(CAM_CYCLE[i][1]) + ' ' + CAM_CYCLE[i][2];
  if (finishCam) { finishCam = false; finishCamSkip = true; }
};
$('btnSpeed').onclick = () => {
  speedMul = speedMul === 1 ? 2 : speedMul === 2 ? 4 : 1;
  $('btnSpeed').innerHTML = pxHTML('ff') + ' ' + speedMul + 'x';
};
$('btnQuit').onclick = backToSetup;
$('btnBack').onclick = backToSetup;
$('btnReplay').onclick = () => beginRace(race, seed);
$('btnAgain').onclick = () => beginRace(race, (Math.random() * 0xFFFFFFFF) >>> 0);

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
  $('itemGuideBtn').onclick = () => { $('itemGuide').hidden = false; };
  $('itemGuideClose').onclick = close;
  $('itemGuide').addEventListener('click', e => { if (e.target === $('itemGuide')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
// 화면은 리볼트 설정 하나뿐 (경기 · 결과는 그 위에 겹쳐 뜸)
function showScreen() {
  $('setup').hidden = false;
  $('names').value = cfg.names; updateCount();
}
// 명단은 입력 즉시 저장
$('names').addEventListener('input', () => { cfg.names = $('names').value; saveCfg(); });

showScreen();

// 나무·바위 복셀 모델은 처음 만들 때 1초 가까이 걸리므로, 페이지가 뜬 뒤 미리 만들어 둔다
setTimeout(() => { try { sceneryTemplates(); } catch (e) {} }, 300);
