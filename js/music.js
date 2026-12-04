
const music = new Audio("music/background.mp3");

music.loop = true;
music.volume = 0.10;
music.preload = "auto";

// Remember visitor preferences during navigation
const savedTime = sessionStorage.getItem("musicTime");
const savedPlaying = sessionStorage.getItem("musicPlaying");
const savedMuted = sessionStorage.getItem("musicMuted");

let musicStarted = savedPlaying === "true";

// Restore mute setting
music.muted = savedMuted === "true";

// Get the music button
const musicButton = document.getElementById("music-toggle");

// Update button appearance
function updateMusicButton() {

    if (music.muted || music.paused) {
        musicButton.textContent = "♫";
        musicButton.classList.add("muted");
        musicButton.setAttribute("aria-label", "Play or unmute music");
    } else {
        musicButton.textContent = "♪";
        musicButton.classList.remove("muted");
        musicButton.setAttribute("aria-label", "Mute music");
    }

}

// Restore playback position after audio loads
music.addEventListener("loadedmetadata", function() {

    if (savedTime !== null) {
        const time = parseFloat(savedTime);

        if (Number.isFinite(time) && time < music.duration) {
            music.currentTime = time;
        }
    }

    // Resume music if it was previously playing
    if (musicStarted) {
        music.play().catch(error => {
            console.log("Music autoplay blocked:", error);
            updateMusicButton();
        });
    }

    updateMusicButton();

});

// Button interaction
musicButton.addEventListener("click", function() {

    // First click starts the music
    if (music.paused) {

        music.play().then(() => {
            musicStarted = true;
            sessionStorage.setItem("musicPlaying", "true");
            updateMusicButton();
        }).catch(error => {
            console.log("Music playback error:", error);
        });

    } else {

        // Toggle mute
        music.muted = !music.muted;

        sessionStorage.setItem(
            "musicMuted",
            music.muted.toString()
        );

        updateMusicButton();

    }

});

// Save playback position when leaving the page
window.addEventListener("pagehide", function() {

    sessionStorage.setItem("musicTime", music.currentTime.toString());
    sessionStorage.setItem("musicPlaying", musicStarted.toString());
    sessionStorage.setItem("musicMuted", music.muted.toString());

});
