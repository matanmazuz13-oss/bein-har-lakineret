/* וילה בין הר לכנרת | אתר לדוגמה
   הטקסטים לקוחים מדף הוילה ב-LoveLoveIsrael ומהפלייר של הבעלים (מתורגמים לעברית). */

const photo = (k) => `img/photos/${k}.jpg`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "054-7534888",
  wa: "972547534888",            // לבדוק שיש וואטסאפ במספר
  mail: "villaslk100@gmail.com",
  host: "שרון ויניב",
  name: "וילה בין הר לכנרת",
  lat: 32.7081723, lng: 35.496756,   // מהסיכה בגוגל מפות
};

// תמונות הפתיחה
const HERO = ["aerial-view", "jacuzzi-view", "pool-house"];

// קרוסלת הוילה (פנים)
const SUITE = [
  ["living-billiard", "סלון ושולחן ביליארד"], ["kitchen", "המטבח"], ["dining-table", "פינת האוכל"],
  ["bedroom-green", "חדר שינה"], ["bedroom-view", "חדר שינה"], ["game-room", "חדר משחקים"],
  ["bedroom-family", "חדר שינה"], ["living-sofa", "פינת ישיבה"], ["bedroom-cream", "חדר שינה"],
  ["stairs-games", "גרם המדרגות"], ["bedroom-blue", "חדר שינה"], ["bathroom", "חדר רחצה"],
];

// החצר: כותרת + משפט מתוך התיאור שלהם
const YARD = [
  ["pool-loungers", "בריכה ענקית ומרעננת", "יש חצר מטופחת עם פינות ישיבה, ערסלים, פינת ברביקיו ובריכה ענקית ומרעננת."],
  ["jacuzzi-view", "מול הנוף של עמק יבנאל", "מול הנוף עוצר הנשימה של עמק יבנאל, הוילה ממוקמת בין הרי הגליל לכנרת."],
  ["lawn-gazebo", "מדשאות ופעילות לכל הגילאים", "מדשאות עם שערי כדורגל, כדורסל לילדים, שולחן פינג פונג, מיטות שיזוף ועוד..."],
  ["patio-swings", "פינות ישיבה וערסלים", "הרבה מתקני פעילות שמתאימים גם לילדים וגם למבוגרים."],
  ["bbq", "פינת ברביקיו", "חצר מטופחת עם פינות ישיבה, ערסלים ופינת ברביקיו."],
  ["aerial-view", "ירק וכרמי זיתים", "וילה טובלת בהרבה ירק וכרמי זיתים, ומוקפת בנוף עוצר נשימה הצופה אל עמק יבנאל."],
];

// הגלריה (כל התמונות)
const GALLERY = ["aerial-view", "pool-house", "living-billiard", "jacuzzi-view", "kitchen", "lawn-gazebo",
  "bedroom-green", "patio-swings", "dining-table", "pool-loungers", "game-room", "bedroom-view", "lounge-yard",
  "stairs-games", "jacuzzi-gazebo", "bedroom-family", "terrace-dining", "living-sofa", "swing-bench", "bedroom-cream",
  "patio-chairs", "bedroom-blue", "bbq", "bathroom", "aerial-yard"];

// המלצות מדף LoveLoveIsrael (מתורגמות מאנגלית)
const REVIEWS = [
  ["מאיר מורגנשטרן", "", "המקום מושלם", "המקום מושלם, נוף מהמם, הכל נקי ומסודר עם כל הפינוקים, מגוון משחקי שולחן כיפיים לכל הגילאים, ושירות מיוחד מהבעלים, שרואים שבאמת אכפת להם שהאורחים ייהנו עד הסוף ויותר... כבר מחכים לביקור הבא.", ""],
  ["קרנית בן אברהם", "", "מקום מדהים!", "מקום מדהים! מרווח ומעולה לילדים בכל הגילאים. המון משחקי שולחן. היה לנו כיף גדול. ממליצה בחום!", ""],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$$("[data-mail]").forEach((a) => { a.href = `mailto:${BIZ.mail}?subject=${encodeURIComponent("פנייה מהאתר – " + BIZ.name)}`; });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;


// ---------- hero intro: split title into letters ----------
(() => {
  const w = $(".hero h1 .word");
  const txt = w.textContent, n = txt.replace(/ /g, "").length; let i = 0;
  w.innerHTML = txt.split(" ").map((word) => `<span class="wd">${[...word].map((c) => `<span class="ch" style="--i:${i++};--n:${n}" aria-hidden="true">${c}</span>`).join("")}</span>`).join(" ");
  document.body.classList.add("intro");
})();

// ---------- header ----------
const head = $(".head");
const onScroll = () => head.classList.toggle("solid", scrollY > innerHeight * 0.6);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => openDrawer(false);
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") { openDrawer(false); closeLb(); } });

// ---------- hero slideshow ----------
const hero = $(".hero");
HERO.forEach((k, i) => {
  const d = document.createElement("div");
  d.className = "slide" + (i === 0 ? " on" : "");
  d.style.backgroundImage = `url(${photo(k)})`;
  hero.prepend(d);
});
const slides = $$(".hero .slide").reverse();
let hi = 0;
if (!reduce && slides.length > 1) setInterval(() => { slides[hi].classList.remove("on"); hi = (hi + 1) % slides.length; slides[hi].classList.add("on"); }, 6000);

// ---------- suite carousel ----------
function carousel(root, items, auto) {
  const track = $(".track", root), dots = root.nextElementSibling;
  track.innerHTML = items.map(([k, c]) => `<figure><img src="${photo(k)}" alt="${esc(c)}" loading="lazy"></figure>`).join("");
  dots.innerHTML = items.map((_, i) => `<button aria-label="תמונה ${i + 1}"></button>`).join("");
  const cap = $(".cap span", root);
  let i = 0, t;
  const go = (n) => {
    i = (n + items.length) % items.length;
    track.style.transform = `translateX(${i * 100}%)`;   // RTL: positive moves left
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    if (cap) cap.textContent = items[i][1];
  };
  $(".prev", root).onclick = () => { go(i - 1); reset(); };
  $(".next", root).onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  let x0 = null;
  root.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  root.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx > 0 ? 1 : -1)); reset(); } x0 = null; });
  const reset = () => { clearInterval(t); if (auto && !reduce) t = setInterval(() => go(i + 1), auto); };
  go(0); reset();
}
carousel($("#suite-car"), SUITE, 5000);

// ---------- yard split ----------
(() => {
  const pic = $("#yard .pic"), title = $("#yard h3"), text = $("#yard .txt p"), dots = $("#yard .dots"), box = $("#yard .fade-swap");
  pic.innerHTML = YARD.map(([k, h]) => `<img src="${photo(k)}" alt="${esc(h)}" loading="lazy">`).join("");
  dots.innerHTML = YARD.map((_, i) => `<button aria-label="${i + 1}"></button>`).join("");
  const imgs = $$("img", pic); let i = 0, t;
  const go = (n) => {
    i = (n + YARD.length) % YARD.length;
    imgs.forEach((im, j) => im.classList.toggle("on", j === i));
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    box.classList.add("out");
    setTimeout(() => { title.textContent = YARD[i][1]; text.textContent = YARD[i][2]; box.classList.remove("out"); }, 300);
  };
  const reset = () => { clearInterval(t); if (!reduce) t = setInterval(() => go(i + 1), 6500); };
  $("#yard .yprev").onclick = () => { go(i - 1); reset(); };
  $("#yard .ynext").onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  go(0); reset();
})();

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 9;
gal.innerHTML = GALLERY.map((k, i) => `<button data-i="${i}" ${i >= FIRST ? "hidden" : ""} aria-label="הגדלת תמונה"><img src="${photo(k)}" alt="" loading="lazy"></button>`).join("");
$("#more").onclick = (e) => { $$(".gal [hidden]").forEach((b) => (b.hidden = false)); e.currentTarget.remove(); };
const lb = $(".lb"), lbImg = $(".lb img"), lbCnt = $(".lb .cnt");
let li = 0, lastFocus;
const showLb = (n) => { li = (n + GALLERY.length) % GALLERY.length; lbImg.src = photo(GALLERY[li]); lbCnt.textContent = `${li + 1} / ${GALLERY.length}`; };
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lastFocus && lastFocus.focus(); }
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; lastFocus = b; showLb(+b.dataset.i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); });
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });

// ---------- reviews ----------
(() => {
  const row = $(".revs .row");
  row.innerHTML = REVIEWS.map(([n, d, h, t, r]) => `
    <article class="rv">
      <div class="q">”</div>
      <h4>${esc(h)}</h4>
      <p>${esc(t)}</p>
      <button class="rd" hidden>להמשך קריאה</button>
      ${r ? `<div class="reply"><b>תגובת ${BIZ.host}:</b> ${esc(r)}</div>` : ""}
      <div class="who"><div class="av">${esc(n.trim()[0])}</div><div class="nm">${esc(n)}</div><div class="stars" aria-label="5 מתוך 5">★★★★★</div>${d ? `<div class="dt">${d}</div>` : ""}</div>
    </article>`).join("");
  $$(".rv").forEach((c) => {
    const p = $("p", c), b = $(".rd", c);
    requestAnimationFrame(() => { if (p.scrollHeight > p.clientHeight + 2) b.hidden = false; });
    b.onclick = () => { c.classList.toggle("open"); b.textContent = c.classList.contains("open") ? "סגירה" : "להמשך קריאה"; };
  });
  const dots = $(".revs + .dots");
  let i = 0;
  const per = () => (innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3);
  const pages = () => Math.max(1, REVIEWS.length - per() + 1);
  const draw = () => {
    dots.innerHTML = Array.from({ length: pages() }, (_, j) => `<button aria-label="${j + 1}" class="${j === i ? "on" : ""}"></button>`).join("");
    $$("button", dots).forEach((b, j) => (b.onclick = () => go(j)));
  };
  const go = (n) => {
    const few = REVIEWS.length <= per();
    $(".revs").classList.toggle("few", few);
    i = Math.min(Math.max(n, 0), pages() - 1);
    const card = $(".rv", row);
    row.style.transform = `translateX(${i * (card.offsetWidth + 18)}px)`;
    draw();
  };
  $(".revs .prev").onclick = () => go(i - 1);
  $(".revs .next").onclick = () => go(i + 1);
  let x0 = null;
  row.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  row.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx > 0 ? 1 : -1)); x0 = null; });
  addEventListener("resize", () => go(i));
  go(0);
})();

// ---------- contact form -> WhatsApp ----------
const today = new Date().toISOString().slice(0, 10);
$$('.form input[type=date]').forEach((d) => (d.min = today));
$("#cin").addEventListener("change", (e) => { $("#cout").min = e.target.value; });
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const fmt = (v) => (v ? v.split("-").reverse().join(".") : "");
  const lines = [`שלום ${BIZ.host}, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${fmt(f.get("cin"))}${f.get("cout") ? " עד " + fmt(f.get("cout")) : ""}`);
  if (f.get("guests")) lines.push("מספר אורחים: " + f.get("guests"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});




// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "beinhar-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

// ---------- reveal on scroll ----------
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".rv-in").forEach((el) => io.observe(el));

// active link in drawer
const secs = $$("main section[id]");
const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$(".drawer a.l").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach((s) => io2.observe(s));
$("#year").textContent = new Date().getFullYear();
