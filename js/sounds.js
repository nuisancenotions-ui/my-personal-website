
const hoverSound = new Audio("sounds/hover.wav");
const clickSound = new Audio("sounds/select.wav");

hoverSound.volume = 0.35;
clickSound.volume = 0.5;

hoverSound.preload = "auto";
clickSound.preload = "auto";

let soundEnabled = false;

function enableSounds() {
    soundEnabled = true;
}

document.addEventListener("pointerdown", enableSounds, { once: true });
document.addEventListener("keydown", enableSounds, { once: true });

const interactiveElements = document.querySelectorAll(
    "a, button, input, textarea, select, [role='button'], .clickable, .chibi"
);

interactiveElements.forEach(element => {

    element.addEventListener("mouseenter", () => {
        if (!soundEnabled) return;

        hoverSound.currentTime = 0;

        hoverSound.play().catch(error => {
            console.log("Hover sound error:", error);
        });
    });

    element.addEventListener("click", () => {
        if (!soundEnabled) return;

        clickSound.currentTime = 0;

        clickSound.play().catch(error => {
            console.log("Click sound error:", error);
        });
    });

});

console.log("Sound effects script loaded successfully!");
