"use strict";

// --- 1. HAMBURGERMENY FÖR MOBILVY ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Fäll ut eller dölj menyn vid klick
if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");

    // Uppdatera aria-attribut så skärmläsare vet om menyn är öppen eller stängd
    if (navMenu.classList.contains("active")) {
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", "Stäng meny");
    } else {
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Öppna meny");
    }
  });
}

// --- 2. FILTRERA PRODUKTER PÅ PRODUKTSIDAN ---
// Hämtar alla filterknappar och alla produktkort som har ett data-category-attribut
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".card[data-category]");

// Kör bara koden om man är på produktsidan där filterknapparna finns (antalet är större än 0)
if (filterButtons.length > 0) {
  // Loopar igenom alla 3 knapparna och ger varje knapp en klicklyssnare
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      // Steg 1: Nollställ alla knappar först (ta bort grön bakgrund och sätt aria-pressed till false)
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      // Steg 2: Markera bara den knapp som användaren klickade på som aktiv
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      // Steg 3: Läs av knappens data-filter (t.ex. "alla", "balansredskap" eller "tillbehor")
      const selectedFilter = button.getAttribute("data-filter");

      // Steg 4: Gå igenom alla 5 produktkort och bestäm vilka som ska visas eller döljas
      productCards.forEach(function (card) {
        // Läs av vilken kategori just detta produktkort har i HTML
        const cardCategory = card.getAttribute("data-category");

        // Visa kortet om "alla" är vald ELLER (||) om kortets kategori matchar den klickade knappen
        if (selectedFilter === "alla" || cardCategory === selectedFilter) {
          card.style.display = ""; // Tom sträng nollställer och låter CSS visa kortet normalt
        } else {
          card.style.display = "none"; // Döljer kort som inte hör till vald kategori
        }
      });
    });
  });
}
