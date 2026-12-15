function setup() {
 let c = createCanvas(400, 400);
 c.parent("sketch")
}
function draw() {
  let dotX = mouseX;
  let dotY = mouseY;
  background(240);
  noStroke();
circle()
  // Replace this fill with your stripe if/else.
  if (dotX > 100 && dotX < 300) {
    fill("green");
  } else {
    fill("lightgrey");
  }
  rect(100, 0, 200, 400);

  // Replace this fill with your warning-light if/else.
  if (dotX < 40 || dotX > 360 || dotY < 40 || dotY > 360) {
    fill("red");
  } else {
    fill("lightgray");
  }
  rect(10, 10, 24, 24);

  fill("black");
  textSize(14);
  text("EDGE", 40, 28);
  text("STRIPE", 170, 390);
  circle(dotX, dotY, 16);
}