"use strict";

// --- 1. HAMBURGERMENY FÖR MOBILVY ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
  function closeMenu() {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  }

  // Fäll ut eller dölj menyn vid klick
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Stäng menyn med Escape på tangentbordet
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
      closeMenu();
      hamburger.focus();
    }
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
  const pictureEl = mainProductImage.closest("picture");
  const webpSource = pictureEl
    ? pictureEl.querySelector('source[type="image/webp"]')
    : null;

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

      const nextImage = button.dataset.image;
      const thumbImg = button.querySelector("img");
      const fallbackSrc = thumbImg ? thumbImg.getAttribute("src") : nextImage;

      // Uppdatera både <source> (om <picture> används) och fallback-<img>
      if (webpSource && nextImage.endsWith(".webp")) {
        webpSource.srcset = nextImage;
      } else if (webpSource) {
        webpSource.removeAttribute("srcset");
      }

      if (fallbackSrc) {
        mainProductImage.src = fallbackSrc;
      }
      if (button.dataset.alt) {
        mainProductImage.alt = button.dataset.alt;
      }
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
// --- 5. KASSAFORMULÄR, TACK-VY & TÖM-MODAL PÅ VARUKORGSSIDAN ---
const checkoutForm = document.querySelector("#checkout-form");
const emptyCartBtn = document.querySelector("#empty-cart-btn");
const confirmDialog = document.querySelector("#confirm-empty-dialog");
const confirmYesBtn = document.querySelector("#confirm-empty-yes");
const confirmNoBtn = document.querySelector("#confirm-empty-no");
const orderSuccessSection = document.querySelector("#order-success");
const orderSuccessText = document.querySelector("#order-success-text");

if (checkoutForm !== null) {
  const nameInput = document.querySelector("#customer-name");
  const emailInput = document.querySelector("#customer-email");
  const addressInput = document.querySelector("#customer-address");

  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const addressError = document.querySelector("#address-error");
  const feedbackEl = document.querySelector("#order-feedback");

  const nameRegex = /^[a-zA-ZåäöÅÄÖ\s\-]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    addressError.textContent = "";
    if (feedbackEl) {
      feedbackEl.textContent = "";
    }

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const addressVal = addressInput ? addressInput.value.trim() : "";

    if (nameVal === "") {
      nameError.textContent = "Ange ditt namn.";
      isValid = false;
    } else if (!nameRegex.test(nameVal)) {
      nameError.textContent =
        "Namnet får bara innehålla bokstäver, mellanslag och bindestreck.";
      isValid = false;
    }

    if (emailVal === "") {
      emailError.textContent = "Ange en e-postadress.";
      isValid = false;
    } else if (!emailRegex.test(emailVal)) {
      emailError.textContent = "Ange en giltig e-postadress.";
      isValid = false;
    }

    if (addressVal === "") {
      addressError.textContent = "Ange en leveransadress.";
      isValid = false;
    }

    if (isValid) {
      const basketRaw = localStorage.getItem("basket");
      const basketItems = basketRaw ? JSON.parse(basketRaw) : [];

      if (basketItems.length === 0) {
        if (feedbackEl) {
          feedbackEl.textContent =
            "Varukorgen är tom – lägg till en vara först.";
        }
        return;
      }

      // Räkna ut antal och totalsumma för tack-meddelandet
      let itemCount = 0;
      let totalSum = 0;
      basketItems.forEach(function (item) {
        const count = parseInt(item.nums, 10) || 1;
        itemCount += count;
        totalSum += (parseInt(item.artCost, 10) || 0) * count;
      });

      // Töm varukorgen utan confirm()-dialog
      if (typeof emptyBasket === "function") {
        emptyBasket(false);
      }

      checkoutForm.reset();

      // Dölj formuläret och visa tack-vyn
      checkoutForm.hidden = true;
      const cartActions = document.querySelector(".cart-actions");
      if (cartActions) {
        cartActions.hidden = true;
      }

      if (orderSuccessSection && orderSuccessText) {
        orderSuccessText.textContent =
          "Vi har tagit emot din beställning (" +
          itemCount +
          " st, totalt " +
          totalSum +
          " kr). En bekräftelse har skickats till " +
          emailVal +
          ".";
        orderSuccessSection.hidden = false;
        orderSuccessSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
}

// Öppna modal i stället för confirm() vid klick på "Töm varukorg"
if (emptyCartBtn && confirmDialog && confirmYesBtn && confirmNoBtn) {
  emptyCartBtn.addEventListener("click", function () {
    const basketRaw = localStorage.getItem("basket");
    const basketItems = basketRaw ? JSON.parse(basketRaw) : [];
    if (basketItems.length === 0) {
      return;
    }
    confirmDialog.showModal();
  });

  confirmYesBtn.addEventListener("click", function () {
    if (typeof emptyBasket === "function") {
      emptyBasket(false);
    }
    confirmDialog.close();
  });

  confirmNoBtn.addEventListener("click", function () {
    confirmDialog.close();
  });
}
