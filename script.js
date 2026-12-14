(() => {
  const boot = document.getElementById("bootScreen");
  const status = document.getElementById("bootStatus");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const messages = ["VERIFYING DIVISION SEAL", "CHECKING RECIPE ARCHIVE", "ALIGNING CLASSIFICATION INDEX", "DIVISION SYSTEM READY"];
  let messageTimer, finishTimer;

  function finishIntro() {
    if (!boot) return;
    clearInterval(messageTimer);
    clearTimeout(finishTimer);
    boot.classList.add("finished");
    setTimeout(() => { boot.hidden = true; }, 900);
  }
  function playIntro() {
    if (!boot || reduced) return;
    boot.hidden = false;
    boot.classList.remove("finished");
    const oldSeal = boot.querySelector(".boot-seal");
    oldSeal.replaceWith(oldSeal.cloneNode(true));
    let index = 0;
    status.textContent = messages[0];
    clearInterval(messageTimer);
    clearTimeout(finishTimer);
    messageTimer = setInterval(() => {
      index = Math.min(index + 1, messages.length - 1);
      status.textContent = messages[index];
    }, 850);
    finishTimer = setTimeout(finishIntro, 4100);
  }

  if (reduced) boot.hidden = true;
  else playIntro();
  document.getElementById("skipIntro")?.addEventListener("click", finishIntro);
  document.getElementById("replayIntro")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    playIntro();
  });

  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    nav?.classList.toggle("open", !open);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  }));

  const filters = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll(".tea-card");
  filters.forEach(button => button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    cards.forEach(card => card.classList.toggle("hidden", selected !== "all" && card.dataset.class !== selected));
  }));

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    const observer = new IntersectionObserver((entries, current) => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        current.unobserve(entry.target);
      }
    }), { threshold: .12, rootMargin: "0px 0px -35px 0px" });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add("visible"));

  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
})();