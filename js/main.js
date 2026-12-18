"use strict";

// --- 1. HAMBURGERMENY FÖR MOBILVY ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Fäll ut eller dölj menyn vid klick
if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });
}

// --- 2. FILTRERA PRODUKTER PÅ PRODUKTSIDAN ---
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".card[data-category]");

if (filterButtons.length > 0) {
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      // Nollställ alla filterknappar
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      // Markera den klickade knappen som aktiv
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      const selectedFilter = button.dataset.filter;

      // Visa eller dölj produktkorten utifrån vald kategori
      productCards.forEach(function (card) {
        if (
          selectedFilter === "alla" ||
          card.dataset.category === selectedFilter
        ) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// --- 3. BILDGALLERI PÅ PRODUKTSIDAN ---
const mainProductImage = document.querySelector("#main-product-image");
const thumbButtons = document.querySelectorAll(".thumb-btn");

if (mainProductImage !== null && thumbButtons.length > 0) {
  thumbButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      // Nollställ alla miniatyrknappar
      thumbButtons.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      // Markera vald miniatyrknapp
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      // Byt bild och alt-text på huvudbilden
      mainProductImage.src = button.dataset.image;
      mainProductImage.alt = button.dataset.alt;
    });
  });
}

// --- 4. ANTALVÄLJARE OCH KÖPKNAPP PÅ PRODUKTSIDAN ---
const qtyDecreaseBtn = document.querySelector("#qty-decrease");
const qtyIncreaseBtn = document.querySelector("#qty-increase");
const qtyValueElement = document.querySelector("#qty-value");
const addDetailBtn = document.querySelector(".add-detail-to-cart");

if (
  qtyDecreaseBtn !== null &&
  qtyIncreaseBtn !== null &&
  qtyValueElement !== null &&
  addDetailBtn !== null
) {
  let currentQty = 1;

  // Minska antal (minst 1)
  qtyDecreaseBtn.addEventListener("click", function () {
    if (currentQty > 1) {
      currentQty = currentQty - 1;
      qtyValueElement.textContent = currentQty;
    }
  });

  // Öka antal
  qtyIncreaseBtn.addEventListener("click", function () {
    currentQty = currentQty + 1;
    qtyValueElement.textContent = currentQty;
  });

  // Lägg till valt antal i varukorgen
  addDetailBtn.addEventListener("click", function () {
    const productId = addDetailBtn.dataset.id;
    const productName = addDetailBtn.dataset.name;
    const productPrice = Number(addDetailBtn.dataset.price);
    const productImage = addDetailBtn.dataset.image;

    for (let i = 0; i < currentQty; i++) {
      let showNotify = false;
      if (i === currentQty - 1) {
        showNotify = true;
      }

      addToBasket(
        addDetailBtn,
        productId,
        productName,
        productPrice,
        productImage,
        showNotify,
      );
    }

    // Återställ antalet till 1 efter köp
    currentQty = 1;
    qtyValueElement.textContent = currentQty;
  });
}
// --- 5. KASSAFORMULÄR PÅ VARUKORGSSIDAN ---
const checkoutForm = document.querySelector("#checkout-form");

if (checkoutForm !== null) {
  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    checkoutBasket();
    checkoutForm.reset();
  });
}
