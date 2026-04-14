// Typing Effect for Header
const typingText = document.getElementById("typing-text");
const professions = ["Web Developer", "Motivational Speaker", "Student"];
let profIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < professions[profIndex].length) {
        typingText.innerHTML += professions[profIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        typingText.innerHTML = professions[profIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        profIndex = (profIndex + 1) % professions.length;
        setTimeout(type, 500);
    }
}

// Modal Functions
const modal = document.getElementById("bookModal");

function openModal() {
    modal.style.display = "block";
}

function closeModal() {
    modal.style.display = "none";
}

// Close if clicked outside
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Start Typing Effect
window.onload = type;
