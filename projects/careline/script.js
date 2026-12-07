/* CareLine — mobile menu, multi-step intake form and contact form validation.
   Demo only: form data is never sent anywhere. */

/* ---------- Mobile menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
}

/* ---------- Shared validation helpers ---------- */
function setError(input, message) {
  const box = document.getElementById(input.id + "-error");
  input.setAttribute("aria-invalid", message ? "true" : "false");
  if (box) box.textContent = message || "";
  if (message && box) input.setAttribute("aria-describedby", box.id);
}

function validateField(input) {
  const value = input.type === "checkbox" ? input.checked : input.value.trim();
  let message = "";
  if (input.required && !value) {
    message = input.type === "checkbox" ? "Please tick this box to continue." : "This field is required.";
  } else if (input.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    message = "Enter a valid email address, like name@example.com.";
  } else if (input.type === "tel" && value && value.replace(/\D/g, "").length < 10) {
    message = "Enter a phone number with at least 10 digits.";
  } else if (input.id === "details" && value.length < 20) {
    message = "Please write at least 20 characters.";
  } else if (input.id === "dob" && value && new Date(value) > new Date()) {
    message = "Date of birth can't be in the future.";
  } else if (input.id === "date" && value) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (new Date(value + "T00:00") < today) message = "Choose today or a later date.";
  }
  setError(input, message);
  return !message;
}

function validateGroup(container) {
  const inputs = [...container.querySelectorAll("input[required], select[required], textarea[required]")];
  const results = inputs.map(validateField);
  const firstBad = inputs[results.indexOf(false)];
  if (firstBad) firstBad.focus();
  return !firstBad;
}

/* ---------- Multi-step intake ---------- */
const intake = document.getElementById("intake");
if (intake) {
  const steps = [...intake.querySelectorAll("fieldset[data-step]")];
  const labels = [...document.querySelectorAll("[data-step-label]")];
  const back = document.getElementById("back");
  const next = document.getElementById("next");
  let current = 0;

  // Earliest appointment date = today
  document.getElementById("date").min = new Date().toISOString().slice(0, 10);

  function show(index) {
    current = index;
    steps.forEach((s, i) => { s.hidden = i !== index; });
    labels.forEach((l, i) => {
      l.className = i < index ? "done" : i === index ? "current" : "";
      if (i === index) l.setAttribute("aria-current", "step"); else l.removeAttribute("aria-current");
    });
    back.hidden = index === 0;
    next.textContent = index === steps.length - 1 ? "Confirm booking" : "Continue";
    if (index === steps.length - 1) fillReview();
    steps[index].querySelector("legend").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function fillReview() {
    const data = new FormData(intake);
    const rows = [
      ["Name", `${data.get("first")} ${data.get("last")}`],
      ["Date of birth", data.get("dob")],
      ["Contact", `${data.get("phone")} · ${data.get("email")}`],
      ["Visit type", data.get("service")],
      ["Symptoms", data.getAll("symptoms").join(", ") || "None selected"],
      ["Details", data.get("details")],
      ["Preferred time", `${data.get("date")}, ${data.get("time")}`]
    ];
    const list = document.getElementById("review-list");
    list.innerHTML = "";
    rows.forEach(([term, value]) => {
      const dt = document.createElement("dt"); dt.textContent = term;
      const dd = document.createElement("dd"); dd.textContent = value;
      list.append(dt, dd);
    });
  }

  // Validate a field again as soon as the user fixes it
  intake.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") validateField(e.target);
  });

  back.addEventListener("click", () => show(current - 1));

  intake.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateGroup(steps[current])) return;
    if (current < steps.length - 1) { show(current + 1); return; }

    const data = new FormData(intake);
    intake.hidden = true;
    document.querySelector(".stepper").hidden = true;
    const success = document.getElementById("success");
    document.getElementById("success-text").textContent =
      `Thanks, ${data.get("first")}. We'll text ${data.get("phone")} with your exact time for ${data.get("date")}.`;
    success.hidden = false;
    success.focus();
  });

  show(0);
}

/* ---------- Contact form ---------- */
const contact = document.getElementById("contact");
if (contact) {
  contact.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") validateField(e.target);
  });
  contact.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateGroup(contact)) return;
    contact.hidden = true;
    const done = document.getElementById("contact-success");
    done.hidden = false;
    done.focus();
  });
}
