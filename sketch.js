// Spokes at 2603080930
let hooks;
let spokeObject; // array of spoke objects

function setup() {
  createCanvas(windowWidth, windowHeight);
  hooks = 90;
  spokeObject = [];
  createSpokeObjects();
} // end setup

function draw() {
  translate(width / 2, height / 2);
  background('lightblue');
  strokeWeight(2);
  spokeObject[0].drawSpokes(1);
  spokeObject[1].drawSpokes(2);
  spokeObject[2].drawSpokes(0);
  spokeObject[3].drawSpokes(0);
  spokeObject[3].drawSpokes(1);
  spokeObject[3].drawSpokes(2);
  for (let i = 0; i < spokeObject.length; i++) {
    spokeObject[i].rotateHooks();
    spokeObject[i].modRadius();
    //spokeObject[i].moveCenter(); Dislike - makes jerky even with small moves
  } // end for i
} // end draw

function drawLine(v1, v2) {
  line(v1.x, v1.y, v2.x, v2.y);
}

function mousePressed() {
  let fs = fullscreen();
  fullscreen(!fs);
}

function printVector(v) {
  print("    Vector parameters:", v.x, v.y);
}

function windowResized() {
  // Adjusts the canvas size to the new dimensions of the preview pane
  resizeCanvas(windowWidth, windowHeight);
}

function createSpokeObjects() { //} individually, to give own parameters
  spokeObject[0] = new Spoke(
    createVector(120, -80), // center
    30, //  radius
    'red', // shade of spoke lines originating here
    200, // rotRate
    100 // radRate
  );
  spokeObject[1] = new Spoke(
    createVector(-350, 20),
    50, // radius
    'magenta',
    -300, // rotRate
    80 // radRate
  );
  spokeObject[2] = new Spoke(
    createVector(-80, 90),
    100,
    'blue',
    400, // rotRate
    50 // radRate
  );
  spokeObject[3] = new Spoke(
    createVector(400, -20),
    120,
    color(200, 40, 230),
    -100, // rotRate
    40 // radRate
  );
  for (let i = 0; i < spokeObject.length; i++) {
    spokeObject[i].fillHookArray();
  }
} // end createSpokeObjects();

class Spoke {
  constructor(tempcenter, tempradius, tempshade, temprotrate, tempradrate) {
    this.center = tempcenter;
    this.radius = tempradius;
    this.shade = tempshade;
    this.rotRate = temprotrate; // rotation rate
    this.radRate = tempradrate;
    this.vecArray = []; // array of circle edge vectors  
  }  // end constructor

  fillHookArray() {
    print("Entering fillHookArray");
    for (let i = 0; i < hooks; i++) {
      this.vecArray[i] = createVector(
        cos(i * TWO_PI / hooks) * this.radius,
        sin(i * TWO_PI / hooks) * this.radius);
      this.vecArray[i].add(this.center); // move everything off 0,0 a little
    } // end for i
  } // endfillHookArray

  drawSpokes(t) { // draw spokes between this and spokeObject[t]
    for (let i = 0; i < hooks; i++) {
      stroke(this.shade);
      drawLine(this.vecArray[i], spokeObject[t].vecArray[i]);
    } // end for i
  } // end drawSpokes

  rotateHooks() { // rotate hooks
    for (let i = 0; i < hooks; i++) {
      this.vecArray[i] = createVector(
        //cos(i * TWO_PI / hooks + frameCount / this.rotRate) * this.radius,
        //sin(i * TWO_PI / hooks + frameCount / this.rotRate) * this.radius);
        cos(i * 1.1 * TWO_PI / hooks + frameCount / this.rotRate) * (this.radius + i / 4),
        sin(i * TWO_PI / hooks + frameCount / this.rotRate) * (this.radius + i / 4));
      this.vecArray[i].add(this.center); // move everything off 0,0 a little
    } // end for i
  } // end modRotate()

  modRadius() {
    let wave = sin(frameCount / this.radRate);
    this.radius = map(wave, -1, 1, 20, 400); // 20, 400 based on screen size
  }

  moveCenter() {
    // this.center.x += random(-1, 1);
    // this.center.y += random(-.5, .5);

    // this.center.x = map(noise(tx), 0, 1, 50, width - 50);
    // let y = map(noise(ty), 0, 1, 50, height - 50);
  } // end moveCenter()



} // end class Spoke


