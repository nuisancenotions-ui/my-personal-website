
// =====================================
// GLOBAL WEBSITE SOUND EFFECTS
// =====================================

// Load sound files
const hoverSound = new Audio("sounds/hover.wav");
const clickSound = new Audio("sounds/select.wav");

// Volume settings
hoverSound.volume = 0.35;
clickSound.volume = 0.5;

hoverSound.preload = "auto";
clickSound.preload = "auto";

// Browser audio permission
let soundEnabled = false;

// Enable audio after first user interaction
document.addEventListener("pointerdown", function() {
    soundEnabled = true;
}, { once: true });

document.addEventListener("keydown", function() {
    soundEnabled = true;
}, { once: true });


// =====================================
// INTERACTIVE ELEMENTS
// =====================================

const interactiveSelector = [
    "a",
    "button",
    "input",
    "textarea",
    "select",
    "[role='button']",
    ".clickable",
    ".chibi"
].join(",");


// =====================================
// HOVER SOUND
// =====================================

document.addEventListener("pointerover", function(event) {

    const element = event.target.closest(interactiveSelector);

    if (!element || !soundEnabled) return;

    // Prevent repeated sounds inside the same element
    if (element.contains(event.relatedTarget)) return;

    hoverSound.currentTime = 0;

    hoverSound.play().catch(function(error) {
        console.log("Hover sound error:", error);
    });

});


// =====================================
// CLICK SOUND
// =====================================

document.addEventListener("click", function(event) {

    const element = event.target.closest(interactiveSelector);

    if (!element || !soundEnabled) return;

    clickSound.currentTime = 0;

    clickSound.play().catch(function(error) {
        console.log("Click sound error:", error);
    });

});

console.log("Global sound effects successfully loaded!");
