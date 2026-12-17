// sumatrans tiger.js

// Story elements
const chapter = document.getElementById("chapter");
const text = document.getElementById("story-text");
const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");

// the family
const mother = document.getElementById("mother");
const sister = document.getElementById("sister");
const baby = document.getElementById("baby");

// encironments forest
const forest = document.getElementById("forest");
const tree = document.getElementById("tree");
const grove = document.getElementById("grove");
const canopy = document.getElementById("canopy");
const fireflies = document.getElementById("fireflies");
const sunlight = document.querySelector(".sunlight");

//the consequences
const stump = document.getElementById("stump");
const road = document.getElementById("road");
const crossing = document.getElementById("crossing");
const darkness = document.getElementById("darkness");

const help = document.getElementById("help");

let losses = 0;

function dialogue(title, message, label, action) {
    chapter.textContent = title;
    text.textContent = message;
    button1.textContent = label;
    button1.onclick = action;
    button2.hidden = true;
    help.hidden = true;
}

function secondChoice(label, action) {
    button2.hidden = false;
    button2.textContent = label;
    button2.onclick = action;
}

//disappering environment
function loseHabitat() {
    losses++;
    darkness.style.opacity = losses * 0.20;
    if(losses === 1) {
        fireflies.style.opacity = 0;
    }
    if (losses == 2) {
        sunlight.style.opacity = 0;
    }
    if (losses === 3) {
        forest.classList.add("bare");
    }
}

// scene 1 explore
function explore() {
    sister.classList.add("glow");
    dialogue(
        "Our Favorite Tree",
        "My sister and I race to the biggest tree every morning. She always wins, but Mama says one day my little paws will grow big enough to catch her.",
        "Race to the Tree",
        firstDecision
    );
}

// first
function firstDecision() {
    sister.classList.remove("glow");
    dialogue(
        "A Growing Demand",
        "You manage a logging company. Cutting down this section of rainforest would provide more timber and increase profits. However, a family of Sumatran tigers lives here.",
        "Cut Down the Trees",
        cutTrees
    );
    secondChoice(
        "Protect the Forest",
        protectTrees
    );
}

//cutting trees
function cutTrees() {
    loseHabitat();
    tree.style.opacity = "0";
    canopy.style.opacity = "0.3";
   stump.hidden = false;
   dialogue(
        "Where Did It Go?",
        "My sister stopped running today. We reached the place where our tree was supposed to be. I checked everywhere. Can trees move while we're sleeping?",
        "Follow Mama",
        forestJourney
   );
}

//protect trees
function protectTrees() {
    dialogue(
        "Almost Fast Enough",
        "I almost beat my sister today! We rested underneath our favorite tree until Mama called us. Tomorrow, I'm going to win.",
        "Follow Mama",
        forestJourney
    );
}

//Scene 2
function forestJourney() {
    mother.classList.add("glow");
    dialogue(
        "Following Her Footsteps",
        "Mama says the forest is full of secret paths. She teaches us where to find water, where to hide, and how to find our way back home.",
        "Follow Her Footsteps",
        secondDecision
    );
}

//2nd choice
function secondDecision() {
    mother.classList.remove("glow");
    dialogue(
        "A Faster Way Through",
        "You are planning a new road connecting two communities. Building directly through the forest is cheaper, but it will divide an important tiger habitat.",
        "Build the Road",
        buildRoad
    );
    secondChoice(
        "Include a Wildlife Crossing",
        buildCrossing
    );
}

//scene 3


//scene 4

//scene 5



// happy ending
function happyEnding() {
    chapter.textContent = "Can we play again?";
    text.textContent =
        "There you are! I knew I could find everyone. Mama, can we play again tomorrow?";
    darkness.style.opacity = "0";
    document.querySelector(".sunlight").style.opacity = "1";
    document.querySelector(".bubbles").style.opacity = "1";
    document.querySelector(".school1").style.opacity = "1";
    mother.classList.add("glow");
    sister.classList.add("glow");
    brother.classList.add("glow");
    baby.classList.add("glow");
    button1.textContent = "Continue";
    button1.onclick = finalScreen;
}

// missing 1
function missingEnding() {
    chapter.textContent = "Someone is Missing";
    text.textContent =
        "One... two... three... Wait... aren't we missing someone? We should wait for them.";
    darkness.style.opacity = "0.3";
    button1.textContent = "Continue";
    button1.onclick = finalScreen;
}

//missing 2
function lonelyEnding() {
    chapter.textContent = "Keep Calling";
    text.textContent =
        "It's getting really dark. Maybe they can't hear us anymore. Maybe they'll come back if we keep calling.";
    darkness.style.opacity = "0.6";
    document.querySelector(".school2").style.opacity = "0";
    document.querySelector(".bubbles").style.opacity = "0.2";
    button1.textContent = "Send Another Click";
    button1.onclick = lonelyClick;
}

function lonelyClick() {
    baby.classList.add("glow");
    if (mother.style.opacity !="0") {
        mother.classList.add("glow");
    }
    if (sister.style.opacity != "0") {
        sister.classList.add("glow");
    }
    if (brother.style.opacity != "0") {
        brother.classList.add("glow");
    }
    button1.hidden = true;
    setTimeout(lonelyStop, 2000);
}

function lonelyStop() {
    mother.classList.remove("glow");
    sister.classList.remove("glow");
    brother.classList.remove("glow");
    baby.classList.remove("glow");
    text.textContent = "...";
    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = finalScreen;
}

// lonely 
function sadEnding() {
    chapter.textContent = "Are You Still There?";
    text.textContent =
        "You win. I can't find you.";
    darkness.style.opacity = "0.8";
    document.querySelector(".school2").style.opacity = "0";
    document.querySelector(".bubbles").style.opacity = "0";
    document.querySelector(".sunlight").style.opacity = "0";
    button1.textContent = "Call for Mama";
    button1.onclick = callMama;
}

function callMama() {
    baby.classList.add("glow");
    button1.hidden = true;
    setTimeout(nobodyAnswers, 2000);
}

function nobodyAnswers() {
    baby.classList.remove("glow");
    text.textContent =
        "We can stop playing now.";
    button1.hidden = false;
    button1.textContent = "Call Again";
    button1.onclick = callAgain;
}

function callAgain() {
    baby.classList.add("glow");
    text.textContent = "...";
    button1.hidden = true;
    setTimeout(goHome, 3000);
}

function goHome() {
    baby.classList.remove("glow");
    text.textContent = 
        "I'm ready to go home.";
    darkness.style.opacity = "1";
    setTimeout(finalScreen, 5000);
}

//final screen
function finalScreen() {
    chapter.textContent =
        "For you, it was a choice. For them, it was their family.";
    text.textContent = 
        "The vaquita is a critically endangered marine mammal found only in Mexico's northern Gulf of California. Entanglement in fishing nets threatens its survival. When the last vaquita calls, who will answer them?";
    darkness.style.opacity = "1";
    button1.hidden = false;
    button1.textContent = "Play Again";
    button1.onclick = restart;
    button2.hidden = false;
    button2.textContent = "How to Help";
    button2.onclick = howtoHelp;
}

//restart
function restart() {
    location.reload();
}

//how to help
function howtoHelp() {
    chapter.textContent = "How You Can Help";
     text.innerHTML = `
        Protecting Sumatran tigers starts with preserving
        their forests and preventing poaching. You can help
        by choosing products made with sustainable palm oil,
        purchasing certified wood and paper, and supporting
        conservation organizations that protect tigers
        and restore their habitats.

        <br><br>

        Your choices can help protect the place they call home.

        <br><br>

        <a href="https://www.internationaltigerproject.org/donate/"
           target="_blank" rel="noopener">
           Help Save Sumatran Tigers →
        </a>
    `;
    button1.textContent = "Play Again";
    button1.onclick = restart;
    button2.textContent = "Go Back";
    button2.onclick = finalScreen;
}


