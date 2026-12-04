const hoverSound = new Audio("sounds/hover.wav");
const clickSound = new Audio("sounds/select.wav");

hoverSound.volume = 0.1;
clickSound.volume = 0.1;

hoverSound.preload = "auto";
clickSound.preload = "auto";

let soundEnabled = false;

document.addEventListener("pointerdown", function() {
    soundEnabled = true;
}, { once: true });

document.addEventListener("keydown", function() {
    soundEnabled = true;
}, { once: true });


const interactiveSelector = [
    "a",
    "button",
    "input",
    "textarea",
    "select",
    "[role='button']",
    ".clickable",
    ".chibi",
    ".experience",
    ".experience2",
    ".skillset",
    ".elementary",
    ".highschool"
].join(",");


document.addEventListener("pointerover", function(event) {

    const element = event.target.closest(interactiveSelector);

    if (!element || !soundEnabled) return;

    if (element.contains(event.relatedTarget)) return;

    hoverSound.currentTime = 0;

    hoverSound.play().catch(function(error) {
        console.log("Hover sound error:", error);
    });

});

document.addEventListener("click", function(event) {

    const element = event.target.closest(interactiveSelector);

    if (!element || !soundEnabled) return;

    clickSound.currentTime = 0;

    clickSound.play().catch(function(error) {
        console.log("Click sound error:", error);
    });

});

console.log("Global sound effects successfully loaded!");
