const text = "Vineet Kumar";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        document.querySelector(".typing").textContent += text.charAt(i);
        i++;
        setTimeout(typeEffect, 120);
    }
}
typeEffect();

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    const top = window.scrollY;
    sections.forEach(section => {
        const offset = section.offsetTop - 160;
        const height = section.offsetHeight;
        if (top >= offset && top < offset + height) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for reaching out! I will get back to you soon.");
    contactForm.reset();
});
