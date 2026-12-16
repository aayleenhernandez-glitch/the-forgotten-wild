// vaquita.js

// Story elements
const chapter = document.getElementById("chapter");
const text = document.getElementById("story-text");
const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");

// the family
const mother = document.getElementById("mother");
const sister = document.getElementById("sister");
const brother = document.getElementById("brother");
const baby = document.getElementById("baby");

// encironments consequences
const boat = document.getElementById("boat");
const net = document.getElementById("net");
const darkness = document.getElementById("darkness");

let losses = 0;

// hide and seek
function hideAndSeek() {

    chapter.textContent = "Ready or Not";

    text.textContent =
        "My sister hides first. Then my brother. Mama always finds the best hiding spots. One... two... three...";

    mother.style.opacity = "0";
    sister.style.opacity = "0";
    brother.style.opacity = "0";

    button1.textContent = "Send a Click";
    button1.onclick = sendClick;

}
function sendClick() {
    baby.classList.add("glow");
    button1.hidden = true;
    setTimeout(familyAnswers, 1000);
}


function familyAnswers() {
    baby.classList.remove("glow");
    mother.style.opacity = "1";
    sister.style.opacity = "1";
    brother.style.opacity = "1";
    mother.classList.add("glow");
    sister.classList.add("glow");
    brother.classList.add("glow");
    text.textContent = "There you are!";
    setTimeout(stopGlow, 2000);
}

// stop glowing
function stopGlow() {
    mother.classList.remove("glow");
    sister.classList.remove("glow");
    brother.classList.remove("glow");

    button1.hidden = false;
    button1.textContent = "Continue";
    button1.onclick = somethingNew;
}

