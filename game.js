const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

/* ------------------ CONSTANTS ------------------ */
const CANVAS_W = canvas.width;
const CANVAS_H = canvas.height;

const PLAYER_W = 800;
const PLAYER_H = 600;
const SPEED = 4;

/* ------------------ IMAGES ------------------ */
const images = {};
const load = (name) => {
  const img = new Image();
  img.src = `assets/${name}`;
  images[name] = img;
};

[
  "bg.png",
  "idle.png",
  "idle_sunglasses.png",
  "idle_tennis.png",
  "walk_left_1.png",
  "walk_left_2.png",
  "walk_right_1.png",
  "walk_right_2.png",
  "tennis_racket.png",   // ✅ FIXED NAME
  "tv_off.png",
  "tv_1.png",
  "tv_2.png",
  "tv_3.png",
  "tv_4.png"
].forEach(load);

/* ------------------ PLAYER ------------------ */
const player = {
  x: 200,
  y: CANVAS_H - PLAYER_H,
  dir: "idle",
  frame: 0,
  tick: 0,
  sunglasses: false,
  tennis: false
};

/* ------------------ OBJECTS ------------------ */
const racket = {
  x: 1063,
  y: 201,
  w: 129,
  h: 273
};

const tv = {
  x: (CANVAS_W / 2) - (315 / 2),
  y: 50,
  w: 315,
  h: 182,
  channel: 0
};

/* ------------------ INPUT ------------------ */
const keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;

  if (e.key === "ArrowUp" && !player.tennis) {
    player.sunglasses = !player.sunglasses;
  }

  if (e.key === " ") {
    handleInteraction();
  }
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

/* ------------------ INTERACTION ------------------ */
function handleInteraction() {
  // Tennis racket
  if (isNear(player, racket)) {
    player.tennis = !player.tennis;
    player.sunglasses = false;
  }

  // TV
  if (isNear(player, tv)) {
    tv.channel = (tv.channel + 1) % 5;
  }
}

function isNear(a, b) {
  return (
    a.x + PLAYER_W / 2 > b.x - 50 &&
    a.x + PLAYER_W / 2 < b.x + b.w + 50
  );
}

/* ------------------ UPDATE ------------------ */
function update() {
  let moving = false;

  if (keys["ArrowLeft"] && !player.tennis) {
    player.x -= SPEED;
    player.dir = "left";
    moving = true;
  }

  if (keys["ArrowRight"] && !player.tennis) {
    player.x += SPEED;
    player.dir = "right";
    moving = true;
  }

  if (!moving) {
    player.dir = "idle";
    player.frame = 0;
  }

  player.tick++;
  if (player.tick > 10) {
    player.frame = (player.frame + 1) % 2;
    player.tick = 0;
  }

  // boundaries
  player.x = Math.max(
    -200,
    Math.min(player.x, CANVAS_W - PLAYER_W + 200)
  );
}

/* ------------------ DRAW ------------------ */
function drawPlayer() {
  let img;

  if (player.tennis) {
    img = images["idle_tennis.png"];
  } else if (player.sunglasses) {
    img = images["idle_sunglasses.png"];
  } else if (player.dir === "left") {
    img = images[`walk_left_${player.frame + 1}.png`];
  } else if (player.dir === "right") {
    img = images[`walk_right_${player.frame + 1}.png`];
  } else {
    img = images["idle.png"];
  }

  ctx.drawImage(img, player.x, player.y, PLAYER_W, PLAYER_H);
}

function drawTV() {
  let img = images["tv_off.png"];
  if (tv.channel > 0) img = images[`tv_${tv.channel}.png`];
  ctx.drawImage(img, tv.x, tv.y, tv.w, tv.h);
}

/* ------------------ LOOP ------------------ */
function loop() {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.drawImage(images["bg.png"], 0, 0, CANVAS_W, CANVAS_H);
  drawTV();

  // ✅ RACKET DRAW (NOW WORKS)
  ctx.drawImage(
    images["tennis_racket.png"],
    racket.x,
    racket.y,
    racket.w,
    racket.h
  );

  drawPlayer();

  update();
  requestAnimationFrame(loop);
}

loop();