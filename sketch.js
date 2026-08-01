// Side Quest 2: Platformer Scene — Celeste theme
// Requirements met: own background image, own character PNG,
// modified platform locations, one custom platform with a unique trigger

let bgImg;
let playerImg;

let player;
let gravity = 0.6;
let jumpForce = -12;
let moveSpeed = 4;

let platforms = [];
let bouncePlatform; // the custom platform with a different mechanic
let bounceForce = -20; // much stronger than a normal jump
let bounceFlashTimer = 0;

function preload() {
  bgImg = loadImage('assets/images/mountain.jpg');
  playerImg = loadImage('assets/images/stitch.jpg');
}

function setup() {
  createCanvas(800, 500);

  player = {
    x: 60,
    y: 400,
    w: 40,
    h: 40,
    vx: 0,
    vy: 0,
    onGround: false
  };

  // Modified platform locations (moved from a default grid layout to a
  // staggered ascending path up the left and right sides of the canvas)
  platforms = [
    { x: 0, y: 460, w: 800, h: 40 },     // ground
    { x: 120, y: 380, w: 120, h: 20 },
    { x: 320, y: 320, w: 100, h: 20 },
    { x: 480, y: 250, w: 120, h: 20 },
    { x: 260, y: 180, w: 100, h: 20 },
    { x: 600, y: 120, w: 140, h: 20 }
  ];

  // Custom platform: landing here triggers a strong bounce instead of a
  // normal stop-and-stand interaction
  bouncePlatform = { x: 40, y: 250, w: 90, h: 20 };
}

function draw() {
  // Background
  image(bgImg, 0, 0, width, height);

  // Platforms
  noStroke();
  fill(90, 70, 60, 220);
  for (let p of platforms) {
    rect(p.x, p.y, p.w, p.h, 4);
  }

  // Custom bounce platform — visually distinct (glowing cyan) so the
  // player can tell it behaves differently before landing on it
  if (bounceFlashTimer > 0) {
    fill(120, 255, 255);
    bounceFlashTimer--;
  } else {
    fill(0, 220, 220);
  }
  rect(bouncePlatform.x, bouncePlatform.y, bouncePlatform.w, bouncePlatform.h, 4);

  // Physics
  player.vy += gravity;
  player.x += player.vx;
  player.y += player.vy;
  player.onGround = false;

  // Movement input
  player.vx = 0;
  if (keyIsDown(LEFT_ARROW)) player.vx = -moveSpeed;
  if (keyIsDown(RIGHT_ARROW)) player.vx = moveSpeed;

  // Collision with normal platforms
  for (let p of platforms) {
    if (
      player.x < p.x + p.w &&
      player.x + player.w > p.x &&
      player.y + player.h > p.y &&
      player.y + player.h < p.y + p.h + player.vy + 1 &&
      player.vy >= 0
    ) {
      player.y = p.y - player.h;
      player.vy = 0;
      player.onGround = true;
    }
  }

  // Collision with the custom bounce platform — different mechanic
  if (
    player.x < bouncePlatform.x + bouncePlatform.w &&
    player.x + player.w > bouncePlatform.x &&
    player.y + player.h > bouncePlatform.y &&
    player.y + player.h < bouncePlatform.y + bouncePlatform.h + player.vy + 1 &&
    player.vy >= 0
  ) {
    player.y = bouncePlatform.y - player.h;
    player.vy = bounceForce; // launch upward instead of standing
    player.onGround = false;
    bounceFlashTimer = 15;
  }

  // Keep player within canvas bounds
  player.x = constrain(player.x, 0, width - player.w);
  if (player.y > height) {
    // fell off the bottom — reset to start
    player.x = 60;
    player.y = 400;
    player.vy = 0;
  }

  // Jump input
  if (keyIsDown(UP_ARROW) && player.onGround) {
    player.vy = jumpForce;
    player.onGround = false;
  }

  // Draw player
  image(playerImg, player.x, player.y, player.w, player.h);

  // HUD
  fill(255);
  noStroke();
  textSize(14);
  textAlign(LEFT, TOP);
  text('Arrow keys to move, UP to jump. Cyan platform = super bounce.', 10, 10);
}