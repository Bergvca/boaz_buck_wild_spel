// Kleuren
const COL = {
  // Buck
  BK_FUR:   '#8B5A2B',
  BK_DARK:  '#5C3310',
  BK_BELLY: '#C49A6C',
  BK_EYE:   '#1a1a1a',
  BK_PATCH: '#1a1a1a',
  BK_NOSE:  '#3d1a0a',
  BK_TOOTH: '#f5f0d0',
  BK_BLADE: '#c8c8c8',

  // Rudy
  RD_BODY:  '#e8e0d0',
  RD_DARK:  '#b8b0a0',
  RD_TEETH: '#fffff0',
  RD_EYE:   '#cc2200',
  RD_GUM:   '#cc6655',
  RD_CLAW:  '#888070',

  // UI
  HP_GREEN: '#22cc44',
  HP_RED:   '#cc2222',
  HP_BG:    '#222222',

  // Achtergrond
  SKY1:  '#1a0a2e',
  SKY2:  '#2a1040',
  ROCK1: '#3a2a50',
  ROCK2: '#2a1a3a',
  ROCK3: '#4a3a60',
  PLANT: '#1a4a20',
  PLANT2:'#2a6a30',
  GROUND:'#3a2a50',
  GLOW:  '#6a00ff33',
};

// Buck idle frame 0 (16×24)
const BUCK_IDLE_0 = [
  [0,0,0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_PATCH,COL.BK_FUR,COL.BK_FUR,COL.BK_EYE,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_PATCH,COL.BK_PATCH,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_NOSE,COL.BK_NOSE,COL.BK_TOOTH,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_DARK,0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,0,0,0,0,0,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

// Buck attack frame (dolk naar voren)
const BUCK_ATTACK = [
  [0,0,0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_PATCH,COL.BK_FUR,COL.BK_FUR,COL.BK_EYE,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_PATCH,COL.BK_PATCH,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_NOSE,COL.BK_NOSE,COL.BK_TOOTH,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_BELLY,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [COL.BK_DARK,COL.BK_FUR,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [COL.BK_DARK,COL.BK_FUR,COL.BK_BLADE,COL.BK_BLADE,COL.BK_BLADE,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0],
  [0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,COL.BK_DARK,COL.BK_FUR,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_DARK,0,0,0,COL.BK_DARK,COL.BK_FUR,COL.BK_DARK,0,0,0,0,0],
  [0,0,0,COL.BK_DARK,0,0,0,0,0,COL.BK_DARK,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

// Rudy idle (52×38) — vereenvoudigde maar herkenbare pixel-art
function buildRudySprite(state) {
  const W = 52, H = 38;
  const grid = Array.from({length: H}, () => Array(W).fill(null));

  const set = (r, c, col) => { if (r>=0&&r<H&&c>=0&&c<W) grid[r][c] = col; };
  const rect = (r1,c1,r2,c2,col) => {
    for (let r=r1;r<=r2;r++) for (let c=c1;c<=c2;c++) set(r,c,col);
  };
  const hline = (r,c1,c2,col) => { for(let c=c1;c<=c2;c++) set(r,c,col); };
  const vline = (c,r1,r2,col) => { for(let r=r1;r<=r2;r++) set(r,c,col); };

  // lichaam
  rect(10,10,30,42, COL.RD_BODY);
  // buik (iets donkerder)
  rect(16,14,28,38, COL.RD_DARK);
  // rug contour
  hline(10,10,42, COL.RD_DARK);
  hline(30,10,42, COL.RD_DARK);
  vline(10,10,30, COL.RD_DARK);
  vline(42,10,30, COL.RD_DARK);

  // kop (rechts, groot)
  rect(2, 30, 18, 51, COL.RD_BODY);
  rect(2, 30, 18, 51, COL.RD_BODY);
  hline(2,30,51, COL.RD_DARK);
  vline(51,2,20, COL.RD_DARK);

  // bovenkaak
  rect(14,36,18,51, COL.RD_BODY);
  hline(14,36,51, COL.RD_DARK);
  // onderkaak
  if (state === 'attack' || state === 'roar') {
    rect(20,36,25,51, COL.RD_BODY);
    hline(25,36,51, COL.RD_DARK);
    // tanden
    for (let c=37;c<=49;c+=3) { set(18,c,COL.RD_TEETH); set(19,c,COL.RD_TEETH); }
    for (let c=37;c<=49;c+=3) { set(20,c,COL.RD_TEETH); set(21,c,COL.RD_TEETH); }
    rect(19,36,20,51, COL.RD_GUM);
  } else {
    rect(18,36,22,51, COL.RD_BODY);
    hline(22,36,51, COL.RD_DARK);
    // gesloten tanden
    hline(19,37,50, COL.RD_TEETH);
    hline(20,37,50, COL.RD_TEETH);
  }

  // oog (rood)
  rect(5,43,8,47, COL.RD_EYE);
  rect(6,44,7,46, '#ff4400');

  // neusgaten
  set(13,48, COL.RD_DARK);
  set(13,50, COL.RD_DARK);

  // kleine armpjes
  rect(20,38,24,42, COL.RD_BODY);
  hline(24,38,42, COL.RD_DARK);
  // klauwen
  set(25,38, COL.RD_CLAW);
  set(25,40, COL.RD_CLAW);
  set(25,42, COL.RD_CLAW);

  // staart (links)
  rect(22,3,28,12, COL.RD_BODY);
  rect(26,0,30,6, COL.RD_BODY);
  hline(30,0,6, COL.RD_DARK);
  hline(22,3,12, COL.RD_DARK);

  // poten
  rect(31,14,37,22, COL.RD_BODY);
  rect(31,30,37,38, COL.RD_BODY);
  hline(37,14,22, COL.RD_DARK);
  hline(37,30,38, COL.RD_DARK);
  // klauwen poten
  for (let c=14;c<=22;c+=3) set(38,c, COL.RD_CLAW);
  for (let c=30;c<=38;c+=3) set(38,c, COL.RD_CLAW);

  return grid;
}

function drawSprite(ctx, spriteData, x, y, scale, flipX) {
  const rows = spriteData.length;
  const cols = spriteData[0].length;
  spriteData.forEach((row, ry) => {
    row.forEach((color, rx) => {
      if (!color) return;
      ctx.fillStyle = color;
      const px = flipX ? x + (cols - 1 - rx) * scale : x + rx * scale;
      ctx.fillRect(px, y + ry * scale, scale, scale);
    });
  });
}

function drawBackground(ctx, parallaxOffset) {
  const W = C.W, H = C.H;

  // lucht gradient
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#0a0518');
  grad.addColorStop(0.6, '#1a0a2e');
  grad.addColorStop(1, '#2a1040');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // verre rotsen (parallax laag 1, langzaam)
  ctx.fillStyle = COL.ROCK1;
  const off1 = (parallaxOffset * 0.2) % W;
  drawRockRow(ctx, -off1, 180, 60, 8);
  drawRockRow(ctx, W - off1, 180, 60, 8);

  // paarse gloed plassen
  [120,300,500,680].forEach((gx, i) => {
    const gy = 300 + i % 2 * 10;
    const rg = ctx.createRadialGradient(gx, gy, 0, gx, gy, 60);
    rg.addColorStop(0, '#6a00ff44');
    rg.addColorStop(1, 'transparent');
    ctx.fillStyle = rg;
    ctx.fillRect(gx - 60, gy - 30, 120, 60);
  });

  // planten/ferns
  ctx.fillStyle = COL.PLANT;
  [50, 150, 450, 600, 750].forEach(px => {
    drawFern(ctx, px, C.GROUND);
  });

  // grondlijn
  const groundGrad = ctx.createLinearGradient(0, C.GROUND, 0, H);
  groundGrad.addColorStop(0, '#3a2a50');
  groundGrad.addColorStop(1, '#1a0a2e');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, C.GROUND, W, H - C.GROUND);

  // grondlijn highlight
  ctx.fillStyle = '#5a3a70';
  ctx.fillRect(0, C.GROUND, W, 2);
}

function drawRockRow(ctx, startX, baseY, maxH, count) {
  for (let i = 0; i < count; i++) {
    const x = startX + i * (C.W / count);
    const h = maxH * (0.4 + ((i * 137) % 100) / 100 * 0.6);
    const w = 30 + ((i * 97) % 60);
    ctx.fillStyle = i % 2 === 0 ? COL.ROCK1 : COL.ROCK2;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x + w * 0.3, baseY - h);
    ctx.lineTo(x + w * 0.7, baseY - h * 0.85);
    ctx.lineTo(x + w, baseY);
    ctx.fill();
  }
}

function drawFern(ctx, x, y) {
  ctx.fillStyle = COL.PLANT;
  for (let i = 0; i < 5; i++) {
    const angle = -90 + (i - 2) * 30;
    const len = 20 - Math.abs(i - 2) * 3;
    const rad = angle * Math.PI / 180;
    ctx.fillRect(
      x + Math.cos(rad) * len * 0.5,
      y - len + Math.sin(rad) * 4,
      4, len * 0.6
    );
  }
  ctx.fillStyle = COL.PLANT2;
  ctx.fillRect(x - 1, y - 8, 3, 8);
}
