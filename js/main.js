/* ============================================================
   AutoPrime — Showroom premium
   HTML/CSS/JS puro. Sin dependencias.
   ============================================================ */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ESC_MAP[c]);

  const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const fmtPrice = (n) => usd.format(n);
  const fmtCero = (n) => Number(n).toFixed(1).replace(".", ",");
  const cuotaMensual = (precio, enganchePct = 20, meses = 60, tasaAnual = 8) => {
    const capital = Math.max(0, precio * (1 - enganchePct / 100));
    const r = tasaAnual / 100 / 12;
    if (r <= 0) return Math.round(capital / meses);
    const factor = Math.pow(1 + r, meses);
    return Math.round((capital * r * factor) / (factor - 1));
  };
  const pad2 = (n) => String(n).padStart(2, "0");
  const imgBase = (v) => `assets/img/cars/opt/${pad2(v.id)}-${v.slug}`;
  const videoSrc = (v) => `assets/video/cars/${pad2(v.id)}-${v.slug}.mp4`;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const HEART_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  const ARROW_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const CHECK_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* ---------- Catálogo real (16 vehículos) ---------- */
  const VEHICLES = [
    { id: 1, slug: "bmw-m4-competition", marca: "BMW", modelo: "M4 Competition", anio: 2025, precio: 92000, hp: 510, vel: 290, cero: 3.5, tipo: "Deportivo", desc: "Coupé deportivo con motor biturbo de 6 cilindros, tracción total y un chasis afinado en Nürburgring." },
    { id: 2, slug: "ford-mustang-gt", marca: "Ford", modelo: "Mustang GT", anio: 2024, precio: 58000, hp: 486, vel: 250, cero: 4.2, tipo: "Deportivo", desc: "El muscle car americano por excelencia. V8 atmosférico, sonido inconfundible y presencia brutal." },
    { id: 3, slug: "tesla-model-3", marca: "Tesla", modelo: "Model 3 Performance", anio: 2025, precio: 54000, hp: 510, vel: 261, cero: 3.1, tipo: "Eléctrico", desc: "Sedán eléctrico con aceleración de superdeportivo, autonomía de 550 km y conducción autónoma mejorada." },
    { id: 4, slug: "porsche-911-carrera-s", marca: "Porsche", modelo: "911 Carrera S", anio: 2025, precio: 138000, hp: 480, vel: 308, cero: 3.4, tipo: "Deportivo", desc: "El deportivo de referencia. Motor bóxer 6 cilindros, equilibrio perfecto y ADN de circuito." },
    { id: 5, slug: "toyota-rav4-hybrid", marca: "Toyota", modelo: "RAV4 Hybrid", anio: 2024, precio: 36000, hp: 219, vel: 180, cero: 7.8, tipo: "SUV", desc: "SUV híbrido fiable y eficiente. Consumo de 5,2 l/100 km y espacio para toda la familia." },
    { id: 6, slug: "audi-rs-e-tron-gt", marca: "Audi", modelo: "RS e-tron GT", anio: 2025, precio: 152000, hp: 646, vel: 250, cero: 3.3, tipo: "Eléctrico", desc: "Gran turismo eléctrico de 800 V. Carga ultrarrápida y lujo alemán en cada detalle." },
    { id: 7, slug: "mercedes-glc", marca: "Mercedes", modelo: "GLC 300", anio: 2024, precio: 52000, hp: 258, vel: 240, cero: 6.2, tipo: "SUV", desc: "SUV premium con interior de otro nivel, tecnología MBUX y confort de primera." },
    { id: 8, slug: "chevrolet-corvette-c8", marca: "Chevrolet", modelo: "Corvette C8", anio: 2025, precio: 88000, hp: 495, vel: 312, cero: 2.9, tipo: "Deportivo", desc: "Motor central V8, 0-100 en menos de 3 segundos. El superdeportivo con mejor relación precio-prestaciones." },
    { id: 9, slug: "honda-civic-type-r", marca: "Honda", modelo: "Civic Type R", anio: 2024, precio: 46000, hp: 329, vel: 275, cero: 5.4, tipo: "Deportivo", desc: "Hot hatch de tracción delantera con el mejor chasis de su clase. Puro y divertido." },
    { id: 10, slug: "volvo-xc90", marca: "Volvo", modelo: "XC90 Recharge", anio: 2025, precio: 74000, hp: 455, vel: 180, cero: 5.4, tipo: "SUV", desc: "SUV híbrido enchufable de 7 plazas con seguridad líder mundial y diseño escandinavo." },
    { id: 11, slug: "nissan-gt-r-nismo", marca: "Nissan", modelo: "GT-R Nismo", anio: 2024, precio: 220000, hp: 600, vel: 315, cero: 2.8, tipo: "Deportivo", desc: "Godzilla. Tracción total inteligente, V6 biturbo y una leyenda viva del automovilismo." },
    { id: 12, slug: "hyundai-ioniq-5-n", marca: "Hyundai", modelo: "Ioniq 5 N", anio: 2025, precio: 67000, hp: 650, vel: 260, cero: 3.4, tipo: "Eléctrico", desc: "El primer eléctrico con alma de hot hatch: modo N, sonido sintetizado y diversión garantizada." },
    { id: 13, slug: "lamborghini-huracan-evo", marca: "Lamborghini", modelo: "Huracán EVO", anio: 2025, precio: 320000, hp: 640, vel: 325, cero: 2.9, tipo: "Deportivo", desc: "V10 atmosférico de 640 CV. Un toro italiano que ruge y acelera como ningún otro." },
    { id: 14, slug: "jeep-wrangler-rubicon", marca: "Jeep", modelo: "Wrangler Rubicon", anio: 2024, precio: 48000, hp: 272, vel: 160, cero: 7.5, tipo: "SUV", desc: "El todoterreno definitivo. Ejes rígidos, bloqueos de diferencial y capacidad off-road sin límites." },
    { id: 15, slug: "ford-f-150-raptor", marca: "Ford", modelo: "F-150 Raptor", anio: 2025, precio: 78000, hp: 450, vel: 180, cero: 5.2, tipo: "Pickup", desc: "Pickup de alto rendimiento con suspensión de largo recorrido, lista para el desierto." },
    { id: 16, slug: "bmw-ix", marca: "BMW", modelo: "iX xDrive50", anio: 2025, precio: 98000, hp: 523, vel: 200, cero: 4.6, tipo: "Eléctrico", desc: "SUV eléctrico de lujo con 630 km de autonomía y un interior futurista y espacioso." },
  ];
  const byId = (id) => VEHICLES.find((v) => v.id === id);
  const DESTACADOS = [8, 13, 4, 3];

  const VIEWS = ["inicio", "catalogo", "comparativa", "favoritos", "contacto", "detalle"];
  const META = {
    inicio: {
      title: "AutoPrime | Showroom de autos premium en Santo Domingo",
      desc: "Showroom automotriz en Santo Domingo: 16 vehículos reales entre deportivos, SUV, eléctricos y pickups. Ficha técnica, comparador, favoritos y cotización directa.",
    },
    catalogo: {
      title: "Catálogo de vehículos | AutoPrime",
      desc: "Explora los 16 vehículos de AutoPrime: filtra por tipo y presupuesto, revisa la ficha técnica y guarda tus favoritos.",
    },
    comparativa: {
      title: "Comparativa técnica de vehículos | AutoPrime",
      desc: "Compara potencia, aceleración 0–100 km/h, velocidad máxima y precio de todos los modelos de AutoPrime.",
    },
    favoritos: {
      title: "Tus favoritos | AutoPrime",
      desc: "Consulta los vehículos que has guardado en tu garaje de AutoPrime.",
    },
    contacto: {
      title: "Contacto y cotización | AutoPrime",
      desc: "Solicita una cotización o agenda una prueba de manejo en AutoPrime, Santo Domingo.",
    },
    detalle: {
      title: "Ficha del vehículo | AutoPrime",
      desc: "Ficha técnica, precio y vídeo del vehículo en AutoPrime.",
    },
  };

  const temaGuardado = localStorage.getItem("autoprime-tema");
  const temaInicial =
    temaGuardado === "light" || temaGuardado === "dark"
      ? temaGuardado
      : window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
  const state = {
    vista: "inicio",
    tema: temaInicial,
    favs: loadFavs(),
    filtros: { q: "", tipo: "", anio: "", precio: "", orden: "relevancia" },
    pagina: 1,
    porPagina: 12,
    videosHover: false,
    comparativaSort: { key: "hp", dir: "desc" },
    catalogoListo: false,
    contadoresHechos: false,
    primeraRuta: true,
  };

  function loadFavs() {
    try {
      const raw = JSON.parse(localStorage.getItem("autoprime-fav") || "[]");
      if (!Array.isArray(raw)) return new Set();
      return new Set(raw.map(Number).filter((id) => byId(id)));
    } catch (e) {
      return new Set();
    }
  }

  /* ---------- Metadatos y navegación ---------- */
  function setMeta(view) {
    const meta = META[view] || META.inicio;
    document.title = meta.title;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.desc);
  }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [viewRaw, idRaw] = raw.split("/");
    return {
      view: VIEWS.includes(viewRaw) ? viewRaw : "inicio",
      id: idRaw ? Number(idRaw) : null,
    };
  }

  function closeMenu() {
    const nav = $("#nav");
    const btn = $("#nav-toggle");
    if (!nav || !btn) return;
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Abrir menú de navegación");
  }

  function showView(name) {
    state.vista = name;
    $$(".view").forEach((v) => v.classList.toggle("active", v.dataset.view === name));
    const navName = name === "detalle" ? "catalogo" : name;
    $$(".nav__link").forEach((a) => {
      const active = a.dataset.view === navName;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (name !== "detalle") setMeta(name);
    window.scrollTo(0, 0);
    closeMenu();
    if (name === "inicio" && !state.contadoresHechos) animateCounters();
    observeReveals();
  }

  function router() {
    const { view, id } = parseHash();
    if (view === "detalle") {
      const v = byId(id);
      if (!v) {
        location.hash = "#catalogo";
        return;
      }
      renderDetalle(v);
      showView("detalle");
      setMetaDetalle(v);
    } else {
      if (view === "catalogo" && !state.catalogoListo) {
        state.catalogoListo = true;
        renderCatalogo();
      }
      if (view === "comparativa") renderComparativa();
      if (view === "favoritos") renderFavoritos();
      showView(view);
    }
    if (state.primeraRuta) {
      state.primeraRuta = false;
    } else {
      const main = $("#main");
      if (main) main.focus({ preventScroll: true });
    }
  }

  /* ---------- Tarjetas ---------- */
  function favAria(v, fav) {
    return `${fav ? "Quitar" : "Añadir"} ${v.marca} ${v.modelo} ${fav ? "de favoritos" : "a favoritos"}`;
  }

  function cardHTML(v, opts = {}) {
    const fav = state.favs.has(v.id);
    const base = imgBase(v);
    const sizes = opts.sizes || "(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 290px";
    const loading = opts.loading || "lazy";
    const video = opts.video
      ? `<video class="card__video" muted loop playsinline preload="none" poster="${base}-960.webp" data-src="${videoSrc(v)}" aria-hidden="true" tabindex="-1"></video>`
      : "";
    return `
      <article class="card" data-id="${v.id}">
        <div class="card__media">
          <span class="badge">${esc(v.tipo)}</span>
          <button class="fav-btn card__fav${fav ? " is-active" : ""}" type="button" data-fav="${v.id}" aria-pressed="${fav}" aria-label="${esc(favAria(v, fav))}" title="Guardar en favoritos">
            ${HEART_SVG}
          </button>
          <picture>
            <source type="image/webp" srcset="${base}-480.webp 480w, ${base}-960.webp 960w, ${base}-1280.webp 1280w" sizes="${sizes}" />
            <img src="${base}-960.webp" alt="${esc(v.marca)} ${esc(v.modelo)} ${v.anio}" width="1280" height="720" loading="${loading}" decoding="async" />
          </picture>
          ${video}
        </div>
        <div class="card__body">
          <p class="card__brand">${esc(v.marca)} <span>· ${v.anio}</span></p>
          <h3 class="card__title"><a href="#detalle/${v.id}">${esc(v.modelo)}</a></h3>
          <dl class="card__specs">
            <div><dt>Potencia</dt><dd>${v.hp} <small>CV</small></dd></div>
            <div><dt>0–100</dt><dd>${fmtCero(v.cero)} <small>s</small></dd></div>
            <div><dt>Vel. máx.</dt><dd>${v.vel} <small>km/h</small></dd></div>
          </dl>
          <div class="card__foot">
            <div class="price">
              <span class="price__label">Precio</span>
              <strong>${fmtPrice(v.precio)}</strong>
              <span class="price__cuota">Cuota est. ${fmtPrice(cuotaMensual(v.precio))}/mes</span>
            </div>
            <a class="card__cta" href="#detalle/${v.id}" aria-label="Ver ficha de ${esc(v.marca)} ${esc(v.modelo)}">Ver ficha ${ARROW_SVG}</a>
          </div>
        </div>
      </article>`;
  }

  /* ---------- Inicio ---------- */
  function renderDestacados() {
    const grid = $("#grid-destacados");
    if (!grid) return;
    grid.innerHTML = DESTACADOS.map((id) => byId(id)).filter(Boolean).map((v) => cardHTML(v)).join("");
  }

  function renderComparativaRapida() {
    const tbody = $("#tabla-mini-body");
    if (!tbody) return;
    const top = [...VEHICLES].sort((a, b) => b.hp - a.hp).slice(0, 4);
    tbody.innerHTML = top
      .map((v) => {
        const base = imgBase(v);
        return `
          <tr>
            <td>
              <div class="table-car">
                <img src="${base}-thumb.webp" alt="" width="64" height="40" loading="lazy" decoding="async" />
                <a href="#detalle/${v.id}">${esc(v.marca)} ${esc(v.modelo)}</a>
              </div>
            </td>
            <td class="num">${v.hp} CV</td>
            <td class="num">${fmtCero(v.cero)} s</td>
            <td class="num">${v.vel} km/h</td>
            <td class="num">${fmtPrice(v.precio)}</td>
          </tr>`;
      })
      .join("");
  }

  function renderFavTeaser() {
    const box = $("#fav-teaser");
    if (!box) return;
    const list = VEHICLES.filter((v) => state.favs.has(v.id)).slice(0, 3);
    if (!list.length) {
      box.innerHTML = `
        <div class="empty-state">
          <strong>Tu garaje está vacío</strong>
          <p>Pulsa el corazón en cualquier vehículo para guardarlo aquí y compararlo más tarde.</p>
          <a class="btn btn--primary" href="#catalogo">Explorar catálogo</a>
        </div>`;
    } else {
      box.innerHTML = `<div class="grid grid--3">${list.map((v) => cardHTML(v)).join("")}</div>`;
    }
  }

  function animateCounters() {
    state.contadoresHechos = true;
    const nums = $$(".stat dd[data-count]");
    const targets = nums.map((el) => Number(el.dataset.count) || 0);
    if (reducedMotion() || !("requestAnimationFrame" in window)) {
      nums.forEach((el, i) => (el.textContent = String(targets[i])));
      return;
    }
    const inicio = performance.now();
    const dur = 900;
    function paso(ahora) {
      const t = Math.min(1, (ahora - inicio) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      nums.forEach((el, i) => (el.textContent = String(Math.round(targets[i] * eased))));
      if (t < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  /* ---------- Catálogo ---------- */
  function getFiltrados() {
    const { q, tipo, anio, precio, orden } = state.filtros;
    let list = VEHICLES.slice();
    const term = q.trim().toLowerCase();
    if (term) {
      list = list.filter((v) =>
        `${v.marca} ${v.modelo} ${v.tipo} ${v.anio} ${v.desc}`.toLowerCase().includes(term)
      );
    }
    if (tipo) list = list.filter((v) => v.tipo === tipo);
    if (anio) list = list.filter((v) => String(v.anio) === anio);
    if (precio) {
      const max = Number(precio);
      list = max === 200001 ? list.filter((v) => v.precio > 200000) : list.filter((v) => v.precio <= max);
    }
    const sorters = {
      "precio-asc": (a, b) => a.precio - b.precio,
      "precio-desc": (a, b) => b.precio - a.precio,
      "hp-desc": (a, b) => b.hp - a.hp,
      "cero-asc": (a, b) => a.cero - b.cero,
    };
    if (sorters[orden]) list.sort(sorters[orden]);
    return list;
  }

  function renderCatalogo() {
    const grid = $("#catalogo-grid");
    const empty = $("#catalogo-empty");
    const pager = $("#paginacion");
    const count = $("#results-count");
    if (!grid) return;
    const list = getFiltrados();
    const totalPages = Math.max(1, Math.ceil(list.length / state.porPagina));
    if (state.pagina > totalPages) state.pagina = 1;
    if (state.pagina < 1) state.pagina = 1;
    const inicio = (state.pagina - 1) * state.porPagina;
    const page = list.slice(inicio, inicio + state.porPagina);

    grid.innerHTML = page.map((v) => cardHTML(v, { video: true })).join("");
    grid.hidden = list.length === 0;
    if (empty) empty.hidden = list.length !== 0;
    if (count) {
      if (!list.length) count.innerHTML = "Sin resultados";
      else if (list.length <= state.porPagina) count.innerHTML = `<strong>${list.length}</strong> ${list.length === 1 ? "vehículo" : "vehículos"} encontrados`;
      else count.innerHTML = `Mostrando <strong>${inicio + 1}–${inicio + page.length}</strong> de <strong>${list.length}</strong> vehículos`;
    }
    if (pager) {
      if (totalPages <= 1) {
        pager.innerHTML = "";
        pager.hidden = true;
      } else {
        pager.hidden = false;
        let html = `<button class="page-btn" type="button" data-page="${state.pagina - 1}" ${state.pagina === 1 ? "disabled" : ""} aria-label="Página anterior">←</button>`;
        for (let i = 1; i <= totalPages; i++) {
          html += `<button class="page-btn${i === state.pagina ? " is-active" : ""}" type="button" data-page="${i}" ${i === state.pagina ? 'aria-current="page"' : ""} aria-label="Página ${i}">${i}</button>`;
        }
        html += `<button class="page-btn" type="button" data-page="${state.pagina + 1}" ${state.pagina === totalPages ? "disabled" : ""} aria-label="Página siguiente">→</button>`;
        pager.innerHTML = html;
      }
    }
  }

  function limpiarFiltros() {
    state.filtros = { q: "", tipo: "", anio: "", precio: "", orden: "relevancia" };
    state.pagina = 1;
    const form = $("#filtros");
    if (form) form.reset();
    renderCatalogo();
  }

  /* ---------- Comparativa ---------- */
  const SORT_LABELS = {
    modelo: "modelo",
    hp: "potencia",
    cero: "aceleración 0–100",
    vel: "velocidad máxima",
    precio: "precio",
  };

  function renderComparativa() {
    const tbody = $("#tabla-body");
    if (!tbody) return;
    const { key, dir } = state.comparativaSort;
    const mult = dir === "asc" ? 1 : -1;
    const list = VEHICLES.slice().sort((a, b) => {
      if (key === "modelo") return `${a.marca} ${a.modelo}`.localeCompare(`${b.marca} ${b.modelo}`, "es") * mult;
      return (a[key] - b[key]) * mult;
    });
    tbody.innerHTML = list
      .map((v) => {
        const fav = state.favs.has(v.id);
        const base = imgBase(v);
        return `
          <tr>
            <td>
              <div class="table-car">
                <img src="${base}-thumb.webp" alt="" width="64" height="40" loading="lazy" decoding="async" />
                <a href="#detalle/${v.id}">${esc(v.marca)} ${esc(v.modelo)}</a>
              </div>
            </td>
            <td>${esc(v.tipo)}</td>
            <td class="num">${v.hp} CV</td>
            <td class="num">${fmtCero(v.cero)} s</td>
            <td class="num">${v.vel} km/h</td>
            <td class="num">${fmtPrice(v.precio)}</td>
            <td>
              <button class="fav-btn fav-btn--table${fav ? " is-active" : ""}" type="button" data-fav="${v.id}" aria-pressed="${fav}" aria-label="${esc(favAria(v, fav))}">
                ${HEART_SVG}
              </button>
            </td>
          </tr>`;
      })
      .join("");
    $$("#tabla-catalogo thead th[aria-sort]").forEach((th) => {
      const btn = th.querySelector("[data-sort]");
      const active = btn && btn.dataset.sort === key;
      th.setAttribute("aria-sort", active ? (dir === "asc" ? "ascending" : "descending") : "none");
    });
    const count = $("#comparativa-count");
    if (count) count.innerHTML = `<strong>${list.length}</strong> vehículos · ordenados por ${esc(SORT_LABELS[key] || key)} (${dir === "asc" ? "ascendente" : "descendente"})`;
  }

  /* ---------- Favoritos ---------- */
  function actualizarContadorFav() {
    const badge = $("#fav-count");
    if (!badge) return;
    badge.textContent = String(state.favs.size);
    badge.hidden = state.favs.size === 0;
  }

  function syncFavButtons(id) {
    const v = byId(id);
    if (!v) return;
    const fav = state.favs.has(id);
    $$(`[data-fav="${id}"]`).forEach((btn) => {
      btn.classList.toggle("is-active", fav);
      btn.setAttribute("aria-pressed", String(fav));
      const label = btn.querySelector("[data-fav-label]");
      if (label) {
        label.textContent = fav ? "Guardado en favoritos" : "Guardar en favoritos";
      } else {
        btn.setAttribute("aria-label", favAria(v, fav));
      }
    });
  }

  function toggleFav(id) {
    const v = byId(id);
    if (!v) return;
    if (state.favs.has(id)) {
      state.favs.delete(id);
      toast(`${v.marca} ${v.modelo} quitado de favoritos`);
    } else {
      state.favs.add(id);
      toast(`${v.marca} ${v.modelo} añadido a favoritos`);
    }
    localStorage.setItem("autoprime-fav", JSON.stringify([...state.favs]));
    syncFavButtons(id);
    actualizarContadorFav();
    renderFavTeaser();
    if (state.vista === "favoritos") renderFavoritos();
  }

  function renderFavoritos() {
    const grid = $("#favoritos-grid");
    const empty = $("#favoritos-empty");
    if (!grid) return;
    const list = VEHICLES.filter((v) => state.favs.has(v.id));
    grid.innerHTML = list.map((v) => cardHTML(v)).join("");
    grid.hidden = list.length === 0;
    if (empty) empty.hidden = list.length !== 0;
  }

  /* ---------- Detalle ---------- */
  function setMetaDetalle(v) {
    const title = `${v.marca} ${v.modelo} ${v.anio} | AutoPrime`;
    document.title = title;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", `${v.desc} Precio: ${fmtPrice(v.precio)}.`);

    const old = $("#jsonld-vehiculo");
    if (old) old.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "jsonld-vehiculo";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Car",
      name: `${v.marca} ${v.modelo}`,
      brand: { "@type": "Brand", name: v.marca },
      model: v.modelo,
      vehicleModelDate: String(v.anio),
      bodyType: v.tipo,
      description: v.desc,
      url: `https://joseantonio6.github.io/wep-autos/#detalle/${v.id}`,
      image: `https://joseantonio6.github.io/wep-autos/${imgBase(v)}-1280.webp`,
      offers: {
        "@type": "Offer",
        price: v.precio,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        seller: { "@type": "AutoDealer", name: "AutoPrime" },
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Potencia", value: `${v.hp} CV` },
        { "@type": "PropertyValue", name: "Aceleración 0-100 km/h", value: `${fmtCero(v.cero)} s` },
        { "@type": "PropertyValue", name: "Velocidad máxima", value: `${v.vel} km/h` },
      ],
    });
    document.body.appendChild(script);
  }

  function renderDetalle(v) {
    const root = $("#detalle-root");
    if (!root) return;
    const base = imgBase(v);
    const fav = state.favs.has(v.id);
    const features = ["Garantía 3 años", "Financiación disponible", "Entrega a domicilio", "Documentos al día"];
  // La cuota mostrada en la ficha usa los mismos valores por defecto que la calculadora.

    let rel = VEHICLES.filter((x) => x.id !== v.id && x.tipo === v.tipo);
    if (rel.length < 3) {
      const extra = VEHICLES.filter((x) => x.id !== v.id && !rel.includes(x)).sort(
        (a, b) => Math.abs(a.precio - v.precio) - Math.abs(b.precio - v.precio)
      );
      rel = rel.concat(extra).slice(0, 3);
    } else {
      rel = rel.slice(0, 3);
    }
    const waTexto = `Hola AutoPrime, me interesa el ${v.marca} ${v.modelo} ${v.anio} (${fmtPrice(v.precio)}). ¿Podrían darme más información?`;

    root.innerHTML = `
      <nav class="ruta" aria-label="Ruta de navegación">
        <a href="#inicio">Inicio</a><span aria-hidden="true">/</span>
        <a href="#catalogo">Catálogo</a><span aria-hidden="true">/</span>
        <span aria-current="page">${esc(v.marca)} ${esc(v.modelo)}</span>
      </nav>
      <div class="detail__grid">
        <div class="detail__media">
          <span class="badge">${esc(v.tipo)}</span>
          <video controls muted loop playsinline preload="metadata" poster="${base}-1280.webp" width="1280" height="720" aria-label="Vídeo del ${esc(v.marca)} ${esc(v.modelo)}">
            <source src="${videoSrc(v)}" type="video/mp4" />
          </video>
        </div>
        <div>
          <p class="detail__brand">${esc(v.marca)} · ${v.anio}</p>
          <h1 class="detail__title" id="titulo-detalle">${esc(v.modelo)}</h1>
          <div class="detail__pricebox">
            <div class="price">
              <span class="price__label">Precio de lista</span>
              <strong>${fmtPrice(v.precio)}</strong>
            </div>
            <div class="price">
              <span class="price__label">Cuota estimada</span>
              <strong><span id="cuota-valor">${fmtPrice(cuotaMensual(v.precio))}</span><small>/mes</small></strong>
              <span class="price__cuota" id="cuota-detalle">20 % inicial · 60 meses · 8 % anual</span>
            </div>
          </div>
          <div class="detail__actions">
            <a class="btn btn--primary" href="#contacto" data-cotizar="${v.id}">Solicitar cotización</a>
            <a class="btn btn--ghost" href="https://wa.me/18095550123?text=${encodeURIComponent(waTexto)}" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>
            <button class="btn btn--ghost fav-btn${fav ? " is-active" : ""}" type="button" data-fav="${v.id}" aria-pressed="${fav}">
              ${HEART_SVG}<span data-fav-label>${fav ? "Guardado en favoritos" : "Guardar en favoritos"}</span>
            </button>
          </div>
          <details class="calc" id="calc-financiacion" open>
            <summary>Calculadora de financiación</summary>
            <div class="calc__grid">
              <div class="field">
                <label for="calc-enganche">Enganche: <output id="calc-enganche-out" for="calc-enganche">20 %</output></label>
                <input class="input calc__range" id="calc-enganche" type="range" min="10" max="50" step="5" value="20" />
              </div>
              <div class="field">
                <label for="calc-plazo">Plazo</label>
                <select class="select" id="calc-plazo">
                  <option value="12">12 meses</option>
                  <option value="24">24 meses</option>
                  <option value="36">36 meses</option>
                  <option value="48">48 meses</option>
                  <option value="60" selected>60 meses</option>
                  <option value="72">72 meses</option>
                </select>
              </div>
              <div class="field">
                <label for="calc-tasa">Tasa anual (%)</label>
                <input class="input" id="calc-tasa" type="number" min="0" max="25" step="0.5" value="8" inputmode="decimal" />
              </div>
            </div>
            <p class="calc__result">Cuota mensual: <strong id="calc-cuota">${fmtPrice(cuotaMensual(v.precio))}</strong> · Monto financiado: <span id="calc-monto">${fmtPrice(v.precio * 0.8)}</span></p>
            <p class="calc__note">Cálculo orientativo (sistema francés). La oferta final puede variar según la entidad financiera.</p>
          </details>
          <dl class="specs-grid">
            <div class="spec"><dt>Potencia</dt><dd>${v.hp}<small>CV</small></dd></div>
            <div class="spec"><dt>Aceleración 0–100 km/h</dt><dd>${fmtCero(v.cero)}<small>s</small></dd></div>
            <div class="spec"><dt>Velocidad máxima</dt><dd>${v.vel}<small>km/h</small></dd></div>
            <div class="spec"><dt>Año</dt><dd>${v.anio}</dd></div>
            <div class="spec"><dt>Categoría</dt><dd>${esc(v.tipo)}</dd></div>
            <div class="spec"><dt>Garantía</dt><dd>3<small>años</small></dd></div>
          </dl>
          <p class="detail__desc">${esc(v.desc)}</p>
          <ul class="chips">
            ${features.map((f) => `<li class="chip">${CHECK_SVG}${esc(f)}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="relacionados">
        <div class="sec-head">
          <div>
            <p class="eyebrow">Sigue explorando</p>
            <h2 class="sec-title">También te puede interesar</h2>
          </div>
        </div>
        <div class="grid grid--3">${rel.map((x) => cardHTML(x)).join("")}</div>
      </div>`;

    const calc = $("#calc-financiacion");
    if (calc) {
      const enganche = $("#calc-enganche");
      const engancheOut = $("#calc-enganche-out");
      const plazo = $("#calc-plazo");
      const tasa = $("#calc-tasa");
      const actualizarCalc = () => {
        const pct = Math.min(50, Math.max(10, Number(enganche.value) || 20));
        const meses = Number(plazo.value) || 60;
        const tasaAnual = Math.min(25, Math.max(0, Number(tasa.value) || 0));
        const cuota = cuotaMensual(v.precio, pct, meses, tasaAnual);
        const monto = Math.round(v.precio * (1 - pct / 100));
        engancheOut.textContent = `${pct} %`;
        $("#calc-cuota").textContent = fmtPrice(cuota);
        $("#calc-monto").textContent = fmtPrice(monto);
        $("#cuota-valor").textContent = fmtPrice(cuota);
        $("#cuota-detalle").textContent = `${pct} % inicial · ${meses} meses · ${String(tasaAnual).replace(".", ",")} % anual`;
      };
      calc.addEventListener("input", actualizarCalc);
      calc.addEventListener("change", actualizarCalc);
      actualizarCalc();
    }
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2600);
  }

  /* ---------- Revelado al hacer scroll ---------- */
  let revealObserver = null;
  function observeReveals() {
    const items = $$(".reveal:not(.is-visible)");
    if (!items.length) return;
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Tema con onda ---------- */
  function applyTema() {
    document.documentElement.dataset.theme = state.tema;
    const btn = $("#theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", state.tema === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", state.tema === "dark" ? "#0b0c0e" : "#f4f5f7");
    }
  }

  function toggleTema() {
    const nuevo = state.tema === "dark" ? "light" : "dark";
    const btn = $("#theme-toggle");
    const ripple = $("#theme-ripple");
    if (ripple && btn && !reducedMotion()) {
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const rr = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) * 1.05;
      ripple.style.setProperty("--rx", `${cx}px`);
      ripple.style.setProperty("--ry", `${cy}px`);
      ripple.style.setProperty("--rr", `${rr}px`);
      ripple.style.background = nuevo === "light" ? "#f4f5f7" : "#0b0c0e";
      ripple.classList.remove("is-active");
      void ripple.offsetWidth;
      ripple.classList.add("is-active");
    }
    state.tema = nuevo;
    localStorage.setItem("autoprime-tema", nuevo);
    applyTema();
  }

  /* ---------- Google Sign-In (opcional y seguro) ---------- */
  // Para activarlo: sustituye el Client ID por uno real de Google Cloud Console
  // (orígenes autorizados: http://localhost, https://joseantonio6.github.io).
  // NOTA: la validación del token en cliente es solo informativa; en producción
  // la verificación real debe hacerse en un backend.
  const GOOGLE_CLIENT_ID = "TU_CLIENT_ID.apps.googleusercontent.com";
  const GOOGLE_AUTH_KEY = "ap_google_user";
  const googleConfigurado =
    !GOOGLE_CLIENT_ID.startsWith("TU_") &&
    /^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/i.test(GOOGLE_CLIENT_ID);

  function decodeJwtPayload(token) {
    try {
      const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      const bin = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  function getGoogleUser() {
    try {
      const u = JSON.parse(localStorage.getItem(GOOGLE_AUTH_KEY) || "null");
      return u && typeof u === "object" ? u : null;
    } catch (e) {
      return null;
    }
  }

  function setGoogleUser(u) {
    if (u) localStorage.setItem(GOOGLE_AUTH_KEY, JSON.stringify(u));
    else localStorage.removeItem(GOOGLE_AUTH_KEY);
  }

  function sanitizeAvatar(url) {
    try {
      const parsed = new URL(String(url || ""), location.href);
      const host = parsed.hostname.toLowerCase();
      const permitido =
        parsed.protocol === "https:" &&
        (host === "googleusercontent.com" || host.endsWith(".googleusercontent.com") || host.endsWith(".google.com"));
      return permitido ? parsed.href : "assets/img/logo.svg";
    } catch (e) {
      return "assets/img/logo.svg";
    }
  }

  function googleSignOut() {
    setGoogleUser(null);
    if (window.google && google.accounts && google.accounts.id) {
      try {
        google.accounts.id.disableAutoSelect();
      } catch (e) {
        /* ignorar */
      }
    }
    renderGoogleUser();
    toast("Sesión cerrada");
  }

  function handleCredentialResponse(response) {
    const payload = decodeJwtPayload(response && response.credential ? response.credential : "");
    if (!payload) {
      toast("No se pudo leer la credencial de Google");
      return;
    }
    const emisorOk = payload.iss === "https://accounts.google.com" || payload.iss === "accounts.google.com";
    const audOk = payload.aud === GOOGLE_CLIENT_ID;
    const vigente = typeof payload.exp === "number" && payload.exp * 1000 > Date.now();
    if (!emisorOk || !audOk || !vigente) {
      toast("La credencial de Google no es válida");
      return;
    }
    const user = {
      sub: String(payload.sub || ""),
      name: String(payload.name || ""),
      email: String(payload.email || ""),
      picture: String(payload.picture || ""),
      given_name: String(payload.given_name || ""),
    };
    setGoogleUser(user);
    renderGoogleUser();
    toast(`¡Bienvenido, ${user.given_name || user.name || "usuario"}!`);
  }

  function intentarRenderBotonGoogle(intento) {
    if (!googleConfigurado || getGoogleUser()) return;
    if (window.google && google.accounts && google.accounts.id) {
      try {
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleCredentialResponse,
          auto_select: false,
        });
        const target = $("#g_id_signin");
        if (target) {
          google.accounts.id.renderButton(target, {
            theme: document.documentElement.dataset.theme === "light" ? "outline" : "filled_black",
            size: "medium",
            text: "signin",
            shape: "rectangular",
          });
        }
      } catch (e) {
        console.warn("Google Sign-In no disponible:", e);
      }
      return;
    }
    if (intento < 20) setTimeout(() => intentarRenderBotonGoogle(intento + 1), 250);
  }

  function renderGoogleUser() {
    const box = $("#google-auth");
    if (!box) return;
    const u = getGoogleUser();
    if (!u && !googleConfigurado) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    box.hidden = false;
    if (u) {
      box.innerHTML = `
        <div class="google-user">
          <img class="google-avatar" src="${esc(sanitizeAvatar(u.picture))}" alt="" width="30" height="30" referrerpolicy="no-referrer" />
          <span class="google-name">${esc(u.name || u.email || "Usuario")}</span>
          <button class="google-logout" id="google-logout" type="button">Salir</button>
        </div>`;
      const btn = $("#google-logout");
      if (btn) btn.addEventListener("click", googleSignOut);
      return;
    }
    box.innerHTML = '<div id="g_id_signin"></div>';
    intentarRenderBotonGoogle(0);
  }

  function initGoogleAuth() {
    if (!googleConfigurado) {
      renderGoogleUser();
      return;
    }
    renderGoogleUser();
    if (document.querySelector("script[data-google-gsi]")) return;
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.dataset.googleGsi = "1";
    script.onload = () => intentarRenderBotonGoogle(0);
    script.onerror = () => console.warn("No se pudo cargar Google Identity Services");
    document.head.appendChild(script);
  }

  /* ---------- Contacto / cotización ---------- */
  function populateVehiculoSelect() {
    const sel = $("#vehiculo-interes");
    if (!sel || sel.options.length > 1) return;
    sel.insertAdjacentHTML(
      "beforeend",
      VEHICLES.map((v) => `<option value="${v.id}">${esc(v.marca)} ${esc(v.modelo)} (${v.anio})</option>`).join("")
    );
  }

  function datosFormulario() {
    const sel = $("#vehiculo-interes");
    return {
      nombre: $("#nombre").value.trim(),
      email: $("#email").value.trim(),
      telefono: $("#telefono").value.trim(),
      vehiculoId: sel ? sel.value : "",
      mensaje: $("#mensaje").value.trim(),
    };
  }

  function validarFormulario() {
    const form = $("#form-contacto");
    if (!form) return null;
    const status = $("#form-status");
    const campos = [$("#nombre"), $("#email"), $("#mensaje"), $("#privacidad")].filter(Boolean);
    campos.forEach((c) => c.setAttribute("aria-invalid", String(!c.checkValidity())));
    if (status) status.classList.remove("is-ok");
    if (!form.checkValidity()) {
      if (status) status.textContent = "Revisa los campos obligatorios: nombre, correo válido, mensaje y aceptación del aviso de privacidad.";
      form.reportValidity();
      const primero = campos.find((c) => !c.checkValidity());
      if (primero) primero.focus();
      return null;
    }
    return datosFormulario();
  }

  function construirTexto(d) {
    const v = d.vehiculoId ? byId(Number(d.vehiculoId)) : null;
    const lineas = [`Hola AutoPrime, soy ${d.nombre}.`, ""];
    if (v) lineas.push(`Vehículo de interés: ${v.marca} ${v.modelo} ${v.anio} (${fmtPrice(v.precio)}).`);
    else lineas.push("Vehículo de interés: asesoría general.");
    lineas.push(`Correo: ${d.email}`);
    if (d.telefono) lineas.push(`Teléfono: ${d.telefono}`);
    lineas.push("", d.mensaje);
    return lineas.join("\n");
  }

  function enviarWhatsApp(e) {
    e.preventDefault();
    const d = validarFormulario();
    if (!d) return;
    const url = `https://wa.me/18095550123?text=${encodeURIComponent(construirTexto(d))}`;
    window.open(url, "_blank", "noopener");
    const status = $("#form-status");
    if (status) {
      status.classList.add("is-ok");
      status.textContent = "Abriendo WhatsApp con tu mensaje listo para enviar…";
    }
    toast("WhatsApp abierto con tu solicitud");
  }

  function enviarCorreo() {
    const d = validarFormulario();
    if (!d) return;
    const v = d.vehiculoId ? byId(Number(d.vehiculoId)) : null;
    const subject = `Solicitud de cotización${v ? ` · ${v.marca} ${v.modelo}` : ""}`;
    const href = `mailto:ventas@autoprime.do?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(construirTexto(d))}`;
    window.location.href = href;
    const status = $("#form-status");
    if (status) {
      status.classList.add("is-ok");
      status.textContent = "Abriendo tu aplicación de correo con el mensaje listo para enviar…";
    }
  }

  /* ---------- Créditos de fotografías ---------- */
  function initCreditos() {
    const lista = $("#creditos-lista");
    if (!lista) return;
    fetch("assets/img/cars/creditos.json")
      .then((r) => {
        if (!r.ok) throw new Error("No se pudieron cargar los créditos");
        return r.json();
      })
      .then((data) => {
        const html = Object.keys(data)
          .sort((a, b) => Number(a) - Number(b))
          .map((k) => {
            const c = data[k] || {};
            const autor = esc(c.author || "Wikimedia Commons");
            const lic = esc(c.license || "");
            const titulo = c.title ? esc(String(c.title).replace(/^File:/, "")) : "";
            const page = typeof c.page === "string" && c.page.startsWith("https://commons.wikimedia.org/") ? c.page : "";
            const enlace = page
              ? `<a href="${esc(page)}" target="_blank" rel="noopener noreferrer">${titulo || autor}</a>`
              : titulo || autor;
            return `<li>${enlace} — ${autor} (${lic})</li>`;
          })
          .join("");
        lista.innerHTML = html;
      })
      .catch(() => {
        /* los créditos son opcionales si falla la carga */
      });
  }

  /* ---------- Vídeos al pasar ---------- */
  function setVideosHover(activo) {
    state.videosHover = activo;
    const btn = $("#btn-videos");
    if (btn) {
      btn.setAttribute("aria-pressed", String(activo));
      btn.classList.toggle("is-active", activo);
    }
    if (!activo) {
      $$(".card__media.is-playing").forEach((media) => {
        const vid = media.querySelector(".card__video");
        if (vid) vid.pause();
        media.classList.remove("is-playing");
      });
    }
    toast(activo ? "Vídeos al pasar: activados" : "Vídeos al pasar: desactivados");
  }

  function activarVideo(e) {
    if (!state.videosHover || reducedMotion() || !e.target.closest) return;
    const card = e.target.closest(".card");
    if (!card) return;
    const media = card.querySelector(".card__media");
    const vid = media && media.querySelector(".card__video");
    if (!vid || media.classList.contains("is-playing")) return;
    if (!vid.src) {
      vid.src = vid.dataset.src;
      vid.load();
    }
    media.classList.add("is-playing");
    const p = vid.play();
    if (p && typeof p.catch === "function") p.catch(() => media.classList.remove("is-playing"));
  }

  function desactivarVideo(e) {
    if (!e.target.closest) return;
    const card = e.target.closest(".card");
    if (!card) return;
    if (e.relatedTarget && card.contains(e.relatedTarget)) return;
    const media = card.querySelector(".card__media");
    const vid = media && media.querySelector(".card__video");
    if (!vid) return;
    vid.pause();
    media.classList.remove("is-playing");
  }

  /* ---------- Eventos ---------- */
  function bindEvents() {
    window.addEventListener("hashchange", router);
    window.addEventListener(
      "scroll",
      () => {
        const header = $("#site-header");
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
      },
      { passive: true }
    );

    document.addEventListener("click", (e) => {
      if (!e.target.closest) return;

      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        toggleFav(Number(favBtn.dataset.fav));
        return;
      }

      const pageBtn = e.target.closest("[data-page]");
      if (pageBtn && !pageBtn.disabled) {
        const p = Number(pageBtn.dataset.page);
        if (p >= 1) {
          state.pagina = p;
          renderCatalogo();
          const toolbar = $("#filtros");
          if (toolbar) toolbar.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
        }
        return;
      }

      const limpiar = e.target.closest('[data-accion="limpiar"]');
      if (limpiar) {
        limpiarFiltros();
        return;
      }

      const cotizar = e.target.closest("[data-cotizar]");
      if (cotizar) {
        const sel = $("#vehiculo-interes");
        if (sel) {
          sel.value = cotizar.dataset.cotizar;
          const v = byId(Number(cotizar.dataset.cotizar));
          const msg = $("#mensaje");
          if (v && msg && !msg.value.trim()) {
            msg.placeholder = `Hola, me interesa el ${v.marca} ${v.modelo}. ¿Podrían darme una cotización?`;
          }
        }
      }

      const navLink = e.target.closest(".nav__link");
      if (navLink) closeMenu();

      const nav = $("#nav");
      const header = $("#site-header");
      if (nav && nav.classList.contains("is-open") && header && !header.contains(e.target)) closeMenu();
    });

    document.addEventListener("mouseover", activarVideo);
    document.addEventListener("mouseout", desactivarVideo);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    const formFiltros = $("#filtros");
    if (formFiltros) {
      formFiltros.addEventListener("submit", (e) => {
        e.preventDefault();
        state.pagina = 1;
        renderCatalogo();
      });
    }
    let debounceId = null;
    const buscar = $("#buscar");
    if (buscar) {
      buscar.addEventListener("input", () => {
        clearTimeout(debounceId);
        debounceId = setTimeout(() => {
          state.filtros.q = buscar.value;
          state.pagina = 1;
          renderCatalogo();
        }, 180);
      });
    }
    ["tipo", "anio", "precio", "orden"].forEach((id) => {
      const el = $("#" + id);
      if (el) {
        el.addEventListener("change", () => {
          state.filtros[id] = el.value;
          state.pagina = 1;
          renderCatalogo();
        });
      }
    });

    const btnVideos = $("#btn-videos");
    if (btnVideos) btnVideos.addEventListener("click", () => setVideosHover(!state.videosHover));

    const themeBtn = $("#theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTema);

    const navToggle = $("#nav-toggle");
    const nav = $("#nav");
    if (navToggle && nav) {
      navToggle.addEventListener("click", () => {
        const abierto = nav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(abierto));
        navToggle.setAttribute("aria-label", abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación");
      });
    }

    const formContacto = $("#form-contacto");
    if (formContacto) {
      formContacto.addEventListener("submit", enviarWhatsApp);
      formContacto.addEventListener("input", (e) => {
        if (e.target.matches && e.target.matches(".input, .textarea, .select")) {
          e.target.removeAttribute("aria-invalid");
        }
      });
      formContacto.addEventListener("change", (e) => {
        if (e.target.matches && e.target.matches("input[type=checkbox]")) {
          e.target.removeAttribute("aria-invalid");
        }
      });
    }
    const btnCorreo = $("#btn-correo");
    if (btnCorreo) btnCorreo.addEventListener("click", enviarCorreo);

    const tabla = $("#tabla-catalogo");
    if (tabla) {
      tabla.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-sort]");
        if (!btn) return;
        const key = btn.dataset.sort;
        if (state.comparativaSort.key === key) {
          state.comparativaSort.dir = state.comparativaSort.dir === "asc" ? "desc" : "asc";
        } else {
          const ascPorDefecto = key === "modelo" || key === "cero" || key === "precio";
          state.comparativaSort = { key, dir: ascPorDefecto ? "asc" : "desc" };
        }
        renderComparativa();
      });
    }
  }

  /* ---------- Arranque ---------- */
  function init() {
    applyTema();
    renderDestacados();
    renderComparativaRapida();
    renderFavTeaser();
    actualizarContadorFav();
    populateVehiculoSelect();
    initCreditos();
    initGoogleAuth();
    bindEvents();
    router();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // PWA: caché offline básica en producción (HTTPS/localhost)
  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
