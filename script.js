const correctPassword = "022626";

function checkPassword() {
    const input = document.getElementById("password-input").value;
    const error = document.getElementById("error-message");

    if (input === correctPassword) {
        document.getElementById("password-screen").classList.add("hidden");
        document.getElementById("main-screen").classList.remove("hidden");
    } else {
        error.textContent = "Wrong password ♡";
    }
}

function openSection(sectionId) {
    document.getElementById("main-screen").classList.add("hidden");
    document.getElementById(sectionId).classList.remove("hidden");
}

function goBack() {
    document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById("main-screen").classList.remove("hidden");
}

function openVideo() {
    window.open("media/memory1.mp4", "_blank");
}

/* REAL DOUBLE CLICK */

document.addEventListener("DOMContentLoaded", function () {

    const videoFile = document.getElementById("video-file");

    videoFile.addEventListener("dblclick", function () {
        openVideo();
    });

});