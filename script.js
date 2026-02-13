const events = [
  {
    title: "Science Fair 2026",
    date: "March 15, 2026",
    detail: "Students present innovative projects in robotics, sustainability, and AI.",
  },
  {
    title: "Open Campus Day",
    date: "April 9, 2026",
    detail: "Families are invited to tour classes, labs, and extracurricular clubs.",
  },
  {
    title: "Annual Sports Festival",
    date: "May 21, 2026",
    detail: "A celebration of teamwork, fitness, and school spirit across all grades.",
  },
];

const eventsList = document.getElementById("eventsList");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

events.forEach((event) => {
  const item = document.createElement("article");
  item.className = "event-item";
  item.innerHTML = `<h3>${event.title}</h3><p><strong>${event.date}</strong></p><p>${event.detail}</p>`;
  eventsList.appendChild(item);
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent = "Thank you! Your message has been received.";
  formStatus.style.color = "#1f4db5";
  contactForm.reset();
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.getElementById("year").textContent = new Date().getFullYear();
