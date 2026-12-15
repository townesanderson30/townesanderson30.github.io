let redSticker = {
  x: 100,
  y: 160,
  color: "red",
};
let greenSticker = {
  x: 300,
  y: 160,
  color: "green",
};
let blueSticker = {
  x: 500,
  y: 160,
  color: "blue",
};
function setup() {
  let c = createCanvas(600, 300);
  c.parent("sketch")
}
function drawAntenna(sticker) {
  push();
  stroke(sticker.color);
  line(sticker.x, sticker.y - 50, sticker.x, sticker.y - 90);
  pop();
}
function drawAntc(sticker) {
  fill(sticker.color);
  circle(sticker.x, sticker.y - 90, 20);
}
function drawEyes(sticker) {
  fill("black");
  circle(sticker.x - 20, sticker.y - 10, 20);
  circle(sticker.x + 20, sticker.y - 10, 20);
}
function drawEyething(sticker) {
  fill(sticker.color);
  circle(sticker.x - 20, sticker.y - 10, 10);
  circle(sticker.x + 20, sticker.y - 10, 10);
}
function drawMouth(sticker) {
  fill("black");
  arc(sticker.x, sticker.y + 15, 30, 25, 0, PI);
}
function drawSticker(sticker) {
  fill(sticker.color);
  circle(sticker.x, sticker.y, 100);
  drawAntenna(sticker);
  drawEyes(sticker);
  drawEyething(sticker);
  drawMouth(sticker);
  drawAntc(sticker);
}

function draw() {
  background(280);
  drawSticker(redSticker);
  drawSticker(blueSticker);
  drawSticker(greenSticker);
}
