/* Keys & Notes — mobile menu toggle */
(function () {
  var toggle = document.querySelector(".kn-menu-toggle");
  var nav = document.getElementById("kn-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
  });
})();
