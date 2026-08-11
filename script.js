const menu = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");
menu.addEventListener("click", () => nav.classList.toggle("open"));

document.querySelectorAll(".nav-links a").forEach(a => {
  a.addEventListener("click", () => nav.classList.remove("open"));
});

const buttons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    cards.forEach(card => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});
