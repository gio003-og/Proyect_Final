document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.borderColor = "#27ae60";
    });

    card.addEventListener("mouseleave", function () {
      this.style.borderColor = "transparent";
    });
  });
});