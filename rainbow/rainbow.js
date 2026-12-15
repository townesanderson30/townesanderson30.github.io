let xPositions = [
  40,
  60,
  80,
  100,
  120,
  140,
  160,
  180,
  200,
  220,
  240,
  260,
  280,
  300,
  320,
  340,
  360,
  380,
  400,
];
let yPositions = [
  0,
  1,
  2,
  4,
  8,
  16,
  32,
  64,
  128,
  192,
  240,
  248,
  252,
  254,
  255,
  255,
  255.5,
  255.75,
  255.825,
];
let offset = 0;
function setup() {
  let c = createCanvas(600, 600);
  c.parent("sketch")
  frameRate(12);
}

function draw() {
  offset = offset + 1;
  offset = offset % 5;
   circleSize = mouseX/3;
  if (keyIsDown(RIGHT_ARROW)) {
    xPositions = xPositions.map((x) => x + 50);
  }
  if (keyIsDown(LEFT_ARROW)) {
    xPositions = xPositions.map((x) => x - 50);
  }
  if (keyIsDown(DOWN_ARROW)) {
    yPositions = yPositions.map((x) => x + 50);
  }
  if (keyIsDown(UP_ARROW)) {
    yPositions = yPositions.map((x) => x - 50);
    
  }
  background(220);
  circle(xPositions[offset + 0], yPositions[offset + 0], circleSize);
  fill("red");
  circle(xPositions[offset + 1], yPositions[offset + 1], circleSize);
  fill("orange");
  circle(xPositions[offset + 2], yPositions[offset + 2], circleSize);
  fill("yellow");
  circle(xPositions[offset + 3], yPositions[offset + 3], circleSize);
  fill("green");
  circle(xPositions[offset + 4], yPositions[offset + 4], circleSize);
  fill("blue");
  circle(xPositions[offset + 5], yPositions[offset + 5], circleSize);
  fill("indigo");
  circle(xPositions[offset + 6], yPositions[offset + 6], circleSize);
  fill("violet");
  circle(xPositions[offset + 7], yPositions[offset + 7], circleSize);
  fill("red");
  circle(xPositions[offset + 8], yPositions[offset + 8], circleSize);
  fill("orange");
  circle(xPositions[offset + 9], yPositions[offset + 9], circleSize);
  fill("yellow");
  circle(xPositions[offset + 10], yPositions[offset + 10], circleSize);
  fill("green");
  circle(xPositions[offset + 11], yPositions[offset + 11], circleSize);
  fill("blue");
  circle(xPositions[offset + 12], yPositions[offset + 12], circleSize);
  fill("indigo");
  circle(xPositions[offset + 13], yPositions[offset + 13], circleSize);
  fill("violet");
  circle(xPositions[offset + 14], yPositions[offset + 14], circleSize);
  fill("red");
  circle(xPositions[offset + 15], yPositions[offset + 15], circleSize);
  fill("orange");
  circle(xPositions[offset + 16], yPositions[offset + 16], circleSize);
  fill("yellow");
  circle(xPositions[offset + 17], yPositions[offset + 17], circleSize);
  fill("green");
  circle(xPositions[offset + 18], yPositions[offset + 18], circleSize);
}
