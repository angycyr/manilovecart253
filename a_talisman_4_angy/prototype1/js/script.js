/**
 * An Attempt in Warding of Illness
 * Angy
 * 
 * project made for 2026 fall cart253
 * 
 * its a talisman making simulation. 
 * 
 * how to play!
 * right click for single stroke
 * left click for double stroke.
 * r to reset and return to drawing
 * s to save to pc
 * d to display the wall of talismans
 */

"use strict";
// ink variables
let ink = {
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    size: 20,
    colour: '#ca0505',
}

let talismanNames =[
    'CureMe', 'MyNoseIsStuffy', 'ICantBreathe', 'MyHeadHurts', 'ICanHearAringingInMyEar', 
    'FoodTasteLikeBad', 'ICantThink', 'MyKneeIsSweating', 'LeeakingNose', 'ScratchyThroat', 
    'HivesHivesHives', 'IveLostMySenseOfSmell', 'IWantToSleepButICant', 'OnMyLastLegs',
    'ThisMortalBodyIsMyPurtagory', 'LightHurts', 'NoAmountOfWaterIDrinkWillMakeTheDrynessOfMyThroatGoAway',
    'IveGoneThroughTwoEntireTissueBoxes', 'SalineWaterIsAllICanTake', 'FourYearsWorthOfFatigueIsCatchingUpToME',
    'ThisIsTheEnd', 'WritingMyWillOnTissuesWillMucusAsTheInk', 'EverythingItches', 'INoLongerWantToHaveSkin',
    'HeresToMyReincarnationInAnotherWorld', 'IShouldHaveStartedGingerShotsBackInNovember', 'ICantTellIfItsSweatorBlood', 
    'MyEyesCantFocus', 'IMustHaveDoneSomePrettyMessedUpThingsInMyPastLifeToHaveBeenGivingThisMuchBadLuck', 
]

let brushSound = undefined;

async function preload(){
    brushSound = await loadSound("../assets/sounds/brush.mp3")
}

/**
 * create a canvas and draw a parchment
*/
async function setup() {
    let canvas = createCanvas(720, 1280);
    // document.addEventListener('contextmenu', event => event.preventDefault());
    canvas.elt.oncontextmenu = () => false; 
    rectMode(CENTER);

    await preload();

    background('#85ccc6');
    drawParchment();

    setupStrokes();
    strokeOrder();
}


/**
 * reads inkPos and looks for wall event (not really an event)
*/
function draw() {
    if (showingWall) {
        displayWall();
    } else {
        inkPos();
    }

    // print(mouseX, mouseY);
}

// handles shortkeys: r for reset, s for save, d for display wall
function keyPressed(){

     // resets the paper and brings back the drawing ui when on the wall
    if (key === 'r'){
        showingWall = false;

        background('#85ccc6');
        drawParchment();

    } 
    // saves the image (both talisman and display wall)
    else if (key === 's') {
        saveCanvas(talismanNames[floor(random(0, talismanNames.length))], 'png');
        // print(talismanNames[29])
    }

    else if (key === 'd' && !showingWall) {
        displayWork();
    }
}

//resets the ink size and moves to the next stroke
function mouseReleased(){
    ink.size = 20
    if (currentStroke < strokes.length - 1) {
        currentStroke++;
        strokeOrder();
    }
}

// makeds the parchment
function drawParchment(){
    push();
    fill('#f0df80');
    stroke('#b9956b');
    strokeWeight(4);
    rect(width/2, height/2, 600, 1000);
    pop();
}

// draws the ink based on mousebutton.direction
function mouseDragged() {
// prevents drawing on the wall
    if (showingWall) {r
        return;
    }

    // makes ink 'run out'
    ink.size = ink.size - 0.2

  if (mouseButton.left) {
   drawInkDuo();
  } else if (mouseButton.right) {
    // keeps bringing up right click button menus (fixed)
    drawInkSolo();
  }
}

// plays brush sound
function mousePressed(){
    if (showingWall) {
        return;
    }

    if (!brushSound.playing) {
        brushSound.start();
    } else {
        brushSound.stop();
    }
}


// connects the mouse coords to the ink coords
function inkPos() {
    ink.x = mouseX;
    ink.y = mouseY;
    ink.px = pmouseX;
    ink.py = pmouseY;
}

function drawInkSolo(){
    // only draws within the talisman (include previous position)
    if (ink.x > width/2 - 300 && ink.x < width/2 + 300 && ink.y > height/2 - 500 && ink.y < height/2 + 500) {
        if (ink.px > width/2 - 300 && ink.px < width/2 + 300 && ink.py > height/2 - 500 && ink.py < height/2 + 500) {   
            stroke(ink.colour);
            strokeWeight(ink.size)
            line(ink.x, ink.y, ink.px, ink.py);
        }
    }
    stroke(ink.colour);
    strokeWeight(ink.size);
    // circle(ink.x, ink.y, ink.size);
    // hmm not continuous enough
}

function drawInkDuo(){
    // only draws within the talisman (include previous position)
        if (ink.x > width/2 - 300 && ink.x < width/2 + 300 && ink.y > height/2 - 500 && ink.y < height/2 + 500) {
        if (ink.px > width/2 - 300 && ink.px < width/2 + 300 && ink.py > height/2 - 500 && ink.py < height/2 + 500) {   
            stroke(ink.colour);
            strokeWeight(ink.size)
            // regular lines
            line(ink.x, ink.y, ink.px, ink.py);
            // inverted line on the y axis
            line(width - ink.x, ink.y, width -  ink.px, ink.py);
        }
    }
}
// stroke order related vars
let strokes = []

let currentStroke = 0;

function setupStrokes(){
    strokes = [
    // house frame (together)
    [
        [width/2, 180, 112, 250],
        [112, 250, 106, 1000],
        [width/2, 180, width-112, 250],
        [width-112, 250, width-106, 1000]
    ],

    // pin 平 (individual)
    [[270, 361, width-270, 361]],
    [[258, 400-10, 294, 434-10]],
    [[407, 426-10, 444, 412-10]],
    [[244, 450, width-244, 450]],
    [[width/2, 359, width/2, 597]],

    // an 安
    [[378, 654, 351, 693]],

    // together
    [
        [240, 700, width-240, 700],
        [215, 729, 240, 700],
        [width-240, 700, 484, 715]
    ],

    // individual
    [[200, 770, width-200, 770]],

    // together
    [
        [335, 728, 276, 832],
        [276, 832, 410, 891]
    ],

    // individual
    [[400, 752, 292, 888]]
];
}
function strokeOrder(){
    push();

    if (currentStroke < strokes.length) {
        stroke('#837e7e81');
        strokeWeight(10);

        let currentGroup = strokes[currentStroke];

        for (let s of currentGroup) {
            line(s[0], s[1], s[2], s[3]);
        }
    }
    pop();
}
// code basically copied 1:1 from a demo pippin showed me in class

// display related vars
const myTalismans =[]
let showingWall = false;

// saveds the talisman
function displayWork (){
    const savedTalisman = get(width/2 - 300, height/2 - 500, 600, 1000);
    myTalismans.push(savedTalisman);

    showingWall = true;
}

// displays the wall with the talismans
function displayWall() {
    background('#b8d6e0');

    // draws the talismans on the wall
    for (let i = 0; i < myTalismans.length; i++) {

        let x = 60 + (i % 3) * 220;
        let y = 100 + floor(i / 3) * 350;
        
        // to add a border to the talisman
        stroke('#b9956b');
        strokeWeight(4);
        rect(x+75, y+133.5, 150, 267);

        image(myTalismans[i], x, y, 150, 267);
    }

    // decorations
    drawTable();
    displayTableDecorations();
}
// draws the deco and sets the coords for them
function displayTableDecorations(){
    drawParchmentOnTable(250, 1210);
    drawInkDishOnTable(400, 1180);
    drawBrushStandOnTable(600, 1100);
    drawBrushOnTable(530, 1135, ink.colour);
    drawBrushOnTable(560, 1135, '#1d1b1d');
    drawBrushOnTable(590, 1135, '#b9a47c');
    drawBrushOnTable(620, 1135, '#b9a47c');
    drawBrushOnTable(650, 1135, '#b9a47c');
    drawBrushOnTable(680, 1135, '#b9a47c');
}

function drawTable(){
    // this table is nailed to the floor, thats why it doesn't have a translate feature and its definetly not because i was too lazy
    push();
    fill('#85ccc6');
    stroke('#628683');
    strokeWeight(4);
    rect(360, 1200, width, 160);
    pop();
}


function drawParchmentOnTable(x,y){
    push();
    translate(x, y);
// parchment
    fill('#f0df80');
    stroke('#b9956b');
    strokeWeight(4);
    quad(-50, -25, 50, -25, 70, 30, -70, 30);

    pop();
}

function drawInkDishOnTable(x,y){
    push();
    translate(x, y);

    // dish body
    fill('#34312d');
    stroke('#1e211f');
    strokeWeight(3);
    ellipse(0, 0, 100, 48);

    // inner rim
    fill('#77736a');
    ellipse(0, -5, 82, 34);

    // ink
    stroke('#971717');
    fill(ink.colour);
    ellipse(0, -7, 65, 23);

    pop();
}

function drawBrushOnTable(x,y, colour){
    push();

    translate(x, y);
    rotate(0);

    // brush handle
    fill('#8b542e');
    stroke('#53351f');
    strokeWeight(2);
    rect(0, -55, 13, 100, 4);

    // metal collar
    noStroke();
    fill('#b9a47c');
    rect(0, -5, 16, 12);

    // bristles
    fill(colour);
    triangle(-7, 0, 7, 0, 0, 38);

    pop();
}

function drawBrushStandOnTable(x,y){
    push();
    translate(x,y);

    fill('#8b542e');
    stroke('#53351f');
    strokeWeight(3);

    // base
    rect(0, 40, 220, 25, 5);

    // supports
    rect(-90, -5, 18, 100, 3);
    rect(90, -5, 18, 100, 3);

    // top bar
    rect(0, -55, 220, 18, 3);

    pop();
}