// sumatrans tiger.js

// Story elements
const chapter = document.getElementById("chapter");
const text = document.getElementById("story-text");
const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");

// the family
const mother = document.getElementById("mother");
const sister = document.getElementById("sister");
const main cub = document.getElementById("main cub");

// encironments forest
const forest = document.getElementById("forest");
const tree = document.getElementById("tree");
const grove = document.getElementById("grove");
const canopy = document.getElementById("canopy");
const fireflies = document.getElementById("fireflies");
const sunlight = document.getElementById("sunlight");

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

//scene 3


//scene 4

//scene 5

// stop glowing
function stopGlow() {
    mother.classList.remove("glow");
    sister.classList.remove("glow");
    brother.classList.remove("glow");

    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = somethingNew;
}

//continue to scene 2, the boat
function somethingNew() {
    chapter.textContent = "Something New";
    text.textContent =
        "There's a new sound today. It's louder than us. I wonder if it wants to play, too.";
    boat.style.left = "55%";
    button1.textContent = "Continue";
    button1.onclick = firstDecision;
}

function firstDecision() {
    chapter.textContent = "A Difficult Choice";
    text.textContent =
        "You are operating a fishing boat. Your family depends on today's catch, but vaquitas have been spotted nearby.";
    button1.textContent = "Lower the fishing net";
    button1.onclick = lowerNet;
    button2.hidden = false;
    button2.textContent = "Leave the area";
    button2.onclick = leaveArea;
}

//Scene 2 Choice Lower net
function lowerNet() {
    button1.hidden = true;
    button2.hidden = true;
    net.classList.add("lower");
    losses = losses + 1;
    setTimeout(catchSister, 2000);
}
function catchSister() {
    sister.style.opacity = "0";
    setTimeout(raiseNet, 2000);
}
function raiseNet() {
    net.classList.remove("lower");
    setTimeout(leaveArea, 2000);
}

//Scne 2 choice leave area
function leaveArea() {
    boat.style.left = "110%";
    chapter.textContent = "Something New";
    text.textContent =
        "I wonder where everyone is hiding.";
    button1.hidden = false;
    button1.textContent = "Send a Click";
    button1.onclick = secondClick;
    button2.hidden = true;
}
function secondClick() {
    baby.classList.add("glow");
    button1.hidden = true;
    setTimeout(secondAnswer, 1000);
}

//family
function secondAnswer() {
    baby.classList.remove("glow");
    mother.classList.add("glow");
    brother.classList.add("glow");
    if (losses == 1) {
        text.textContent =
            "That's strange. My sister usually answers first. She must have found a really good hiding spot.";
    } else {
        sister.classList.add("glow");
        text.textContent =
            "There you are! My sister always answers first.";
    }
    setTimeout(secondStopGlow, 2000);
}
function secondStopGlow() {
    mother.classList.remove("glow");
    sister.classList.remove("glow");
    brother.classList.remove("glow");
    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = littleQuieter;
}

//scene 3
function littleQuieter() {
    chapter.textContent = "A Little Quieter";
    text.textContent =
        "My brother and I used to race whenever Mama called us. I think he knows where my sister is hiding.";
    darkness.style.opacity = "0.2";
    document.querySelector(".school1").style.opacity = "0";
    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = secondDecision;
    button2.hidden = true;
}

//choiceses scene 3
function secondDecision() {
    chapter.textContent = "Another Choice";
    text.textContent = 
        "You have been offered alternative fishing equipment that reduces the risk of trapping vaquitas. However, switching equipment will cost you money.";
    boat.style.left = "45%";
    button1.textContent = "Continue using gillnets";
    button1.onclick = useGillnets;
    button2.hidden = false;
    button2.textContent = "Invest in safer equipment";
    button2.onclick = saferEquipment;
}

function useGillnets() {
    button1.hidden = true;
    button2.hidden = true;
    net.style.left = "48%";
    net.style.height = "65%";
    net.classList.add("lower");
    losses = losses + 1;
    setTimeout(catchBrother, 2000);
}
function catchBrother() {
    brother.style.opacity = "0";
    setTimeout(raiseSecondNet, 2000);
}
function raiseSecondNet () {
    net.classList.remove("lower");
    setTimeout(saferEquipment, 2000);
}

function saferEquipment() {
    boat.style.left = "110%";
    chapter.textContent = "A Little Quieter";
    text.textContent = 
        "Maybe if i call a little louder, they'll hear me.";
        button1.hidden = false;
        button1.textContent = "Send a Click";
        button1.onclick = thirdClick;
        button2.hidden = true;
}

function thirdClick() {
    baby.classList.add("glow");
    button1.hidden = true;
    setTimeout(thirdAnswer, 1000);
}

function thirdAnswer() {
    baby.classList.remove("glow");
    mother.classList.add("glow");
    if (sister.style.opacity !="0") {
        sister.classList.add("glow");
    }
    if (brother.style.opacity !="0") {
        brother.classList.add("glow");
    }
    if (losses == 2) {
        text.textContent = 
            "Mama? Are they still playing?";
    } else if (losses == 1) {
        text.textContent =
        "Wait... I thought there were more of us.";
    } else {
        text.textContent = 
        "There you are! I knew i would find everyone.";
    }
    setTimeout(thirdStopGlow, 2000);
}

function thirdStopGlow() {
    mother.classList.remove("glow");
    sister.classList.remove("glow");
    brother.classList.remove("glow");
    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = stayClose;
}


//scene 4
function stayClose() {
    chapter.textContent = "Stay Close";
    text.textContent = 
        "Mama told me to stay closeShe doesn't sound like she's playing anymore.";
    darkness.style.opacity = "0.4";
    document.querySelector(".sunlight").style.opacity = "0";
    document.querySelector(".bubbles").style.opacity = "0.4";
    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = thirdDecision;
    button2.hidden = true;

//choicese scene 4
}
function thirdDecision() {
    chapter.textContent = "One Last Choise";
    text.textContent =
        "An abandoned fishing net has been spotted nearby. Reporting it and waiting for a recovery team will interrupt your fishing trip.";
    button1.textContent = "Continue your journey";
    button1.onclick = ignoreNet;
    button2.hidden = false;
    button2.textContent = "Report the abandoned net";
    button2.onclick = reportNet;
}

function ignoreNet() {
    button1.hidden = true;
    button2.hidden = true;
    net.style.left = "13%";
    net.style.width = "34%";
    net.style.height = "55%";
    net.classList.add("lower");
    losses = losses + 1;
    setTimeout(catchMother, 2000);
}

function catchMother() {
    mother.style.opacity = "0";
    setTimeout(raiseThirdNet, 2000);
}

function raiseThirdNet() {
    net.classList.remove("lower");
    setTimeout(reportNet, 2000);
}

function reportNet() {
    boat.style.left = "110%";
    chapter.textContent = "Stay Close";
    text.textContent = "Mama?";
    button1.hidden = false;
    button1.textContent = "Send a Click";
    button1.onclick = fourthClick;
    button2.hidden = true;
}

function fourthClick() {
    baby.classList.add("glow");
    button1.hidden = true;
    setTimeout(fourthAnswer, 1000);
}

function fourthAnswer() {
    baby.classList.remove("glow");
    if (mother.style.opacity !="0") {
        mother.classList.add("glow");
    } 
    if (sister.style.opacity !="0") {
        sister.classList.add("glow");
    }
    if (brother.style.opacity !="0") {
        brother.classList.add("glow");
    }
    if (losses == 3) {
        text.textContent = "...";
    } else if (mother.style.opacity == "0") {
        text.textContent = 
            "I hear someone, but it doesn't sound like Mama.";
    } else {
         text.textContent =
            "There you are, Mama!";
    }
    setTimeout(fourthStopGlow, 2000);
}

function fourthStopGlow() {
    mother.classList.remove("glow");
    sister.classList.remove("glow");
    brother.classList.remove("glow");
    button1.hidden = false;
    if (losses == 3) {
        button1.textContent = "Send Another Click";
        button1.onclick = lastClick;
    } else {
        button1.textContent = "Continue";
        button1.onclick = ending;
    }
}

function lastClick() {
    baby.classList.add("glow");
    button1.hidden = true;
    setTimeout(noAnswer, 2000);
}

function noAnswer() {
    baby.classList.remove("glow");
    text.textContent = "...";
    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = ending;
}

//scene 5 ending
function ending() {
    button1.hidden = false;
    button2.hidden = true;
    if (losses == 0) {
        happyEnding();
    } else if (losses == 1) {
        missingEnding();
    } else if (losses == 2) {
        lonelyEnding();
    } else {
        sadEnding();
    }
}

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


