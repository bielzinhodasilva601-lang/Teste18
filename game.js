const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ========================
// PLAYER
// ========================
let player = {
  x: 100,
  y: canvas.height - 150,
  w: 50,
  h: 50,
  vx: 0,
  vy: 0,
  speed: 5,
  jumping: false
};

// ========================
// CONTROLE MOBILE (SEGURAR)
// ========================
let movingRight = false;
let movingLeft = false;

document.getElementById("rightBtn").addEventListener("touchstart", () => movingRight = true);
document.getElementById("rightBtn").addEventListener("touchend", () => movingRight = false);

document.getElementById("leftBtn").addEventListener("touchstart", () => movingLeft = true);
document.getElementById("leftBtn").addEventListener("touchend", () => movingLeft = false);

document.getElementById("jumpBtn").addEventListener("touchstart", () => {
  if (!player.jumping) {
    player.vy = -12;
    player.jumping = true;
  }
});

// ========================
// GRAVIDADE
// ========================
let gravity = 0.6;

// ========================
// CAMERA (SCROLL)
// ========================
let cameraX = 0;

// ========================
// INIMIGOS (OBSTÁCULOS)
// ========================
let enemies = [
  { x: 600, y: canvas.height - 100, w: 40, h: 40 },
  { x: 1200, y: canvas.height - 100, w: 40, h: 40 }
];

// ========================
// PÉTALAS
// ========================
let petals = [];

function createPetal() {
  petals.push({
    x: player.x,
    y: player.y,
    vx: Math.random() * 2 - 1,
    vy: Math.random() * -2,
    life: 60
  });
}

// ========================
// BACKGROUND ANIMADO
// ========================
let bgOffset = 0;

function drawBackground() {
  // céu
  ctx.fillStyle = "#87CEEB";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // montanhas (parallax)
  for (let i = 0; i < 5; i++) {
    let x = (i * 400) - (cameraX * 0.2);
    ctx.fillStyle = "#6ab04c";
    ctx.beginPath();
    ctx.moveTo(x, canvas.height - 100);
    ctx.lineTo(x + 200, canvas.height - 300);
    ctx.lineTo(x + 400, canvas.height - 100);
    ctx.fill();
  }

  // nuvens animadas
  bgOffset += 0.3;

  for (let i = 0; i < 5; i++) {
    let x = (i * 300) - (bgOffset % 1500);
    let y = 100 + i * 20;

    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.arc(x + 30, y, 25, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ========================
// UPDATE
// ========================
function update() {

  // movimento
  if (movingRight) player.vx = player.speed;
  else if (movingLeft) player.vx = -player.speed;
  else player.vx = 0;

  player.x += player.vx;

  // gravidade
  player.vy += gravity;
  player.y += player.vy;

  // chão
  if (player.y > canvas.height - 150) {
    player.y = canvas.height - 150;
    player.vy = 0;
    player.jumping = false;
  }

  // câmera segue player
  cameraX = player.x - 100;

  // pétalas ao andar
  if (movingRight || movingLeft) {
    if (Math.random() < 0.3) createPetal();
  }

  // atualizar pétalas
  petals.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.life--;
  });

  petals = petals.filter(p => p.life > 0);
}

// ========================
// DRAW
// ========================
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBackground();

  // PLAYER
  ctx.fillStyle = "pink";
  ctx.fillRect(player.x - cameraX, player.y, player.w, player.h);

  // INIMIGOS
  ctx.fillStyle = "red";
  enemies.forEach(e => {
    ctx.fillRect(e.x - cameraX, e.y, e.w, e.h);
  });

  // PÉTALAS
  ctx.fillStyle = "pink";
  petals.forEach(p => {
    ctx.globalAlpha = p.life / 60;
    ctx.fillRect(p.x - cameraX, p.y, 5, 5);
    ctx.globalAlpha = 1;
  });
}

// ========================
// LOOP PRINCIPAL
// ========================
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();