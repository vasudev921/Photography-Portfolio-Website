/* ============================================
   Lumière — Interactions
============================================ */

document.documentElement.classList.remove("no-js");

/* ---------- Data ---------- */
const galleryItems = [
  { img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=548,h=544,fit=crop/m2WazaGy9zHOMXEk/2d2f93abefd75bb26160802898f3e164-1-mv0Wer1VaVSzG69k.jpg", cat: "portrait", title: "Studio Portrait" },
  { img: "https://rockmywedding.co.uk/600x900/2116/3613/5007/Sparkler_Send_Off.jpg?fit=1", cat: "wedding", title: "Golden Hour Vows" },
  { img: "https://5.imimg.com/data5/SELLER/Default/2025/4/503511975/CH/VI/GE/235467858/live-stage-shows-management-service-500x500.jpg", cat: "editorial", title: "Misty Peaks" },
  { img: "https://www.indicinspirations.com/cdn/shop/files/mahakal-100-ml-fragrance-fragrances-8541524.jpg?crop=region&crop_height=1120&crop_left=0&crop_top=40&crop_width=896&v=1772002236&width=896", cat: "product", title: "Fragrance No.5" },
  { img: "https://images.stockcake.com/public/6/2/e/62e6fd28-e1d9-4862-98d1-07b36a37307c_large/neon-rain-falls-stockcake.jpg", cat: "editorial", title: "Neon Rain" },
  { img: "https://www.cirquedusoleil.com/-/media/cds/images/shows/mj-one/revamp_2024/sp/story/mjone-split-01-740x925.jpg?db=web&h=925&vs=1&w=740&hash=E5E7260A4F58F4D98ADF2ECA9B2747B6", cat: "event", title: "Live Stage" },
  { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI8PPueTO-Ond7VSn0OglqKfny-pmcg3pV28WddXpRYQHICIshoe9NOI8&s=10", cat: "portrait", title: "Soft Light" },
  { img: "https://images.stockcake.com/public/0/7/5/0756759d-6bcb-4eb5-8e6f-8cdc42ac05df_large/wedding-dance-spotlight-stockcake.jpg", cat: "wedding", title: "First Dance" },
  { img: "https://i.pinimg.com/736x/13/36/8b/13368ba3d23d01c68dcbd602e07304a3.jpg", cat: "product", title: "Minimal Luxe" },
];

const rooms = [
  {
    id: "white",
    name: "The White Room",
    tag: "Cyclorama",
    img: "https://giggster.com/images/host-addon/356fec3a-b36f-11f0-acf8-0a8747d031d7/91b3df46-3ee0-4c4c-92d4-128fd1483701.jpg?width=260&height=260&fit=crop&format=jpg",
    desc: "Seamless infinity wall with bright, even lighting. Perfect for fashion and product.",
    meta: ["45 m²", "Cyclorama", "Softboxes", "4 people"],
    price: 120,
  },
  {
    id: "dark",
    name: "The Noir Room",
    tag: "Moody",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKU0-LEZhvLZgokJ1D_VId4KYoNiyUdvKHtuhergS9Qc-OvzFs2m0Nc0SX&s=10",
    desc: "Black-walled cinematic space with dramatic spotlights for bold, artistic work.",
    meta: ["38 m²", "Blackout", "Spotlights", "6 people"],
    price: 150,
  },
  {
    id: "natural",
    name: "The Daylight Loft",
    tag: "Natural light",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGzPJAnwaMzTRuLWCQWlRwA3rhItq1lHEVoA9PJj-3S187HhRfs6osBEY&s=10",
    desc: "Sun-drenched loft with huge windows and warm wooden floors for organic portraits.",
    meta: ["52 m²", "Windows", "Plants", "8 people"],
    price: 135,
  },
];

const testimonials = [
  { quote: "Lumière turned our wedding into a series of paintings. Every frame feels alive.", author: "Sofia & Marcus", role: "Wedding clients" },
  { quote: "The most professional studio experience I've had. The Noir Room is pure magic.", author: "Elena Voss", role: "Creative Director, VELE" },
  { quote: "Booking was effortless and the results exceeded every expectation. Simply the best.", author: "David Chen", role: "Founder, Aura Cosmetics" },
];

const timeSlots = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"];

/* ---------- State ---------- */
const state = { room: null, date: null, time: null, calMonth: new Date() };

/* ---------- Preloader ---------- */
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("preloader").classList.add("is-done"), 700);
});

/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Custom cursor ---------- */
const dot = document.getElementById("cursorDot");
const ring = document.getElementById("cursorRing");
let mx = 0, my = 0, rx = 0, ry = 0;
window.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
});
function ringLoop() {
  rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
  ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
  requestAnimationFrame(ringLoop);
}
ringLoop();
document.addEventListener("mouseover", (e) => {
  if (e.target.closest("a, button, .gcard, .room, .day, .slot")) ring.classList.add("is-hover");
});
document.addEventListener("mouseout", (e) => {
  if (e.target.closest("a, button, .gcard, .room, .day, .slot")) ring.classList.remove("is-hover");
});

/* ---------- Nav ---------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 40);
  document.getElementById("scrollProgress").style.width =
    (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100 + "%";
});
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  },
  { threshold: 0.15 }
);
function observeReveals() { document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el)); }

/* Hero title lines */
window.addEventListener("load", () =>
  setTimeout(() => document.querySelectorAll(".reveal-line > span").forEach((s) => s.classList.add("in")), 900)
);

/* Skill bars */
const skillIo = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll("b").forEach((b) => (b.style.width = b.style.width || "")); });
});

/* ---------- Count up ---------- */
const countIo = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count; let cur = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur.toLocaleString() + (target >= 100 ? "+" : "");
    }, 24);
    countIo.unobserve(el);
  });
});
document.querySelectorAll("[data-count]").forEach((el) => countIo.observe(el));

/* ---------- Render gallery ---------- */
const gallery = document.getElementById("gallery");
gallery.innerHTML = galleryItems
  .map(
    (it) => `
    <figure class="gcard" data-cat="${it.cat}" data-reveal>
      <img src="${it.img}" alt="${it.title} — ${it.cat} photography" loading="lazy" />
      <figcaption class="gcard__overlay">
        <span class="gcard__cat">${it.cat}</span>
        <span class="gcard__title">${it.title}</span>
      </figcaption>
    </figure>`
  )
  .join("");

/* Gallery reveal */
const gIo = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); gIo.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".gcard").forEach((c) => gIo.observe(c));

/* Filters */
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach((f) => f.classList.remove("is-active"));
  btn.classList.add("is-active");
  const f = btn.dataset.filter;
  document.querySelectorAll(".gcard").forEach((c) => {
    c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f);
  });
});

/* ---------- Render rooms ---------- */
const roomsEl = document.getElementById("rooms");
roomsEl.innerHTML = rooms
  .map(
    (r) => `
    <article class="room" data-room="${r.id}" data-reveal>
      <div class="room__media">
        <img src="${r.img}" alt="${r.name} photography studio" loading="lazy" />
        <span class="room__tag">${r.tag}</span>
      </div>
      <div class="room__body">
        <h3 class="room__name">${r.name}</h3>
        <p class="room__desc">${r.desc}</p>
        <div class="room__meta">${r.meta.map((m) => `<span>${m}</span>`).join("")}</div>
        <div class="room__foot">
          <div class="room__price">$${r.price}<small>/hr</small></div>
          <button class="room__select" type="button">Select</button>
        </div>
      </div>
    </article>`
  )
  .join("");

roomsEl.addEventListener("click", (e) => {
  const card = e.target.closest(".room");
  if (!card) return;
  document.querySelectorAll(".room").forEach((r) => r.classList.remove("is-selected"));
  card.classList.add("is-selected");
  state.room = rooms.find((r) => r.id === card.dataset.room);
  card.querySelector(".room__select").textContent = "Selected ✓";
  rooms.forEach((r) => {
    if (r.id !== state.room.id) {
      const b = roomsEl.querySelector(`[data-room="${r.id}"] .room__select`);
      if (b) b.textContent = "Select";
    }
  });
  updateSummary();
  showToast(`${state.room.name} selected`);
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Availability (deterministic pseudo-random) ---------- */
function availabilityFor(date) {
  const seed = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  const v = (Math.sin(seed) + 1) / 2; // 0..1
  if (v < 0.18) return "full";
  if (v < 0.45) return "few";
  return "free";
}
function bookedSlots(date) {
  const out = new Set();
  timeSlots.forEach((s, i) => {
    const seed = date.getDate() * 7 + date.getMonth() * 13 + i * 5;
    if ((Math.sin(seed) + 1) / 2 < 0.4) out.add(s);
  });
  return out;
}

/* ---------- Calendar ---------- */
const calDays = document.getElementById("calDays");
const calMonth = document.getElementById("calMonth");
const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function renderCalendar() {
  const d = state.calMonth;
  const year = d.getFullYear(), month = d.getMonth();
  calMonth.textContent = `${monthNames[month]} ${year}`;
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const today = new Date(); today.setHours(0, 0, 0, 0);

  let html = "";
  for (let i = 0; i < first; i++) html += `<div class="day day--pad"></div>`;
  for (let day = 1; day <= days; day++) {
    const date = new Date(year, month, day);
    const isPast = date < today;
    let cls = "day", dot = "";
    if (isPast) cls += " day--past";
    else {
      const a = availabilityFor(date);
      cls += ` day--${a}`;
      dot = `<i class="dot dot--${a}"></i>`;
    }
    const sel = state.date && date.toDateString() === state.date.toDateString();
    if (sel) cls += " is-selected";
    html += `<button type="button" class="${cls}" data-day="${day}">${day}${dot}</button>`;
  }
  calDays.innerHTML = html;
}

calDays.addEventListener("click", (e) => {
  const btn = e.target.closest(".day");
  if (!btn || !btn.dataset.day) return;
  const d = state.calMonth;
  state.date = new Date(d.getFullYear(), d.getMonth(), +btn.dataset.day);
  state.time = null;
  renderCalendar();
  renderSlots();
  updateSummary();
});

document.getElementById("prevMonth").addEventListener("click", () => {
  state.calMonth = new Date(state.calMonth.getFullYear(), state.calMonth.getMonth() - 1, 1);
  renderCalendar();
});
document.getElementById("nextMonth").addEventListener("click", () => {
  state.calMonth = new Date(state.calMonth.getFullYear(), state.calMonth.getMonth() + 1, 1);
  renderCalendar();
});

/* ---------- Slots ---------- */
const slotsEl = document.getElementById("slots");
function renderSlots() {
  if (!state.date) { slotsEl.innerHTML = `<p class="slots__hint">Select a date to see available times.</p>`; return; }
  const booked = bookedSlots(state.date);
  slotsEl.innerHTML = timeSlots
    .map((s) => `<button type="button" class="slot${state.time === s ? " is-selected" : ""}" data-slot="${s}" ${booked.has(s) ? "disabled" : ""}>${s}</button>`)
    .join("");
}
slotsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".slot");
  if (!btn || btn.disabled) return;
  state.time = btn.dataset.slot;
  renderSlots();
  updateSummary();
});

/* ---------- Summary ---------- */
function fmtDate(d) { return d ? d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "—"; }
function updateSummary() {
  document.getElementById("sumStudio").textContent = state.room ? state.room.name : "—";
  document.getElementById("sumDate").textContent = fmtDate(state.date);
  document.getElementById("sumTime").textContent = state.time || "—";
  const total = state.room && state.time ? state.room.price * 2 : 0; // 2hr session
  document.getElementById("sumTotal").textContent = "$" + total;
}

/* ---------- Form validation + submit ---------- */
const form = document.getElementById("bookForm");
function setError(input, msg) {
  const field = input.closest(".field");
  field.classList.toggle("is-invalid", !!msg);
  const err = field.querySelector("[data-error]");
  if (err) err.textContent = msg;
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name, email = form.email;
  let ok = true;
  if (!name.value.trim()) { setError(name, "Please enter your name"); ok = false; } else setError(name, "");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) { setError(email, "Enter a valid email"); ok = false; } else setError(email, "");
  if (!state.room) { showToast("Please select a studio first"); ok = false; }
  else if (!state.date) { showToast("Please pick a date"); ok = false; }
  else if (!state.time) { showToast("Please choose a time slot"); ok = false; }
  if (!ok) return;

  const btn = document.getElementById("bookSubmit");
  btn.textContent = "Confirming…"; btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Confirm booking"; btn.disabled = false;
    openModal(name.value.trim());
    form.reset();
    state.time = null;
    renderSlots(); updateSummary();
  }, 1100);
});

/* ---------- Toast ---------- */
let toastT;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("is-visible");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("is-visible"), 2600);
}

/* ---------- Modal ---------- */
const modal = document.getElementById("modal");
function openModal(name) {
  document.getElementById("modalBody").textContent =
    `Thank you, ${name}. We've reserved ${state.room.name} on ${fmtDate(state.date)} at ${state.time}. A confirmation email is on its way.`;
  modal.classList.add("is-open");
}
modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) modal.classList.remove("is-open"); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.classList.remove("is-open"); });

/* ---------- Testimonials carousel ---------- */
const ttrack = document.getElementById("ttrack");
const tdots = document.getElementById("tdots");
let tIndex = 0;
ttrack.innerHTML = testimonials
  .map((t) => `<div class="tcard"><p class="tcard__quote">“${t.quote}”</p><p class="tcard__author">${t.author}</p><p class="tcard__role">${t.role}</p></div>`)
  .join("");
tdots.innerHTML = testimonials.map((_, i) => `<button type="button" aria-label="Testimonial ${i + 1}"></button>`).join("");
function goTestimonial(i) {
  tIndex = (i + testimonials.length) % testimonials.length;
  ttrack.style.transform = `translateX(-${tIndex * 100}%)`;
  tdots.querySelectorAll("button").forEach((b, bi) => b.classList.toggle("is-active", bi === tIndex));
}
tdots.addEventListener("click", (e) => {
  const btns = [...tdots.children];
  const i = btns.indexOf(e.target);
  if (i >= 0) goTestimonial(i);
});
goTestimonial(0);
setInterval(() => goTestimonial(tIndex + 1), 5500);

/* ---------- Init ---------- */
renderCalendar();
renderSlots();
updateSummary();
observeReveals();
document.querySelectorAll(".about__skills").forEach((s) => skillIo.observe(s));
