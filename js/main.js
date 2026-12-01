const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.classList.toggle('is-open',open);toggle.querySelector('.menu-label').textContent=open?'Close':'Menu';});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.classList.remove('is-open');toggle.querySelector('.menu-label').textContent='Menu';}));

/// =========================================
// BACK TO TOP BUTTON
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const backToTopButton = document.getElementById("backToTop");

    if (!backToTopButton) {
        return;
    }

    function toggleBackToTop() {
        if (window.scrollY > 300) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }
    }

    window.addEventListener("scroll", toggleBackToTop);

    toggleBackToTop();

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});


// =========================================
// EXPERIENCE CAROUSEL
// =========================================
document.addEventListener("DOMContentLoaded", function () {
    const track = document.querySelector(".ms-track");
    if (!track) { return; }

    const slides = Array.from(track.querySelectorAll(".ms-slide"));
    const prev = document.querySelector(".ms-nav.prev");
    const next = document.querySelector(".ms-nav.next");
    const dotsWrap = document.querySelector(".ms-dots");
    const chips = Array.from(document.querySelectorAll(".ms-chip"));

    slides.forEach(function () { dotsWrap.appendChild(document.createElement("i")); });
    const dots = Array.from(dotsWrap.children);

    function goTo(i) {
        const s = slides[Math.max(0, Math.min(slides.length - 1, i))];
        track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2, behavior: "smooth" });
    }

    function current() {
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0, dist = Infinity;
        slides.forEach(function (s, i) {
            const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid);
            if (d < dist) { dist = d; best = i; }
        });
        return best;
    }

    function update() {
        const i = current();
        dots.forEach(function (d, k) { d.classList.toggle("on", k === i); });
        chips.forEach(function (c) { c.classList.toggle("is-active", c.dataset.go === slides[i].dataset.year); });
        if (prev) { prev.disabled = i === 0; }
        if (next) { next.disabled = i === slides.length - 1; }
    }

    prev && prev.addEventListener("click", function () { goTo(current() - 1); });
    next && next.addEventListener("click", function () { goTo(current() + 1); });
    chips.forEach(function (c) {
        c.addEventListener("click", function () {
            goTo(slides.findIndex(function (s) { return s.dataset.year === c.dataset.go; }));
        });
    });
    track.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); goTo(current() + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current() - 1); }
    });

    let t;
    track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    window.addEventListener("resize", update);
    update();
});


// =========================================
// QUOTE BUILDER
// =========================================
document.addEventListener("DOMContentLoaded", function () {
    const box = document.getElementById("quote-builder");
    if (!box) { return; }
    const totalEl = document.getElementById("quote-total");
    const monthlyEl = document.getElementById("quote-monthly");
    const send = document.getElementById("quote-send");
    const money = function (n) { return "R" + n.toLocaleString("en-ZA").replace(/\s/g, ","); };

    function update() {
        const pack = box.querySelector('input[name="pack"]:checked');
        let total = Number(pack.dataset.price), monthly = 0;
        const items = [pack.value + " package"];
        box.querySelectorAll("[data-name]").forEach(function (el) {
            const on = el.type === "number" ? Number(el.value) > 0 : el.checked;
            if (!on) { return; }
            const qty = el.type === "number" ? Number(el.value) : 1;
            if (el.dataset.monthly) { monthly += Number(el.dataset.price); }
            else { total += Number(el.dataset.price) * qty; }
            items.push((qty > 1 ? qty + " x " : "") + el.dataset.name);
        });
        totalEl.textContent = money(total);
        monthlyEl.textContent = monthly ? "Plus " + money(monthly) + " per month for support." : "";
        const msg = "Hello Erwin, I would like a quote for: " + items.join(", ") +
            ". Estimated once-off total: " + money(total) + (monthly ? " plus " + money(monthly) + " per month" : "") + ".";
        send.href = "https://wa.me/27697016915?text=" + encodeURIComponent(msg);
    }
    box.addEventListener("input", update);
    box.addEventListener("change", update);
    update();
});

// Highlight the active mobile navigation destination on the homepage.
document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.mobile-app-nav .mobile-tab');
  if (!tabs.length) return;
  function updateMobileTab() {
    const section = (window.location.hash || '#home').slice(1);
    tabs.forEach(function (tab) {
      const target = tab.getAttribute('href').split('#')[1];
      if (target === section && location.pathname.endsWith('freelance.html') === false) {
        tab.setAttribute('aria-current', 'page');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  }
  window.addEventListener('hashchange', updateMobileTab);
  updateMobileTab();
});
