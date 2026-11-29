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
        saveCanvas(talismanNames[talismanNames.length -1], 'png');
        // print(talismanNames[29])
    }
}

function mouseReleased(){
    ink.size = 20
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

    if (!brushSound.playing) {
        brushSound.start();
    } else {
        brushSound.stop();
    }

  if (mouseButton.left) {
   drawInkDuo();
  } else if (mouseButton.right) {
    // keeps bringing up right click button menus (fixed)
    drawInkSolo();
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

