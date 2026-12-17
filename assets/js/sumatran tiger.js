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
function buildRoad() {
    loseHabitat();
    road.hidden = false;
    sister.classList.add("far");
    dialogue(
        "The Other Side",
        "There's a strange gray path cutting through our forest. My sister is standing on the other side. I want to run to her, but Mama won't let me.",
        "Call for Her",
        separated
    );
}
function separated() {
    sister.classList.add("gone");
    dialogue(
        "Wait for Me",
        "I called for my sister until my throat hurt. The loud things kept passing between us. When they finally stopped, I couldn't see her anymore.",
        "Continue",
        thirdDecision
    );
}
function buildCrossing() {
    road.hidden = false;
    crossing.hidden = false;
    dialogue(
        "A Path Between Us",
        "Mama found a little green path above the strange road. My sister waited for me on the other side. For once, she let me finish first.",
        "Continue",
        thirdDecision
    );
}

//scene 4
function thirdDecision() {
    dialogue(
        "Room to Grow",
        "You own a palm oil company. Expanding into the remaining rainforest could increase production. Using already cleared land would require additional planning and investment.",
        "Clear the Remaining Forest",
        expandPlantation
    );
    secondChoice(
        "Use Already Cleared Land",
        preserveForest
    );
}
function expandPlantation() {
    loseHabitat();
    canopy.style.opacity = 0;
    grove.style.opacity = 0;
    tree.style.opacity = 0;
    stump.hidden = false;
    mother.classList.add("gone");
    dialogue(
        "Another Home",
        "Mama told me to wait while she looked for somewhere safe for us to sleep. She promised she would come back before it got dark.",
        "Wait for Mama",
        waitForMama
    );
}

function waitForMama() {
    dialogue(
        "It's Getting Late",
        "I stayed exactly where Mama left me. I didn't wander. I didn't make a sound. I was really good today.",
        "Keep Waiting",
        ending
    );
}

function preserveForest() {
    dialogue(
        "Somewhere Safe",
        "Mama found a quiet place beneath the leaves. She curled her tail around me and told me it was safe to close my eyes.",
        "Rest Beside Mama",
        ending
    );
}
//scene 5
function ending() {
    if (losses === 0) {
        happyEnding();
    }
    else if (losses === 1) {
        missingEnding();
    }
    else if (losses === 2) {
        lonelyEnding();
    }
    else {
        sadEnding();
    }
}

//happy ending
function happyEnding() {
    mother.classList.add("glow");
    sister.classList.add("glow");
    baby.classList.add("glow");
    dialogue(
        "Home",
        "Tomorrow, my sister and I will race again. Mama will be waiting underneath our favorite tree. Maybe one day I'll be big enough to find my own home. But for now, I like this one.",
        "Continue",
        finalScreen
    );
}

// missing 1
function missingEnding() {
    dialogue(
        "Something Has Changed",
        "The forest feels different now. I still remember how everything looked yesterday. I wonder how many things can change before a place stops feeling like home.",
        "Continue",
        finalScreen
    );
}

//lonely
function lonelyEnding() {
    dialogue(
        "A Smaller World",
        "Mama always said the forest was bigger than I could imagine. I used to believe her. Now every path seems to end before I'm ready to stop walking.",
        "Continue",
        finalScreen
    );
}

//sad ending
function sadEnding() {
    dialogue(
        "Where Is Home?",
        "Mama said that when I grew up, I would have to find a home of my own.",
        "Continue",
        lastWords
    );
}
function lastWords() {
    baby.classList.add("glow");
    dialogue(
        "I'm Still Little",
        "I haven't grown up yet.",
        "Continue",
        nowhereToGo
    );
}
function nowhereToGo() {
    baby.classList.remove("glow");
    darkness.style.opacity = 0.85;
    dialogue(
        "Mama?",
        "Where am I supposed to go?",
        "Continue",
        finalScreen
    );
}
// final screen
function finalScreen() {
    mother.classList.remove("glow");
    sister.classList.remove("glow");
    baby.classList.remove("glow");
    dialogue(
        "For You, It Was Land. For Them, It Was Home.",
        "Sumatran tigers are critically endangered. Deforestation, agricultural expansion, and habitat fragmentation threaten their survival. Every forest we clear changes the lives of the animals that depend on it. When we take away their home, where do we expect them to go?",
        "Play Again",
        restart
    );
    secondChoice(
        "How to Help",
        howtoHelp
    );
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


