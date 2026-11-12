/* ============================================================
   AutoPrime — Lógica de la aplicación
   Portal (SPA): cada botón cambia el body manteniendo header y
   footer. Catálogo con imágenes y vídeos reales, filtros,
   favoritos (localStorage), tabla comparativa, tema y animaciones.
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

/* ---------- Inicio: destacados, comparativa rápida y favoritos ---------- */
/* Selección curada de modelos para la portada */
const DESTACADOS = [8, 13, 4, 3]; // Corvette C8, Huracán EVO, 911 Carrera S, Model 3

function renderDestacados() {
  const cont = $("#grid-destacados");
  if (!cont) return;
  const lista = DESTACADOS.map((id) => VEHICLES.find((v) => v.id === id)).filter(Boolean);
  cont.innerHTML = lista.map((v, i) => cardHTML(v, i)).join("");
  bindCardMedia(cont);
}

function renderComparativaRapida() {
  const body = $("#tabla-mini-body");
  if (!body) return;
  const top = [...VEHICLES].sort((a, b) => b.hp - a.hp).slice(0, 4);
  body.innerHTML = top.map((v) => `
    <tr data-id="${v.id}">
      <td class="tabla__model">
        <img src="${imgPath(v)}" alt="" loading="lazy" />
        <span>${esc(v.marca)} <strong>${esc(v.modelo)}</strong></span>
      </td>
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
}

function renderFavTeaser() {
  const cont = $("#fav-teaser");
  if (!cont) return;
  const favs = VEHICLES.filter((v) => state.favoritos.has(v.id));
  if (!favs.length) {
    cont.innerHTML = `
      <div class="fav-teaser__empty">
        <p>Aún no has guardado ningún auto. Toca el <strong>♡</strong> en cualquier tarjeta para añadirlo aquí.</p>
        <a href="#catalogo" class="btn btn--primary">Explorar el catálogo</a>
      </div>`;
    return;
  }
  cont.innerHTML = `
    <p class="fav-teaser__count">Tienes <strong>${favs.length}</strong> ${favs.length === 1 ? "auto guardado" : "autos guardados"}.</p>
    <div class="grid grid--fav">${favs.slice(0, 3).map((v, i) => cardHTML(v, i)).join("")}</div>
    <div class="home-sec__more">
      <a href="#favoritos" class="btn btn--ghost">Ver todos mis favoritos →</a>
    </div>`;
  bindCardMedia(cont);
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

/* ---------- Portal de detalle (vista dentro de la misma página) ---------- */
function detalleHTML(v) {
  const c = CREDITS[v.id];
  const fav = state.favoritos.has(v.id);
  const relacionados = VEHICLES.filter((x) => x.tipo === v.tipo && x.id !== v.id).slice(0, 3);
  const specs = [
    ["Potencia", `${v.hp} CV`],
    ["0-100 km/h", `${v.cero} s`],
    ["Vel. máx.", `${v.vel} km/h`],
    ["Año", `${v.anio}`],
    ["Tipo", v.tipo],
    ["Precio", fmt(v.precio)],
  ];
  return `
  <a class="detalle__back" href="#catalogo">← Volver al catálogo</a>
  <div class="detalle__grid">
    <div class="detalle__media">
      <video class="detalle__video" controls autoplay muted loop playsinline poster="${imgPath(v)}">
        <source src="${vidPath(v)}" type="video/mp4" />
      </video>
    </div>
    <div class="detalle__info">
      <p class="detalle__tag">${esc(v.tipo)} · ${v.anio}</p>
      <h2 class="detalle__title">${esc(v.marca)} ${esc(v.modelo)}</h2>
      <p class="detalle__price">${fmt(v.precio)} <small>USD</small></p>
      <p class="detalle__desc">${esc(v.desc)}</p>
      <div class="detalle__specs">
        ${specs.map(([k, val]) => `<div class="spec"><div class="spec__k">${esc(k)}</div><div class="spec__v">${esc(String(val))}</div></div>`).join("")}
      </div>
      ${c ? `<p class="detalle__credit">📷 Foto: ${esc(c.a)} — ${esc(c.l)} (Wikimedia Commons)</p>` : ""}
      <div class="detalle__actions">
        <button class="btn ${fav ? "btn--primary" : "btn--ghost"}" data-fav="${v.id}">${fav ? "♥ En favoritos" : "♡ Guardar en favoritos"}</button>
        <a href="#contacto" class="btn btn--outline">Pedir información</a>
        <a href="#comparativa" class="btn btn--outline">Comparar</a>
      </div>
    </div>
  </div>
  ${relacionados.length ? `
  <div class="detalle__rel">
    <h3 class="detalle__rel-title">También te puede interesar</h3>
    <div class="detalle__rel-grid">
      ${relacionados.map((r) => `
        <a class="detalle__rel-card" href="#detalle/${r.id}" data-detail="${r.id}">
          <img src="${imgPath(r)}" alt="${esc(r.marca)} ${esc(r.modelo)}" loading="lazy" decoding="async" />
          <span class="detalle__rel-name">${esc(r.marca)} ${esc(r.modelo)}</span>
          <span class="detalle__rel-price">${fmt(r.precio)}</span>
        </a>`).join("")}
    </div>
  </div>` : ""}`;
}

function renderDetalle(id) {
  const v = VEHICLES.find((x) => x.id === +id);
  const cont = $("#detalle-contenido");
  if (!cont) return;
  if (!v) { cont.innerHTML = ""; location.hash = "#catalogo"; return; }
  cont.innerHTML = detalleHTML(v);
  document.title = `${v.marca} ${v.modelo} — AutoPrime`;
}

/* Abre el portal de detalle (manteniendo header y footer) */
function openDetail(id) {
  const hash = `#detalle/${+id}`;
  if (location.hash === hash) router();
  else location.hash = hash;
}

/* ---------- Favoritos ---------- */
function toggleFav(id) {
  id = +id;
  if (state.favoritos.has(id)) { state.favoritos.delete(id); toast("Quitado de favoritos"); }
  else { state.favoritos.add(id); toast("♥ Añadido a favoritos"); }
  localStorage.setItem("autoprime-fav", JSON.stringify([...state.favoritos]));
  renderGrid();
  renderTabla();
  renderComparativaRapida();
  renderFavTeaser();
  // Refrescar el botón de favoritos del portal de detalle (sin recargar el vídeo)
  const btn = $("#detalle-contenido [data-fav]");
  if (btn && +btn.dataset.fav === id) {
    const on = state.favoritos.has(id);
    btn.innerHTML = on ? "♥ En favoritos" : "♡ Guardar en favoritos";
    btn.classList.toggle("btn--primary", on);
    btn.classList.toggle("btn--ghost", !on);
  }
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
    if (location.hash === "#catalogo") showView("catalogo");
    else location.hash = "#catalogo";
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

  // Delegación: favoritos, detalle (portal) y orden de tabla
  document.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
    const th = e.target.closest("#tabla-cars th[data-sort]");
    if (th) { setSort(th.dataset.sort); return; }
    const tr = e.target.closest("#tabla-body tr");
    if (tr && !e.target.closest("button")) { openDetail(tr.dataset.id); return; }
    const det = e.target.closest("[data-detail]");
    if (det) { openDetail(det.dataset.detail); return; }
  });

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

/* ---------- Portal: enrutado de vistas (SPA) ---------- */
/* El header y el footer no cambian; solo se muestra la vista activa.
   Cada botón/enlace de la web es un portal: cambia el body según el
   contenido a presentar sin salir de la misma página/pestaña. */
const VIEWS = ["inicio", "catalogo", "comparativa", "favoritos", "contacto", "detalle"];
const VIEW_TITLES = {
  inicio: "AutoPrime — Concesionario Premium",
  catalogo: "Catálogo — AutoPrime",
  comparativa: "Comparativa — AutoPrime",
  favoritos: "Favoritos — AutoPrime",
  contacto: "Contacto — AutoPrime",
};
let countersDone = false;

/* Interpreta el hash: #detalle/<id> o #<vista> */
function parseHash() {
  const h = (location.hash || "").replace(/^#/, "");
  const m = h.match(/^detalle\/(\d+)$/);
  if (m) return { view: "detalle", id: +m[1] };
  return { view: VIEWS.includes(h) ? h : "inicio", id: null };
}

function showView(name) {
  if (!VIEWS.includes(name)) name = "inicio";
  $$(".view").forEach((v) => v.classList.toggle("active", v.dataset.view === name));
  // En el detalle, mantén resaltado el enlace de Catálogo
  const navName = name === "detalle" ? "catalogo" : name;
  $$(".nav__link").forEach((a) => a.classList.toggle("active", a.dataset.view === navName));
  if (VIEW_TITLES[name]) document.title = VIEW_TITLES[name];
  window.scrollTo({ top: 0, behavior: "instant" });
  observeReveals();
  if (name === "inicio" && !countersDone) { countersDone = true; animateCounters(); }
}

function router() {
  const { view, id } = parseHash();
  if (view === "detalle") renderDetalle(id);
  showView(view);
}

/* ---------- Google Sign-In (login por Google) ---------- */
// Sustituye este valor por tu Client ID de Google Cloud Console
// (APIs y servicios -> Credenciales -> ID de cliente de OAuth 2.0 -> Aplicación web).
// Orígenes autorizados: http://localhost, https://tu-dominio, https://joseantonio6.github.io
const GOOGLE_CLIENT_ID = "TU_CLIENT_ID.apps.googleusercontent.com";
const GOOGLE_AUTH_KEY = "ap_google_user";

function decodeJwtPayload(token) {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(decodeURIComponent(escape(atob(base64))));
  } catch (e) {
    return null;
  }
}

function getGoogleUser() {
  try { return JSON.parse(localStorage.getItem(GOOGLE_AUTH_KEY)); } catch (e) { return null; }
}

function setGoogleUser(u) {
  if (u) localStorage.setItem(GOOGLE_AUTH_KEY, JSON.stringify(u));
  else localStorage.removeItem(GOOGLE_AUTH_KEY);
}

function googleSignOut() {
  setGoogleUser(null);
  if (window.google && google.accounts && google.accounts.id) {
    google.accounts.id.disableAutoSelect();
  }
  renderGoogleUser();
  toast("Sesión cerrada");
}

function handleCredentialResponse(response) {
  const payload = decodeJwtPayload(response.credential);
  if (!payload) { toast("No se pudo leer la credencial de Google"); return; }
  const user = {
    sub: payload.sub,
    name: payload.name,
    email: payload.email,
    picture: payload.picture,
    given_name: payload.given_name,
  };
  setGoogleUser(user);
  renderGoogleUser();
  toast("¡Bienvenido, " + (user.given_name || user.name) + "!");
}

function renderGoogleUser() {
  const box = $("#google-auth");
  if (!box) return;
  const u = getGoogleUser();
  if (u) {
    box.innerHTML = `
      <div class="google-user">
        <img class="google-avatar" src="${u.picture}" alt="${u.name || ''}" referrerpolicy="no-referrer" />
        <span class="google-name">${u.name || u.email}</span>
        <button class="google-logout" id="google-logout" type="button" title="Cerrar sesión">Salir</button>
      </div>`;
    const btn = $("#google-logout");
    if (btn) btn.addEventListener("click", googleSignOut);
  } else {
    box.innerHTML = '<div id="g_id_signin"></div>';
    if (window.google && google.accounts && google.accounts.id) {
      google.accounts.id.renderButton(box.querySelector("#g_id_signin"), {
        theme: "outline", size: "medium", type: "standard", shape: "pill",
        text: "signin_with", locale: "es"
      });
    }
  }
}

function initGoogleAuth() {
  const box = $("#google-auth");
  if (!box) return;
  if (!window.google || !google.accounts || !google.accounts.id) {
    // GIS aún no cargó; reintentar
    setTimeout(initGoogleAuth, 300);
    return;
  }
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleCredentialResponse,
    auto_select: false,
    cancel_on_tap_outside: true,
  });
  renderGoogleUser();
}

/* ---------- Init ---------- */
let inited = false;
function init() {
  if (inited) return; // idempotente: evita duplicar listeners si se dispara dos veces
  inited = true;

  // Poblar select de marcas
  const marcas = [...new Set(VEHICLES.map((v) => v.marca))].sort();
  $("#f-marca").innerHTML = '<option value="">Todas</option>' + marcas.map((m) => `<option>${m}</option>`).join("");

  applyTheme();
  bindEvents();
  initGoogleAuth();
  bindScrollProgress();
  renderGrid();
  renderTabla();
  renderDestacados();
  renderComparativaRapida();
  renderFavTeaser();
  renderCreditos();
  observeReveals();

  // Hero: vídeo de un auto destacado (el montaje de presentación va de fondo)
  const heroCar = VEHICLES.find((v) => v.id === 8);
  $("#hero-car").innerHTML = `
    <video class="hero__video" autoplay muted loop playsinline preload="auto" poster="${imgPath(heroCar)}">
      <source src="${vidPath(heroCar)}" type="video/mp4" />
    </video>`;

  // Portal: enrutado por hash (#inicio, #catalogo, …)
  window.addEventListener("hashchange", router);
  router();
}

document.addEventListener("DOMContentLoaded", init);
