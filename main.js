"use strict";

/* =========================================
   1. MOBILMENY MED ARIA-ATTRIBUT
   ========================================= */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const isOpen = navMenu.classList.contains("active");

    // Håller skärmläsare och knapptext synkade med menyns öppna/stängda läge
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
  });
}

/* =========================================
   2. HJÄLPFUNKTIONER FÖR LOCALSTORAGE
   ========================================= */
function sparaTillStorage(nyckel, varde) {
  try {
    localStorage.setItem(nyckel, JSON.stringify(varde));
  } catch (error) {
    console.error("Kunde inte spara till localStorage:", error);
  }
}

function hamtaFranStorage(nyckel, standardVarde = null) {
  try {
    const sparadText = localStorage.getItem(nyckel);
    return sparadText !== null ? JSON.parse(sparadText) : standardVarde;
  } catch (error) {
    console.error("Kunde inte läsa från localStorage:", error);
    return standardVarde;
  }
}

/* =========================================
   3. SVENSK DATUMFORMATTERING
   ========================================= */
function formateraDatumMedDag(datumStrang) {
  if (!datumStrang) return "";
  const delar = datumStrang.split("-");
  if (delar.length !== 3) return datumStrang;

  const ar = Number(delar[0]);
  const manad = Number(delar[1]) - 1;
  const dag = Number(delar[2]);
  const datumObjekt = new Date(ar, manad, dag);

  const veckodagar = [
    "Söndag",
    "Måndag",
    "Tisdag",
    "Onsdag",
    "Torsdag",
    "Fredag",
    "Lördag",
  ];
  const manader = [
    "jan",
    "feb",
    "mar",
    "apr",
    "maj",
    "jun",
    "jul",
    "aug",
    "sep",
    "okt",
    "nov",
    "dec",
  ];

  return `${veckodagar[datumObjekt.getDay()]} ${dag} ${manader[manad]} ${ar}`;
}

/* =========================================
   4. BÄTTRE KLICKYTA PÅ DATUM- OCH TIDVÄLJARE
   ========================================= */
const pickerInputs = document.querySelectorAll(
  'input[type="date"], input[type="time"]',
);

pickerInputs.forEach((input) => {
  input.addEventListener("click", () => {
    if (typeof input.showPicker === "function") {
      input.showPicker();
    }
  });
});
