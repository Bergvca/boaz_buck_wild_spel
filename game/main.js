const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let gameState = C.STATES.MENU;
let buck, rudy;
let timeLeft = 99;
let parallaxOffset = 0;
let lastTime = null;
let won = false;

function initFighters() {
  buck = new Buck(80, C.GROUND - C.BUCK.H * C.SCALE);
  rudy = new Rudy(C.W - 80 - C.RUDY.W * C.SCALE, C.GROUND - C.RUDY.H * C.SCALE);
  timeLeft = 99;
  won = false;
}

function checkEndCondition() {
  if (buck.dead || buck.hp <= 0) {
    gameState = C.STATES.LOSE;
    won = false;
  } else if (rudy.dead || rudy.hp <= 0) {
    gameState = C.STATES.WIN;
    won = true;
  } else if (timeLeft <= 0) {
    won = buck.hp >= rudy.hp;
    gameState = won ? C.STATES.WIN : C.STATES.LOSE;
  }
}

function update(dt) {
  if (gameState === C.STATES.PLAYING) {
    timeLeft = Math.max(0, timeLeft - dt);
    parallaxOffset += 1;

    buck.update(dt, rudy);
    rudy.update(dt, buck);

    // zorg dat ze niet overlappen
    if (buck.x + buck.w > rudy.x && buck.x < rudy.x + rudy.w &&
        buck.y + buck.h > rudy.y && buck.y < rudy.y + rudy.h) {
      const overlap = (buck.x + buck.w / 2 < rudy.cx) ? 1 : -1;
      buck.x -= overlap * 2;
      rudy.x += overlap * 2;
    }

    checkEndCondition();
  }
}

function draw() {
  ctx.clearRect(0, 0, C.W, C.H);
  drawBackground(ctx, parallaxOffset);

  if (gameState === C.STATES.MENU) {
    UI.drawMenu(ctx);
    return;
  }

  if (gameState === C.STATES.PLAYING || gameState === C.STATES.WIN || gameState === C.STATES.LOSE) {
    rudy.draw(ctx);
    buck.draw(ctx);
    UI.draw(ctx, buck, rudy, timeLeft);
    // M-toets: muziek aan/uit
    if (Input.wasPressed('KeyM')) Audio.toggle();
  }

  if (gameState === C.STATES.WIN || gameState === C.STATES.LOSE) {
    UI.drawEndScreen(ctx, won);
  }
}

function handleMenuInput() {
  if (Input.wasPressed('Enter') || Input.wasPressed('Space')) {
    initFighters();
    gameState = C.STATES.PLAYING;
    Audio.start();
  }
  if (Input.wasPressed('KeyM')) {
    Audio.toggle();
  }
}

function gameLoop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
  lastTime = timestamp;

  if (gameState === C.STATES.MENU) {
    handleMenuInput();
    parallaxOffset += 0.5;
    drawBackground(ctx, parallaxOffset);
    UI.drawMenu(ctx);
  } else if (gameState === C.STATES.WIN || gameState === C.STATES.LOSE) {
    handleMenuInput();
    draw();
  } else {
    update(dt);
    draw();
  }

  Input.clearJustPressed();
  requestAnimationFrame(gameLoop);
}

Input.init();
Touch.init();
requestAnimationFrame(gameLoop);
