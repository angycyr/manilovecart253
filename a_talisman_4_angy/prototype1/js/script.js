/**
 * An Attempt in Warding of Illness
 * Angy
 * 
 * In this pro- 
 */

"use strict";
// ink variables
let ink = {
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    size: 20,
    color: '#ca0505',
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
 * reads inkPos
*/
function draw() {
    inkPos();
}

function keyPressed(){

     // resets the paper
    if (key === 'r'){
        background('#85ccc6');
        drawParchment();

    } 
    // saves the image
    else if (key === 's') {
        saveCanvas(talismanNames[floor(random(0, talismanNames.length))], 'png');
        // print(talismanNames[29])
    }
}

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
    // makes ink 'run out'
    ink.size = ink.size - 0.2

  if (mouseButton.left) {
   drawInkDuo();
  } else if (mouseButton.right) {
    // keeps bringing up right click button menus (fixed)
    drawInkSolo();
  }
}

function mousePressed(){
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
            stroke(ink.color);
            strokeWeight(ink.size)
            line(ink.x, ink.y, ink.px, ink.py);
        }
    }
    stroke(ink.color);
    strokeWeight(ink.size);
    // circle(ink.x, ink.y, ink.size);
    // hmm not continuous enough
}

function drawInkDuo(){
    // only draws within the talisman (include previous position)
        if (ink.x > width/2 - 300 && ink.x < width/2 + 300 && ink.y > height/2 - 500 && ink.y < height/2 + 500) {
        if (ink.px > width/2 - 300 && ink.px < width/2 + 300 && ink.py > height/2 - 500 && ink.py < height/2 + 500) {   
            stroke(ink.color);
            strokeWeight(ink.size)
            // regular lines
            line(ink.x, ink.y, ink.px, ink.py);
            // inverted line on the y axis
            line(width - ink.x, ink.y, width -  ink.px, ink.py);
        }
    }
}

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
