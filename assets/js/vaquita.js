// vaquita.js

// Story elements
const ocean = document.getElementById("ocean");
const chapter = document.getElementById("chapter");
const text = document.getElementById("story-text");
const choices = document.getElementById("choices");
const boat = document.getElementById("boat");
const net = document.getElementById("net");
const darkness = document.getElementById("darkness");

function addButton(label, action) {
    const button = document.createElement("button");
    button.textContent = label;
    button.addEventListener("click", action);
    choices.appendChild(button);
}

// dialogue

function dialogue(title, message) {
    chapter.textContent = title;
    text.textContent = message;
    choices.innerHTML = "";
}

// Beginning
function startStory() {
    dialogue(
        "Are You Still There?",
        "Mama taught me how to play hide-and-seek. She says that even when the water gets too dark to see, we can always find each other. All I have to do is listen."
    );
    addButton("Let's Play", hideAndSeek);
}


// Hide and seek
function hideAndSeek() {
    dialogue(
        "Ready or Not",
        "My sister hides first. Then my brother. Mama always finds the best hiding spots. One... two... three... Ready or not, here I come!"
    );
    family.forEach(function(id) {
        document.getElementById(id).style.opacity = 0;
    });
    addButton("Send a Click", sendClick);
}
startStory();