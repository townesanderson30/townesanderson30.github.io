// lets  the games functions run
let stage = 0;
//player information about start location and size
let plX = 50;
let plY = 50;
let plWidth = 20;
let plHeight = 20;

//coin locations and radius
const startCoins = [
  { x: 120, y: 50, r: 8 },
  { x: 330, y: 50, r: 8 },
  { x: 440, y: 150, r: 8 },
  { x: 340, y: 175, r: 8 },
  { x: 225, y: 175, r: 8 },
  { x: 90, y: 200, r: 8 },
  { x: 60, y: 300, r: 8 },
  { x: 200, y: 305, r: 8 },
  { x: 340, y: 305, r: 8 },
  { x: 250, y: 425, r: 8 },
];

const coins = [...startCoins];
//wall locations and size
const walls = [
  { x: 0, y: 0, width: 500, height: 25 },
  { x: 0, y: 475, width: 500, height: 25 },
  { x: 0, y: 0, width: 25, height: 500 },
  { x: 475, y: 0, width: 25, height: 500 },
  { x: 75, y: 80, width: 125, height: 40 },
  { x: 250, y: 80, width: 150, height: 40 },
  { x: 160, y: 100, width: 40, height: 140 },
  { x: 160, y: 230, width: 240, height: 40 },
  { x: 100, y: 340, width: 300, height: 40 },
  { x: 250, y: 100, width: 40, height: 75 },
  { x: 250, y: 270, width: 40, height: 75 },
];

function setup() {
    let c = createCanvas(500, 500,)
    c.parent("sketch")
}

function draw() {
    background(220)
    //checks if stage is 0 will be used for more levles in the future
    if (stage==0) {
        movePlayer();
        maze();
        drawCoins();
        collectCoins();
        drawYouWin();
    }
}

function drawCoins(){
stroke(0);
strokeWeight(1.5);
fill(255,225,0);
for (let c of coins) {
    circle( c.x, c.y, c.r*2 );
}
}
function plHitsCoin(cx, cy, r, rx, ry, rw, rh) {
  let nearestX = constrain(cx, rx, rx + rw);
  let nearestY = constrain(cy, ry, ry + rh);
  return dist(cx, cy, nearestX, nearestY) < r;
}
function collectCoins(){
    // .length is length of array. check from last to first
for (let i=coins.length-1; i>=0; i--){
let c=coins[i];
if (plHitsCoin(c.x, c.y, c.r, plX, plY, plWidth, plHeight)){
    //removes coin from position i
    coins.splice(i,1);
}
}
}

function movePlayer(){
    //speed=amount moved newx and new y used for permisions
    let speed= 5;
    let newX=plX;
    let newY=plY;
//arrow key=move 5 pixles
    if (keyIsDown(LEFT_ARROW)) newX-=speed;
    if (keyIsDown(RIGHT_ARROW)) newX+=speed;
    if (keyIsDown(DOWN_ARROW)) newY+=speed;
    if (keyIsDown(UP_ARROW)) newY-=speed;
//check if would hit ex would the new x position with current y work?
    if (!hitsMaze(newX,plY)) plX=newX;
    if (!hitsMaze(plX,newY)) plY=newY;
}

function hitsMaze(x,y){
for (let wall of walls){
    if(
        x < wall.x +wall.width&&
        x+plWidth>wall.x &&
         y< wall.y + wall.height&&
         y+plWidth>wall.y){
            return true;
         }
        }
        return false;
}

function maze(){
    background(255);
    fill(0);
    noStroke();
    for (let wall of walls){
        rect(wall.x, wall.y, wall.width, wall. height);
    }
    stroke(0);
    strokeWeight(2.5);
    fill(255,0,255);
    rect(plX,plY,plWidth,plHeight);
}
function drawYouWin(){
    if( coins.length===0){
        noStroke();
        //see through
        fill(0,0,0,200);
        rect(0,0,width,height);
        fill(0,255,0);
        textAlign(CENTER, CENTER);
        textSize(95);
        text("YOU WIN!",width/2, height/2);
        textSize(36);
        text("Click R to restart",width/2, height/2+110);
    }
}
function resetGame(){
    plX=50;
    plY=50;
    coins.length=0;
    coins.push(...startCoins);
}
function keyPressed() {
    if(key === "r"){
        resetGame();
    }
}