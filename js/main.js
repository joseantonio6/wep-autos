/* ============================================================
   AutoPrime — Lógica de la aplicación
   Catálogo con imágenes y vídeos reales, filtros, favoritos
   (localStorage), modal, tabla comparativa, tema y animaciones.
   ============================================================ */

"use strict";

/* ---------- Datos de vehículos ---------- */
/* slug = nombre del archivo de imagen/vídeo en assets/{img,video}/cars/ */
const VEHICLES = [
  { id: 1,  slug: "bmw-m4-competition",    marca: "BMW",         modelo: "M4 Competition",     anio: 2025, precio: 92000,  hp: 510, vel: 290, cero: 3.5, tipo: "Deportivo", color: "#1e6fd9", desc: "Coupé deportivo con motor biturbo de 6 cilindros, tracción total y un chasis afinado en Nürburgring." },
  { id: 2,  slug: "ford-mustang-gt",       marca: "Ford",        modelo: "Mustang GT",         anio: 2024, precio: 58000,  hp: 486, vel: 250, cero: 4.2, tipo: "Deportivo", color: "#d93a1e", desc: "El muscle car americano por excelencia. V8 atmosférico, sonido inconfundible y presencia brutal." },
  { id: 3,  slug: "tesla-model-3",         marca: "Tesla",       modelo: "Model 3 Performance",anio: 2025, precio: 54000,  hp: 510, vel: 261, cero: 3.1, tipo: "Eléctrico", color: "#c8ccd4", desc: "Sedán eléctrico con aceleración de superdeportivo, autonomía de 550 km y conducción autónoma mejorada." },
  { id: 4,  slug: "porsche-911-carrera-s", marca: "Porsche",     modelo: "911 Carrera S",      anio: 2025, precio: 138000, hp: 480, vel: 308, cero: 3.4, tipo: "Deportivo", color: "#e8b23a", desc: "El deportivo de referencia. Motor bóxer 6 cilindros, equilibrio perfecto y ADN de circuito." },
  { id: 5,  slug: "toyota-rav4-hybrid",    marca: "Toyota",      modelo: "RAV4 Hybrid",        anio: 2024, precio: 36000,  hp: 219, vel: 180, cero: 7.8, tipo: "SUV",       color: "#2f9e6e", desc: "SUV híbrido fiable y eficiente. Consumo de 5,2 l/100 km y espacio para toda la familia." },
  { id: 6,  slug: "audi-rs-e-tron-gt",     marca: "Audi",        modelo: "RS e-tron GT",       anio: 2025, precio: 152000, hp: 646, vel: 250, cero: 3.3, tipo: "Eléctrico", color: "#7a5cff", desc: "Gran turismo eléctrico de 800 V. Carga ultrarrápida y lujo alemán en cada detalle." },
  { id: 7,  slug: "mercedes-glc",          marca: "Mercedes",    modelo: "GLC 300",            anio: 2024, precio: 52000,  hp: 258, vel: 240, cero: 6.2, tipo: "SUV",       color: "#3a3f4a", desc: "SUV premium con interior de otro nivel, tecnología MBUX y confort de primera." },
  { id: 8,  slug: "chevrolet-corvette-c8", marca: "Chevrolet",   modelo: "Corvette C8",        anio: 2025, precio: 88000,  hp: 495, vel: 312, cero: 2.9, tipo: "Deportivo", color: "#e03a3a", desc: "Motor central V8, 0-100 en menos de 3 segundos. El superdeportivo con mejor relación precio-prestaciones." },
  { id: 9,  slug: "honda-civic-type-r",    marca: "Honda",       modelo: "Civic Type R",       anio: 2024, precio: 46000,  hp: 329, vel: 275, cero: 5.4, tipo: "Deportivo", color: "#d93a5c", desc: "Hot hatch de tracción delantera con el mejor chasis de su clase. Puro y divertido." },
  { id: 10, slug: "volvo-xc90",            marca: "Volvo",       modelo: "XC90 Recharge",      anio: 2025, precio: 74000,  hp: 455, vel: 180, cero: 5.4, tipo: "SUV",       color: "#4a6b8a", desc: "SUV híbrido enchufable de 7 plazas con seguridad líder mundial y diseño escandinavo." },
  { id: 11, slug: "nissan-gt-r-nismo",     marca: "Nissan",      modelo: "GT-R Nismo",         anio: 2024, precio: 220000, hp: 600, vel: 315, cero: 2.8, tipo: "Deportivo", color: "#2a2f3a", desc: "Godzilla. Tracción total inteligente, V6 biturbo y una leyenda viva del automovilismo." },
  { id: 12, slug: "hyundai-ioniq-5-n",     marca: "Hyundai",     modelo: "Ioniq 5 N",          anio: 2025, precio: 67000,  hp: 650, vel: 260, cero: 3.4, tipo: "Eléctrico", color: "#3ad9c4", desc: "El primer eléctrico con alma de hot hatch: modo N, sonido sintetizado y diversión garantizada." },
  { id: 13, slug: "lamborghini-huracan-evo",marca: "Lamborghini",modelo: "Huracán EVO",        anio: 2025, precio: 320000, hp: 640, vel: 325, cero: 2.9, tipo: "Deportivo", color: "#d9b23a", desc: "V10 atmosférico de 640 CV. Un toro italiano que ruge y acelera como ningún otro." },
  { id: 14, slug: "jeep-wrangler-rubicon", marca: "Jeep",        modelo: "Wrangler Rubicon",   anio: 2024, precio: 48000,  hp: 272, vel: 160, cero: 7.5, tipo: "SUV",       color: "#2f7a3a", desc: "El todoterreno definitivo. Ejes rígidos, bloqueos de diferencial y capacidad off-road sin límites." },
  { id: 15, slug: "ford-f-150-raptor",     marca: "Ford",        modelo: "F-150 Raptor",       anio: 2025, precio: 78000,  hp: 450, vel: 180, cero: 5.2, tipo: "Pickup",    color: "#b03a2a", desc: "Pickup de alto rendimiento con suspensión de largo recorrido, lista para el desierto." },
  { id: 16, slug: "bmw-ix",                marca: "BMW",         modelo: "iX xDrive50",        anio: 2025, precio: 98000,  hp: 523, vel: 200, cero: 4.6, tipo: "Eléctrico", color: "#5a6a8a", desc: "SUV eléctrico de lujo con 630 km de autonomía y un interior futurista y espacioso." },
];

/* ---------- Créditos de las fotos (Wikimedia Commons, licencias libres) ---------- */
const CREDITS = {
  1:  { a: "Vauxford",         l: "CC BY-SA 4.0" },
  2:  { a: "Vauxford",         l: "CC BY-SA 4.0" },
  3:  { a: "iMoD Official",    l: "CC BY 3.0"    },
  4:  { a: "TTTNIS",           l: "CC0"          },
  5:  { a: "Vauxford",         l: "CC BY-SA 4.0" },
  6:  { a: "Nimda01",          l: "CC BY-SA 4.0" },
  7:  { a: "LuvsMG481",        l: "CC BY-SA 4.0" },
  8:  { a: "Calreyn88",        l: "CC BY-SA 4.0" },
  9:  { a: "Dinkun Chen",      l: "CC BY-SA 4.0" },
  10: { a: "Alexander Migl",   l: "CC BY-SA 4.0" },
  11: { a: "Kazyakuruma",      l: "CC BY-SA 4.0" },
  12: { a: "Alexander-93",     l: "CC BY-SA 4.0" },
  13: { a: "MrWalkr",          l: "CC BY-SA 4.0" },
  14: { a: "Benespit",         l: "CC BY-SA 4.0" },
  15: { a: "Calreyn88",        l: "CC BY-SA 4.0" },
  16: { a: "Damian B Oh",      l: "CC BY-SA 4.0" },
};

const PAD = (n) => String(n).padStart(2, "0");
const imgPath = (v) => `assets/img/cars/${PAD(v.id)}-${v.slug}.jpg`;
const vidPath = (v) => `assets/video/cars/${PAD(v.id)}-${v.slug}.mp4`;

/* ---------- Estado ---------- */
const state = {
  filtros: { buscar: "", marca: "", tipo: "", precio: "", orden: "destacado" },
  favoritos: new Set(JSON.parse(localStorage.getItem("autoprime-fav") || "[]")),
  tema: localStorage.getItem("autoprime-tema") || "dark",
  tabla: { key: "hp", dir: -1 },
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Utilidades ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const fmt = (n) => "$" + n.toLocaleString("en-US");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Arte del vehículo (SVG de respaldo si falta la foto) ---------- */
function carSVG(v) {
  const g1 = v.color, g2 = shade(v.color, -35);
  return `<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(v.marca + " " + v.modelo)}">
    <defs>
      <linearGradient id="bg-${v.id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${g1}"/><stop offset="100%" stop-color="${g2}"/>
      </linearGradient>
    </defs>
    <rect width="480" height="270" fill="url(#bg-${v.id})"/>
    <g transform="translate(40,95)">
      <path d="M20 60 L70 20 Q90 5 120 5 L300 5 Q340 5 360 30 L400 60 Q420 70 420 90 L420 100 Q420 110 410 110 L370 110 Q360 110 355 105 L330 105 Q325 110 315 110 L165 110 Q155 110 150 105 L125 105 Q120 110 110 110 L70 110 Q60 110 55 105 L20 105 Q10 105 10 95 L10 80 Q10 65 20 60 Z"
        fill="#ffffff" opacity=".85" stroke="#000" stroke-opacity=".3" stroke-width="2"/>
      <circle cx="120" cy="110" r="34" fill="#0b0e14"/><circle cx="120" cy="110" r="16" fill="#c8ccd4"/>
      <circle cx="360" cy="110" r="34" fill="#0b0e14"/><circle cx="360" cy="110" r="16" fill="#c8ccd4"/>
    </g>
  </svg>`;
}
function shade(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, (n >> 16) + Math.round((pct / 100) * 255)));
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + Math.round((pct / 100) * 255)));
  const b = Math.min(255, Math.max(0, (n & 0xff) + Math.round((pct / 100) * 255)));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

/* ---------- Media (foto + vídeo) ---------- */
function mediaHTML(v, opts = {}) {
  const src = imgPath(v);
  const cls = opts.class || "media";
  return `
    <img class="${cls}__img" src="${src}" alt="${esc(v.marca)} ${esc(v.modelo)}" loading="lazy" decoding="async"
         onerror="this.style.display='none';this.parentElement.classList.add('media--fallback')" />
    <div class="media__fallback-art">${carSVG(v)}</div>
    <video class="${cls}__video" muted loop playsinline preload="none" poster="${src}" data-video="${v.id}">
      <source src="${vidPath(v)}" type="video/mp4" />
    </video>
    <span class="media__badge">▶ vídeo</span>`;
}

/* ---------- Render de tarjetas ---------- */
function cardHTML(v, i = 0) {
  const fav = state.favoritos.has(v.id);
  return `
  <article class="card reveal visible" data-id="${v.id}" style="--i:${i}">
    <div class="card__art">
      ${mediaHTML(v, { class: "media" })}
      <span class="card__type">${esc(v.tipo)}</span>
      <button class="card__fav ${fav ? "active" : ""}" data-fav="${v.id}" aria-label="Favorito">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="card__body">
      <p class="card__tag">${esc(v.tipo)} · ${v.anio}</p>
      <h3 class="card__name">${esc(v.marca)} ${esc(v.modelo)}</h3>
      <p class="card__meta"><span>⚡ ${v.hp} CV</span><span>🚀 0-100 ${v.cero}s</span><span>🏁 ${v.vel} km/h</span></p>
      <p class="card__price">${fmt(v.precio)} <small>USD</small></p>
      <div class="card__actions">
        <button class="btn btn--primary" data-detail="${v.id}">Ver detalle</button>
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  const { buscar, marca, tipo, precio, orden } = state.filtros;
  let lista = VEHICLES.filter((v) => {
    const q = buscar.toLowerCase();
    const okQ = !q || (v.marca + " " + v.modelo).toLowerCase().includes(q);
    const okM = !marca || v.marca === marca;
    const okT = !tipo || v.tipo === tipo;
    const okP = !precio || v.precio <= +precio;
    return okQ && okM && okT && okP;
  });

  const ordenes = {
    "destacado": (a, b) => b.hp - a.hp,
    "precio-asc": (a, b) => a.precio - b.precio,
    "precio-desc": (a, b) => b.precio - a.precio,
    "hp-desc": (a, b) => b.hp - a.hp,
    "anio-desc": (a, b) => b.anio - a.anio,
  };
  lista.sort(ordenes[orden] || ordenes["destacado"]);

  $("#grid").innerHTML = lista.map((v, i) => cardHTML(v, i)).join("");
  $("#vacio").classList.toggle("hidden", lista.length > 0);
  bindCardMedia($("#grid"));
  renderFavs();
}

function renderFavs() {
  const favs = VEHICLES.filter((v) => state.favoritos.has(v.id));
  $("#grid-fav").innerHTML = favs.map((v, i) => cardHTML(v, i)).join("");
  $("#fav-vacio").classList.toggle("hidden", favs.length > 0);
  $("#fav-count").textContent = state.favoritos.size;
  bindCardMedia($("#grid-fav"));
}

/* Reproduce el vídeo de la tarjeta al pasar el ratón */
function bindCardMedia(scope) {
  if (!scope) return;
  scope.querySelectorAll(".card").forEach((card) => {
    if (card.dataset.mediaBound) return;
    card.dataset.mediaBound = "1";
    const video = card.querySelector("video.media__video");
    if (!video) return;
    if (reduceMotion) return;
    card.addEventListener("mouseenter", () => {
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
      card.classList.add("is-playing");
    });
    card.addEventListener("mouseleave", () => {
      video.pause();
      try { video.currentTime = 0; } catch (e) {}
      card.classList.remove("is-playing");
    });
  });
}

/* ---------- Tabla comparativa ---------- */
const TABLA_COLS = [
  { key: "marca",  label: "Modelo",      type: "text" },
  { key: "tipo",   label: "Tipo",        type: "text" },
  { key: "anio",   label: "Año",         type: "num"  },
  { key: "hp",     label: "CV",          type: "num"  },
  { key: "cero",   label: "0-100 (s)",   type: "num"  },
  { key: "vel",    label: "Vel. máx (km/h)", type: "num" },
  { key: "precio", label: "Precio",      type: "num"  },
];

function renderTabla() {
  const { key, dir } = state.tabla;
  const rows = [...VEHICLES].sort((a, b) => {
    const x = a[key], y = b[key];
    if (typeof x === "string") return x.localeCompare(y) * dir;
    return (x - y) * dir;
  });

  $("#tabla-body").innerHTML = rows.map((v) => `
    <tr data-id="${v.id}">
      <td class="tabla__model">
        <img src="${imgPath(v)}" alt="" loading="lazy" />
        <span>${esc(v.marca)} <strong>${esc(v.modelo)}</strong></span>
      </td>
      <td><span class="pill">${esc(v.tipo)}</span></td>
      <td class="num">${v.anio}</td>
      <td class="num">${v.hp}</td>
      <td class="num">${v.cero.toLocaleString("es-ES")}</td>
      <td class="num">${v.vel}</td>
      <td class="num">${fmt(v.precio)}</td>
      <td class="tabla__act">
        <button class="btn btn--ghost btn--xs" data-detail="${v.id}">Detalle</button>
        <button class="btn btn--xs ${state.favoritos.has(v.id) ? "btn--primary" : "btn--outline"}" data-fav="${v.id}">
          ${state.favoritos.has(v.id) ? "♥" : "♡"}
        </button>
      </td>
    </tr>`).join("");

  $$("#tabla-cars th[data-sort]").forEach((th) => {
    th.classList.toggle("sorted", th.dataset.sort === key);
    th.dataset.dir = th.dataset.sort === key ? (dir === 1 ? "asc" : "desc") : "";
  });

  const precios = VEHICLES.map((v) => v.precio);
  const min = Math.min(...precios), max = Math.max(...precios);
  const media = Math.round(precios.reduce((a, b) => a + b, 0) / precios.length);
  $("#tabla-resumen").innerHTML =
    `Precio más bajo <strong>${fmt(min)}</strong> · medio <strong>${fmt(media)}</strong> · más alto <strong>${fmt(max)}</strong> · ` +
    `${VEHICLES.length} modelos · potencia media <strong>${Math.round(VEHICLES.reduce((a, v) => a + v.hp, 0) / VEHICLES.length)} CV</strong>`;
}

function setSort(key) {
  if (state.tabla.key === key) state.tabla.dir *= -1;
  else { state.tabla.key = key; state.tabla.dir = key === "marca" || key === "tipo" ? 1 : -1; }
  renderTabla();
}

/* ---------- Modal ---------- */
function openModal(id) {
  const v = VEHICLES.find((x) => x.id === +id);
  if (!v) return;
  $("#modal-art").innerHTML = `
    <video class="modal__video" controls autoplay muted loop playsinline poster="${imgPath(v)}">
      <source src="${vidPath(v)}" type="video/mp4" />
    </video>`;
  $("#modal-tag").textContent = `${v.tipo} · ${v.anio}`;
  $("#modal-title").textContent = `${v.marca} ${v.modelo}`;
  $("#modal-price").textContent = fmt(v.precio) + " USD";
  $("#modal-desc").textContent = v.desc;
  $("#modal-specs").innerHTML = [
    ["Potencia", `${v.hp} CV`],
    ["0-100 km/h", `${v.cero} s`],
    ["Vel. máx.", `${v.vel} km/h`],
    ["Precio", fmt(v.precio)],
  ].map(([k, val]) => `<div class="spec"><div class="spec__k">${k}</div><div class="spec__v">${val}</div></div>`).join("");
  const c = CREDITS[v.id];
  $("#modal-credit").innerHTML = c
    ? `📷 Foto: ${esc(c.a)} — ${esc(c.l)} (Wikimedia Commons)`
    : "";
  $("#modal-fav").textContent = state.favoritos.has(v.id) ? "♥ En favoritos" : "♥ Guardar en favoritos";
  $("#modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  $("#modal").classList.add("hidden");
  document.body.style.overflow = "";
  const vid = $("#modal-art video");
  if (vid) vid.pause();
}

/* ---------- Favoritos ---------- */
function toggleFav(id) {
  id = +id;
  if (state.favoritos.has(id)) { state.favoritos.delete(id); toast("Quitado de favoritos"); }
  else { state.favoritos.add(id); toast("♥ Añadido a favoritos"); }
  localStorage.setItem("autoprime-fav", JSON.stringify([...state.favoritos]));
  renderGrid();
  renderTabla();
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
}

/* ---------- Tema ---------- */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.tema);
  $("#theme-toggle").textContent = state.tema === "dark" ? "🌙" : "☀️";
}
function toggleTheme() {
  state.tema = state.tema === "dark" ? "light" : "dark";
  localStorage.setItem("autoprime-tema", state.tema);
  applyTheme();
}

/* ---------- Contadores animados ---------- */
function animateCounters() {
  $$(".stat__num[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    const dur = 1200, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
function observeReveals() { $$(".reveal:not(.visible)").forEach((el) => io.observe(el)); }

/* ---------- Barra de progreso de scroll ---------- */
function bindScrollProgress() {
  const bar = $("#progress");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Créditos (footer) ---------- */
function renderCreditos() {
  const items = VEHICLES.map((v) => {
    const c = CREDITS[v.id];
    return c ? `<li><strong>${esc(v.marca)} ${esc(v.modelo)}</strong> — ${esc(c.a)} · ${esc(c.l)}</li>` : "";
  }).join("");
  $("#creditos-lista").innerHTML = items;
}

/* ---------- Eventos ---------- */
function bindEvents() {
  // Hero search
  $("#hero-search").addEventListener("submit", (e) => {
    e.preventDefault();
    state.filtros.buscar = $("#hero-search-input").value.trim();
    $("#f-buscar").value = state.filtros.buscar;
    renderGrid();
    $("#catalogo").scrollIntoView({ behavior: "smooth" });
  });

  // Filtros
  $("#f-buscar").addEventListener("input", (e) => { state.filtros.buscar = e.target.value.trim(); renderGrid(); });
  $("#f-marca").addEventListener("change", (e) => { state.filtros.marca = e.target.value; renderGrid(); });
  $("#f-tipo").addEventListener("change", (e) => { state.filtros.tipo = e.target.value; renderGrid(); });
  $("#f-precio").addEventListener("change", (e) => { state.filtros.precio = e.target.value; renderGrid(); });
  $("#f-orden").addEventListener("change", (e) => { state.filtros.orden = e.target.value; renderGrid(); });
  $("#f-limpiar").addEventListener("click", () => {
    state.filtros = { buscar: "", marca: "", tipo: "", precio: "", orden: "destacado" };
    ["#f-buscar", "#f-marca", "#f-tipo", "#f-precio", "#f-orden"].forEach((s) => ($(s).value = ""));
    $("#f-orden").value = "destacado";
    renderGrid();
  });
  $("#vacio-btn").addEventListener("click", () => $("#f-limpiar").click());

  // Delegación: favoritos, detalle y orden de tabla
  document.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
    const th = e.target.closest("#tabla-cars th[data-sort]");
    if (th) { setSort(th.dataset.sort); return; }
    const tr = e.target.closest("#tabla-body tr");
    if (tr && !e.target.closest("button")) { openModal(tr.dataset.id); return; }
    const det = e.target.closest("[data-detail]");
    if (det) { openModal(det.dataset.detail); return; }
  });

  // Modal
  $("#modal-close").addEventListener("click", closeModal);
  $("#modal-backdrop").addEventListener("click", closeModal);
  $("#modal-fav").addEventListener("click", () => {
    const id = $("#modal-title").textContent;
    const v = VEHICLES.find((x) => `${x.marca} ${x.modelo}` === id);
    if (v) { toggleFav(v.id); $("#modal-fav").textContent = state.favoritos.has(v.id) ? "♥ En favoritos" : "♥ Guardar en favoritos"; }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Tema
  $("#theme-toggle").addEventListener("click", toggleTheme);

  // Menú móvil
  $("#btn-menu").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $$(".nav__link").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("open")));

  // Navbar con sombra al hacer scroll
  window.addEventListener("scroll", () => {
    $("#navbar").style.boxShadow = window.scrollY > 10 ? "0 4px 24px rgba(0,0,0,.25)" : "none";
  }, { passive: true });

  // Contacto
  $("#contacto-form").addEventListener("submit", (e) => {
    e.preventDefault();
    toast("✅ Mensaje enviado (demo). Te contactaremos pronto.");
    e.target.reset();
  });
}

/* ---------- Init ---------- */
function init() {
  // Poblar select de marcas
  const marcas = [...new Set(VEHICLES.map((v) => v.marca))].sort();
  $("#f-marca").innerHTML = '<option value="">Todas</option>' + marcas.map((m) => `<option>${m}</option>`).join("");

  applyTheme();
  bindEvents();
  bindScrollProgress();
  renderGrid();
  renderTabla();
  renderCreditos();
  animateCounters();
  observeReveals();

  // Hero: vídeo de un auto destacado (el montaje de presentación va de fondo)
  const heroCar = VEHICLES.find((v) => v.id === 8);
  $("#hero-car").innerHTML = `
    <video class="hero__video" autoplay muted loop playsinline preload="auto" poster="${imgPath(heroCar)}">
      <source src="${vidPath(heroCar)}" type="video/mp4" />
    </video>`;
}

document.addEventListener("DOMContentLoaded", init);
