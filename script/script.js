// Smooth Scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Dark Mode Toggle Logic
const darkModeToggle = document.getElementById("darkModeToggle");
const body = document.body;

darkModeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-theme");
    if (body.classList.contains("dark-theme")) {
        darkModeToggle.innerHTML = "☀️ Light Mode";
    } else {
        darkModeToggle.innerHTML = "🌙 Dark Mode";
    }
});

// Skills Animation
window.addEventListener("scroll", () => {
    document.querySelectorAll(".progress-bar").forEach(skill => {
        let rect = skill.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            skill.style.width = skill.dataset.width;
        }
    });
});

// Back to Top
document.getElementById("topBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});