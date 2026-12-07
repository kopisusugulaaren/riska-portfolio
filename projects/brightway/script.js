/* Brightway — mobile menu + live price estimate. Prices are example values. */

const PRICING = {
  base: { standard: 90, deep: 160, move: 220 },
  perBedroom: 25,
  perBathroom: 30,
  discount: { once: 0, monthly: 0.10, biweekly: 0.15, weekly: 0.20 },
  extras: { oven: 30, fridge: 25, windows: 40, laundry: 20 }
};

/* Mobile menu */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

/* Estimate */
const form = document.getElementById("quote-form");
const totalEl = document.getElementById("total");
const savingEl = document.getElementById("saving");
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

function clamp(input) {
  const min = Number(input.min), max = Number(input.max);
  let v = Math.round(Number(input.value));
  if (isNaN(v)) v = min;
  input.value = Math.min(max, Math.max(min, v));
  return Number(input.value);
}

function calculate() {
  const type = form.type.value;
  const bedrooms = clamp(form.bedrooms);
  const bathrooms = clamp(form.bathrooms);
  const freq = form.freq.value;
  const extras = [...form.querySelectorAll('input[name="extra"]:checked')].map((c) => c.value);

  const subtotal = PRICING.base[type] + bedrooms * PRICING.perBedroom + bathrooms * PRICING.perBathroom
    + extras.reduce((sum, key) => sum + PRICING.extras[key], 0);
  const discount = subtotal * PRICING.discount[freq];
  totalEl.textContent = money(subtotal - discount);
  savingEl.textContent = discount > 0 ? `You save ${money(discount)} every visit` : "";
}

form.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-inc], [data-dec]");
  if (!btn) return;
  const input = document.getElementById(btn.dataset.inc || btn.dataset.dec);
  input.value = Number(input.value) + (btn.dataset.inc ? 1 : -1);
  calculate();
});
form.addEventListener("input", calculate);
form.addEventListener("change", calculate);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("book-msg").textContent = `Great choice! In a real site this would open booking for ${totalEl.textContent} per visit.`;
});

calculate();
