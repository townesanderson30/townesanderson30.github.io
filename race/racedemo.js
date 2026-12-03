function drawRacer(x,y) {}

let racerXs = [30, 50, 30, 30, 30, 30, 30];
let startY = 50;
let yStep = 60;
let finishX = 560;
let speed = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,50]
function setup() {
  createCanvas(600, startY + yStep * racerXs.length);
}

function draw() {
  background(240);

  line(finishX, 0, finishX, height);

  for (let i = 0; i < racerXs.length; i++) {
    let y = startY + yStep * i;

    if (racerXs[i] < finishX) {
      racerXs[i] += random(speed);
    }

    circle(racerXs[i], y, 24);
  }
}

function mouseReleased() {
  let leader = 0;
  let last = 0;

  for (let i = 1; i < racerXs.length; i++) {
    if (racerXs[i] > racerXs[leader]) {
      leader = i;
    }
    if (racerXs[i] < racerXs[last]) {
      last = i;
    }
  }

  racerXs[leader] = racerXs[last];
}