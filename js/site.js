import { menu } from "./menu-data.js";

const menuControls = document.querySelector("#menu-controls");
const search = document.querySelector("#menu-search");
const results = document.querySelector("#menu-results");
const menuEnd = document.querySelector("#menu-end");
const fullMenu = document.querySelector("#full-menu");
const menuStatus = document.querySelector("#menu-status");
const filters = [...menuControls.querySelectorAll("[data-menu]")];
const requestFilter = new URLSearchParams(location.search).get("meni");
const priceFormat = new Intl.NumberFormat("sr-Latn-RS");
const dishes = new Map(menu.flatMap(({ items }) => items.map(item => [item[0], item])));
const highlights = [
  { id: 45, image: "jelovnik-rostilj.jpg", alt: "Mešani roštilj i pomfrit na ovalnom tanjiru" },
  { id: 46, image: "jelovnik-pecenje.jpg", alt: "Složeno praseće pečenje na ovalnom tanjiru" },
  { id: 104, image: "jelovnik-predjelo.jpg", alt: "Hladno predjelo sa suhomesnatim i sirom na ovalnom tanjiru" }
];
const requestedCategory = /^#kategorija-(\d+)$/.exec(location.hash);
const linkedCategory = requestedCategory && menu[Number(requestedCategory[1]) - 1];
const filterByQuery = new Map([["hrana", "food"], ["pice", "drink"]]);
let active = linkedCategory?.type ?? filterByQuery.get(requestFilter) ?? "featured";

function normalized(value) {
  return value.toLocaleLowerCase("sr-Latn").replaceAll("đ", "dj")
    .normalize("NFD").replace(/\p{Diacritic}/gu, "").trim();
}

function price(value) {
  return `${priceFormat.format(value)} din`;
}

function renderHighlights() {
  return `<div class="featured">${highlights.map(({ id, image, alt }) => {
    const [, name, amount, unit] = dishes.get(id);
    return `<article class="dish-card">
      <img src="img/${image}" alt="${alt}" width="1050" height="700" loading="lazy">
      <div><h3>${name}</h3><p>${price(amount)}${unit ? ` / ${unit}` : ""}</p></div>
    </article>`;
  }).join("")}</div>`;
}

function renderCategories(categories) {
  if (!categories.length) {
    return '<p class="no-results">Nema rezultata. Probajte drugi naziv ili izaberite drugu kategoriju.</p>';
  }

  const categoryLinks = categories.length > 1
    ? `<nav class="category-links" aria-label="Kategorije jelovnika">${categories.map(({ title, id }) =>
      `<a href="#${id}">${title}</a>`).join("")}</nav>`
    : "";

  const lists = categories.map(({ title, id, items }) => `
    <section class="menu-category" id="${id}" aria-labelledby="${id}-title">
      <h3 id="${id}-title">${title}</h3>
      <ul>${items.map(([, name, amount, unit]) => `
        <li><span>${name}${unit ? ` <small>· ${unit}</small>` : ""}</span>
          <span class="price">${price(amount)}</span></li>`).join("")}</ul>
    </section>`).join("");

  return `${categoryLinks}<div class="menu-lists">${lists}</div>`;
}

function renderMenu() {
  const query = normalized(search.value);
  const showHighlights = active === "featured" && !query;
  filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.menu === active)));
  fullMenu.hidden = !showHighlights;
  if (showHighlights) {
    results.innerHTML = renderHighlights();
    menuEnd.hidden = false;
    menuStatus.textContent = "Izdvojena jela.";
    return;
  }

  const categories = menu.map(({ title, type, items }, index) => ({
    title,
    id: `kategorija-${index + 1}`,
    items: active === "featured" || active === type
      ? items.filter(([, name, , unit]) => normalized(`${name} ${unit ?? ""} ${title}`).includes(query))
      : []
  })).filter(category => category.items.length);
  const count = categories.reduce((total, category) => total + category.items.length, 0);

  results.innerHTML = renderCategories(categories);
  menuEnd.hidden = !count;
  menuStatus.textContent = count ? `Broj prikazanih stavki: ${count}.` : "Nema rezultata.";
}

menuControls.hidden = false;
search.addEventListener("input", renderMenu);
filters.forEach(button => button.addEventListener("click", () => {
  active = button.dataset.menu;
  renderMenu();
}));
fullMenu.addEventListener("click", () => {
  const foodFilter = filters.find(button => button.dataset.menu === "food");
  foodFilter.click();
  foodFilter.focus();
});
renderMenu();
if (linkedCategory) document.getElementById(location.hash.slice(1)).scrollIntoView();

const contactDetails = document.querySelector("#kontakt-poruka");
function openContactFromHash() {
  if (location.hash === "#kontakt-poruka") contactDetails.open = true;
}

openContactFromHash();
window.addEventListener("hashchange", openContactFromHash);

const contactSubject = document.querySelector("#contact-form [name=subject]");
let lastServiceSubject;
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    contactDetails.open = true;
    if (!contactSubject.value.trim() || contactSubject.value === lastServiceSubject) {
      lastServiceSubject = link.dataset.service;
      contactSubject.value = lastServiceSubject;
    }
  });
});

const reservation = document.querySelector("#reservation-form");
const reservationDate = reservation.elements.namedItem("date");
const restaurantDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Belgrade",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
reservationDate.min = restaurantDate.format(new Date());

const holidayBooking = document.querySelector("#rezervisi-pecenje");
const holidayDialog = document.querySelector(".holiday-dialog");
const holidayForm = document.querySelector("#holiday-form");
const holidayPhone = holidayForm.elements.namedItem("telefon");
holidayPhone.addEventListener("input", () => holidayPhone.setCustomValidity(""));

if (typeof holidayDialog.showModal === "function") {
  const closeButton = holidayBooking.querySelector(".holiday-close");
  closeButton.hidden = false;
  holidayDialog.append(holidayBooking);
  closeButton.addEventListener("click", () => holidayDialog.close());

  function openHolidayBooking() {
    if (holidayDialog.open) return;
    holidayDialog.showModal();
    holidayForm.elements.namedItem("praznik").focus();
  }

  document.querySelectorAll("[data-holiday-open]").forEach(link => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openHolidayBooking();
    });
  });

  function openHolidayFromHash() {
    if (location.hash === "#rezervisi-pecenje") openHolidayBooking();
  }

  openHolidayFromHash();
  window.addEventListener("hashchange", openHolidayFromHash);
}

function normalizedPhone(value) {
  if (!/^\+?[0-9\s()./-]+$/.test(value)) return "";
  const compact = value.replace(/[\s()./-]/g, "");
  const international = compact.replace(/^00/, "+");
  const serbian = /^(?:\+381|0)([1-6][0-9]{7,9})$/.exec(international);
  if (serbian) return `+381${serbian[1]}`;
  if (international.startsWith("+381")) return "";
  return /^\+(?!([0-9])\1+$)[1-9][0-9]{6,14}$/.test(international) ? international : "";
}

const confirmationMessages = {
  reservation: "Upit je poslat. Javićemo vam se da potvrdimo termin.",
  holiday: "Upit je poslat. Pozvaćemo vas da potvrdimo rezervaciju.",
  contact: "Poruka je uspešno poslata."
};

document.querySelectorAll("[data-mail-form]").forEach(form => {
  const button = form.querySelector("[type=submit]");
  const status = form.querySelector(".form-status");
  const formType = form.dataset.mailForm;

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled) return;

    const data = new FormData(form);
    if (formType === "holiday") {
      const phone = normalizedPhone(holidayPhone.value.trim());
      if (!phone) {
        holidayPhone.setCustomValidity("Unesite ispravan broj telefona, npr. 063 123 4567 ili +381 63 123 4567.");
        holidayPhone.reportValidity();
        return;
      }
      data.set("telefon", phone);
    }

    button.disabled = true;
    status.dataset.state = "pending";
    status.textContent = "Slanje upita…";

    try {
      const response = await fetch(form.action, {
        method: form.method,
        headers: { Accept: "application/json" },
        body: new URLSearchParams(data)
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("Slanje upita nije uspelo");
      form.reset();
      status.dataset.state = "success";
      status.textContent = confirmationMessages[formType];
    } catch {
      status.dataset.state = "error";
      status.textContent = "Slanje nije uspelo. Pokušajte ponovo ili nas pozovite na 063 621 703.";
    } finally {
      button.disabled = false;
    }
  });
});
