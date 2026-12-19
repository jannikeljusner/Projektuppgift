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

      // Dölj formuläret och åtgärdsknapparna och visa tack-vyn
      checkoutForm.hidden = true;
      const cartActions = document.querySelector(".cart-actions");
      if (cartActions) {
        cartActions.hidden = true;
      }
      const underTableActions = document.querySelector(
        ".cart-actions--under-table",
      );
      if (underTableActions) {
        underTableActions.hidden = true;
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
} // <-- Här stänger jag modal-blocket!

// --- 6. EGEN VARUKORGSUTSKRIFT MED SOPKORG & ANTAL (MATCHAR FIGMA) ---
const checkoutBody = document.querySelector("#checkout");

function renderCustomCheckout() {
  if (!checkoutBody) {
    return;
  }

  const basketRaw = localStorage.getItem("basket");
  const basketItems = basketRaw ? JSON.parse(basketRaw) : [];

  checkoutBody.innerHTML = "";

  if (basketItems.length === 0) {
    checkoutBody.innerHTML = '<tr><td colspan="6">Varukorgen är tom</td></tr>';
    return;
  }

  let totalSum = 0;

  basketItems.forEach(function (item) {
    const qty = parseInt(item.nums, 10) || 1;
    const price = parseInt(item.artCost, 10) || 0;
    const rowSum = qty * price;
    totalSum += rowSum;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><img src="${item.artImage}" alt="Produktbild för ${item.artName}" /></td>
      <td>${item.artId}</td>
      <td>${item.artName}</td>
      <td>
        <div class="cart-qty-control">
          <button type="button" class="cart-qty-btn" data-action="decrease" data-id="${item.artId}" aria-label="Minska antal för ${item.artName}">&minus;</button>
          <span>${qty}</span>
          <button type="button" class="cart-qty-btn" data-action="increase" data-id="${item.artId}" aria-label="Öka antal för ${item.artName}">+</button>
        </div>
      </td>
      <td>${rowSum} kr</td>
      <td class="cart-remove-cell">
        <button type="button" class="cart-remove-btn" data-action="remove" data-id="${item.artId}" aria-label="Ta bort ${item.artName} ur varukorgen">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </td>
    `;
    checkoutBody.appendChild(tr);
  });

  // Uppdatera total-summan och räknarna via lärarens funktioner
  if (typeof showBasket === "function") {
    showBasket();
  }
}

if (checkoutBody) {
  // Kör en tiondels sekund efter load så vår tabell garanterat ersätter webshop.js:s standardtabell
  window.addEventListener("load", function () {
    setTimeout(renderCustomCheckout, 100);
  });

  checkoutBody.addEventListener("click", function (event) {
    const btn = event.target.closest("button[data-action]");
    if (!btn) {
      return;
    }

    const action = btn.dataset.action;
    const id = btn.dataset.id;
    const basketRaw = localStorage.getItem("basket");
    let basketItems = basketRaw ? JSON.parse(basketRaw) : [];

    if (action === "remove") {
      basketItems = basketItems.filter(function (item) {
        return item.artId !== id;
      });
    } else if (action === "increase") {
      basketItems = basketItems.map(function (item) {
        if (item.artId === id) {
          item.nums = (parseInt(item.nums, 10) || 1) + 1;
        }
        return item;
      });
    } else if (action === "decrease") {
      basketItems = basketItems
        .map(function (item) {
          if (item.artId === id) {
            item.nums = (parseInt(item.nums, 10) || 1) - 1;
          }
          return item;
        })
        .filter(function (item) {
          return item.nums > 0;
        });
    }

    localStorage.setItem("basket", JSON.stringify(basketItems));
    renderCustomCheckout();
  });
}
