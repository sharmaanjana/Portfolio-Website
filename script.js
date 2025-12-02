const viewProjectsBtn = document.getElementById("viewProjectsBtn");
const projectsSection = document.getElementById("projects");

if (viewProjectsBtn && projectsSection) {
    viewProjectsBtn.addEventListener("click", () => {
        projectsSection.scrollIntoView({ behavior: "smooth" });
    });
}

// Simple contact form message (front-end only)
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop actual submit
        formMessage.classList.remove("hidden");
        contactForm.reset();
    });
}

// Set current year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}