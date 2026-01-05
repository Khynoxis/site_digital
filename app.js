// =======================
// CONFIG
// =======================
const BRAND_NAME = "Digital LevelUp Studio";
const WHATSAPP_NUMBER = "51902584104"; // <-- CAMBIA por tu número (con código país, sin +)

// =======================
// DATA
// =======================
const CATEGORIES = [
  { id: "web", name: "Desarrollo Web", desc: "Webs modernas enfocadas en conversión y presentación clara.", icon: "🌐" },
  { id: "apps", name: "App y Automatización", desc: "Sistemas a medida, integraciones, automatización y dashboards.", icon: "⚙️" },
  { id: "eventos", name: "Apps Interactivas para eventos", desc: "Ruletas, trivias, registros, cabinas y juegos de activación.", icon: "🎯" },
  { id: "soporte", name: "Soporte Técnico", desc: "Soporte N1/N2, optimización, instalaciones, redes básicas.", icon: "🛠️" },
];

const SERVICES = [
  // WEB
  {
    id: "web-landing",
    categoryId: "web",
    name: "Landing Page de Ventas",
    priceFrom: "Desde S/ 350",
    delivery: "3–5 días",
    mode: "Remoto",
    short: "Página de 1 sección larga con CTA y WhatsApp, enfocada en convertir.",
    description: "Landing moderna para vender un servicio o producto con estructura clara, CTA, WhatsApp y diseño responsive.",
    includes: ["Diseño responsive", "Sección de servicios/beneficios", "CTA + WhatsApp", "SEO básico", "Publicación (si tienes hosting)"],
    tags: ["Conversión", "WhatsApp", "Responsive"]
  },
  {
    id: "web-corporativa",
    categoryId: "web",
    name: "Web Corporativa (3–6 secciones)",
    priceFrom: "Desde S/ 650",
    delivery: "7–12 días",
    mode: "Remoto",
    short: "Web profesional para marca/empresa con secciones completas y contacto.",
    description: "Sitio corporativo para presentar tu marca: servicios, nosotros, portafolio y contacto con enfoque profesional.",
    includes: ["Estructura de secciones", "Diseño moderno", "Formulario/WhatsApp", "SEO básico", "Optimización de carga"],
    tags: ["Corporativo", "Marca", "Pro"]
  },
  {
    id: "web-catalogo",
    categoryId: "web",
    name: "Catálogo de Servicios/Productos (con filtros)",
    priceFrom: "Desde S/ 550",
    delivery: "5–8 días",
    mode: "Remoto",
    short: "Catálogo tipo tienda: categorías, búsqueda, fichas y WhatsApp.",
    description: "Catálogo ideal para mostrar varios servicios/productos por categorías con buscador y fichas detalladas.",
    includes: ["Categorías + buscador", "Fichas detalladas", "CTA WhatsApp", "Responsive", "SEO básico"],
    tags: ["Categorías", "Búsqueda", "Portafolio"]
  },
  {
    id: "web-admin",
    categoryId: "web",
    name: "Web Administrable (con panel)",
    priceFrom: "Desde S/ 1,200",
    delivery: "2–4 semanas",
    mode: "Remoto",
    short: "Panel para actualizar contenido: servicios, precios, imágenes.",
    description: "Web con panel de administración para que edites tu contenido sin depender de nadie.",
    includes: ["Login/roles (según alcance)", "Gestión de contenido", "Subida de imágenes", "Deploy", "Guía de uso"],
    tags: ["Panel", "Admin", "Escalable"]
  },
  {
    id: "web-mantenimiento",
    categoryId: "web",
    name: "Mantenimiento Web Mensual",
    priceFrom: "Desde S/ 180/mes",
    delivery: "Continuo",
    mode: "Remoto",
    short: "Cambios, mejoras, seguridad básica y soporte mensual.",
    description: "Plan mensual para mantener tu web actualizada, segura y funcionando rápido.",
    includes: ["Cambios menores", "Backups", "Optimización básica", "Correcciones", "Soporte"],
    tags: ["Mensual", "Soporte", "Actualizaciones"]
  },

  // APPS / AUTOMATIZACIÓN
  {
    id: "apps-sistema-medida",
    categoryId: "apps",
    name: "Sistema a Medida (Web App)",
    priceFrom: "Desde S/ 1,500",
    delivery: "2–6 semanas",
    mode: "Remoto",
    short: "Usuarios, roles, formularios, reportes y flujo personalizado.",
    description: "Aplicación web a medida para procesos internos: registro, control, reportes y paneles.",
    includes: ["Análisis de flujo", "CRUD + roles", "Reportes", "Base de datos", "Deploy"],
    tags: ["A medida", "BD", "Roles"]
  },
  {
    id: "apps-automatizacion-reportes",
    categoryId: "apps",
    name: "Automatización de Reportes (Excel/Sheets)",
    priceFrom: "Desde S/ 250",
    delivery: "2–7 días",
    mode: "Remoto",
    short: "Macros/plantillas para generar reportes sin esfuerzo.",
    description: "Automatizaciones para reportes: consolidación, limpieza, generación automática y exportables.",
    includes: ["Plantilla", "Automatización", "Validaciones", "Export", "Guía de uso"],
    tags: ["Excel", "Automatización", "Reportes"]
  },
  {
    id: "apps-integraciones",
    categoryId: "apps",
    name: "Integración con APIs",
    priceFrom: "Desde S/ 400",
    delivery: "3–10 días",
    mode: "Remoto",
    short: "Conecta sistemas: formularios, WhatsApp, pagos, Google, mapas.",
    description: "Integramos tus sistemas con APIs para automatizar tareas y conectar servicios externos.",
    includes: ["Conexión API", "Logs básicos", "Documentación", "Pruebas", "Deploy (si aplica)"],
    tags: ["API", "Integración", "Automatización"]
  },
  {
    id: "apps-dashboard",
    categoryId: "apps",
    name: "Dashboard & KPIs",
    priceFrom: "Desde S/ 500",
    delivery: "5–12 días",
    mode: "Remoto",
    short: "Panel de métricas para tu negocio: ventas, leads, rendimiento.",
    description: "Dashboard para visualizar indicadores clave y tomar decisiones con información clara.",
    includes: ["Definición KPIs", "Panel", "Filtros", "Export (opcional)", "Deploy"],
    tags: ["KPIs", "Panel", "Métricas"]
  },
  {
    id: "apps-cotizador",
    categoryId: "apps",
    name: "Cotizador / Captura de Leads",
    priceFrom: "Desde S/ 350",
    delivery: "3–7 días",
    mode: "Remoto",
    short: "Cotiza, captura datos y envía el lead a WhatsApp y/o correo.",
    description: "Flujo de cotización que captura datos del cliente y te los deja listos en WhatsApp / correo / base de datos.",
    includes: ["Formulario", "Mensajes WhatsApp", "Registro", "Export", "Deploy"],
    tags: ["Leads", "WhatsApp", "Ventas"]
  },

  // EVENTOS
  {
    id: "eventos-ruleta",
    categoryId: "eventos",
    name: "Ruleta Digital (Sorteo)",
    priceFrom: "Desde S/ 600",
    delivery: "3–7 días",
    mode: "Presencial / Remoto",
    short: "Ruleta con animación, reglas, premios y ganadores.",
    description: "Ruleta digital para activaciones con personalización de marca y control de premios.",
    includes: ["UI con marca", "Config de premios", "Historial (opcional)", "Export (opcional)", "Soporte (opcional)"],
    tags: ["Activación", "Sorteo", "Marca"]
  },
  {
    id: "eventos-trivia",
    categoryId: "eventos",
    name: "Trivia / Quiz con Ranking",
    priceFrom: "Desde S/ 700",
    delivery: "5–10 días",
    mode: "Presencial / Remoto",
    short: "Preguntas, tiempos, puntajes y tabla final.",
    description: "Trivia para eventos con niveles, tiempos, puntajes y ranking final.",
    includes: ["Gestión de preguntas", "Ranking", "Pantalla final", "Marca", "Export (opcional)"],
    tags: ["Juego", "Ranking", "Evento"]
  },
  {
    id: "eventos-registro",
    categoryId: "eventos",
    name: "Registro de Participantes + Reporte",
    priceFrom: "Desde S/ 450",
    delivery: "3–7 días",
    mode: "Presencial / Remoto",
    short: "Captura datos, valida y exporta en Excel/CSV.",
    description: "Registro rápido con validaciones, consentimiento y export para tu equipo.",
    includes: ["Formulario", "Validación", "Export", "Campos personalizados", "Marca"],
    tags: ["Registro", "Datos", "Reporte"]
  },
  {
    id: "eventos-cabina",
    categoryId: "eventos",
    name: "Cabina de Fotos / Experiencia Touch",
    priceFrom: "Desde S/ 900",
    delivery: "Según alcance",
    mode: "Presencial / Remoto",
    short: "Plantillas, temporizador, captura y flujo de entrega.",
    description: "Experiencia de foto con plantilla/marco, temporizador y flujo de entrega (según setup).",
    includes: ["UI con marca", "Plantillas", "Timer", "Export/entrega (según)", "Soporte (opcional)"],
    tags: ["Foto", "Touch", "Evento"]
  },
  {
    id: "eventos-juego-medida",
    categoryId: "eventos",
    name: "Juego a Medida para Activación",
    priceFrom: "Desde S/ 1,200",
    delivery: "2–4 semanas",
    mode: "Presencial / Remoto",
    short: "Dinámica única alineada a la marca y objetivo del evento.",
    description: "Diseño y desarrollo de una dinámica totalmente personalizada para activación.",
    includes: ["Propuesta de dinámica", "UI marca", "Lógica completa", "Pruebas", "Soporte (opcional)"],
    tags: ["Custom", "Activación", "Premium"]
  },

  // SOPORTE
  {
    id: "soporte-n1n2",
    categoryId: "soporte",
    name: "Soporte Técnico N1 / N2",
    priceFrom: "Desde S/ 80",
    delivery: "Mismo día",
    mode: "Remoto / Presencial",
    short: "Diagnóstico y solución: software, drivers, red, errores comunes.",
    description: "Soporte técnico para resolver incidencias y dejar el equipo operativo.",
    includes: ["Diagnóstico", "Solución", "Recomendaciones", "Verificación final"],
    tags: ["N1", "N2", "Rápido"]
  },
  {
    id: "soporte-optimizacion",
    categoryId: "soporte",
    name: "Optimización de PC/Laptop",
    priceFrom: "Desde S/ 120",
    delivery: "Mismo día",
    mode: "Remoto / Presencial",
    short: "Mejora rendimiento, arranque y estabilidad del sistema.",
    description: "Optimización de software para mejorar fluidez y reducir errores.",
    includes: ["Limpieza de inicio", "Revisión software", "Ajustes básicos", "Checklist final"],
    tags: ["Rendimiento", "Windows", "Optimización"]
  },
  {
    id: "soporte-instalaciones",
    categoryId: "soporte",
    name: "Instalación y Solución de Programas",
    priceFrom: "Desde S/ 60",
    delivery: "Mismo día",
    mode: "Remoto / Presencial",
    short: "Instalación + solución de errores de instalación.",
    description: "Instalación de software y corrección de errores frecuentes (dependencias, permisos, etc.).",
    includes: ["Instalación", "Corrección de error", "Prueba", "Recomendación"],
    tags: ["Instalación", "Errores", "Drivers"]
  },
  {
    id: "soporte-redes",
    categoryId: "soporte",
    name: "Redes Básicas (WiFi / Router / Impresoras)",
    priceFrom: "Desde S/ 100",
    delivery: "Mismo día",
    mode: "Presencial / Remoto",
    short: "Configura red, WiFi, impresoras y compartidos.",
    description: "Configuración de red doméstica/pyme: WiFi, router, impresoras y compartición.",
    includes: ["Diagnóstico", "Configuración", "Pruebas", "Recomendaciones"],
    tags: ["WiFi", "Router", "Impresoras"]
  },
  {
    id: "soporte-preventivo",
    categoryId: "soporte",
    name: "Mantenimiento Preventivo",
    priceFrom: "Desde S/ 150",
    delivery: "Programado",
    mode: "Presencial",
    short: "Checklist preventivo para evitar fallas y mejorar estabilidad.",
    description: "Mantenimiento preventivo para equipos: revisión general y recomendaciones.",
    includes: ["Checklist", "Optimización básica", "Revisión general", "Informe breve"],
    tags: ["Preventivo", "Checklist", "Estabilidad"]
  },
];

// Proyectos/demos (PLACEHOLDER). Cambia title/url/client/year según tus trabajos reales.
const PROJECTS = [
  // WEB
  { id:"p-web-1", serviceId:"web-catalogo", title:"Catálogo de servicios (Demo)", client:"Demo / Interno", year:"2025", type:"Web", url:"#", notes:"Categorías + buscador + fichas + WhatsApp." },
  { id:"p-web-2", serviceId:"web-landing", title:"Landing de ventas (Demo)", client:"Demo / Interno", year:"2025", type:"Web", url:"#", notes:"Hero moderno + CTA + WhatsApp." },

  // EVENTOS
  { id:"p-ev-1", serviceId:"eventos-ruleta", title:"Ruleta Digital (Demo)", client:"Marca / Confidencial", year:"2025", type:"Evento", url:"#", notes:"Animación, premios y control de ganadores." },
  { id:"p-ev-2", serviceId:"eventos-trivia", title:"Trivia con ranking (Demo)", client:"Marca / Confidencial", year:"2025", type:"Evento", url:"#", notes:"Preguntas por rondas, puntaje y tabla final." },

  // APPS
  { id:"p-app-1", serviceId:"apps-cotizador", title:"Cotizador + WhatsApp (Demo)", client:"Demo / Interno", year:"2025", type:"Automatización", url:"#", notes:"Formulario → mensaje WhatsApp → registro." },

  // SOPORTE (casos de ejemplo)
  { id:"p-sop-1", serviceId:"soporte-n1n2", title:"Caso: Error de instalación (Demo)", client:"Cliente final", year:"2025", type:"Soporte", url:"#", notes:"Diagnóstico, permisos, dependencias y solución." },
];

// =======================
// HELPERS
// =======================
const $ = (sel) => document.querySelector(sel);

function makeWhatsappLink(serviceName = "", extra = "") {
  const msg = `Hola, vengo por ${BRAND_NAME}. Quiero cotizar: ${serviceName}${extra ? " | " + extra : ""}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function setGlobalWhatsappButtons() {
  const url = makeWhatsappLink("un servicio", "¿Me pasas paquetes y tiempos?");
  const ids = ["btnWhatsappTop", "btnHeroWhatsapp", "fabWhatsapp"];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = url;
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

function getCategory(catId) {
  return CATEGORIES.find(c => c.id === catId);
}
function getService(serviceId) {
  return SERVICES.find(s => s.id === serviceId);
}
function getServicesByCategory(catId) {
  return SERVICES.filter(s => s.categoryId === catId);
}
function getProjectsByService(serviceId) {
  return PROJECTS.filter(p => p.serviceId === serviceId);
}

// =======================
// BREADCRUMBS + TOOLBAR
// =======================
function renderBreadcrumbs(items) {
  const el = $("#breadcrumbs");
  el.innerHTML = items.map(i => `<a class="crumb" href="${i.href}">${escapeHtml(i.label)}</a>`).join("");
}

function renderToolbarRight(html) {
  const el = $("#toolbarRight");
  el.innerHTML = html || "";
}

// =======================
// VIEWS
// =======================
function viewHome() {
  renderBreadcrumbs([
    { label: "Inicio", href: "#/" },
  ]);

  renderToolbarRight(""); // sin filtros

  const view = $("#view");
  view.innerHTML = `
    <section class="grid">
      ${CATEGORIES.map(c => `
        <article class="card">
          <div class="card__top">
            <div>
              <div class="pill">${c.icon} ${escapeHtml(c.name)}</div>
              <h3>${escapeHtml(c.name)}</h3>
              <p class="muted">${escapeHtml(c.desc)}</p>
            </div>
          </div>

          <div class="card__actions">
            <a class="btn btn--primary" href="#/categoria/${c.id}">Ver servicios</a>
            <a class="btn btn--ghost" href="${makeWhatsappLink(c.name, "Estoy interesado en esta categoría")}">Cotizar</a>
          </div>
        </article>
      `).join("")}
    </section>
  `;
}

function viewCategory(catId) {
  const cat = getCategory(catId);
  if (!cat) return viewNotFound();

  renderBreadcrumbs([
    { label: "Inicio", href: "#/" },
    { label: cat.name, href: `#/categoria/${cat.id}` },
  ]);

  // filtros: búsqueda dentro de la categoría
  renderToolbarRight(`
    <div class="field">
      <label class="label" for="searchInput">Buscar servicio</label>
      <input id="searchInput" class="input" type="search" placeholder="Ej: catálogo, ruleta, soporte..." />
    </div>
  `);

  const services = getServicesByCategory(catId);

  const view = $("#view");
  view.innerHTML = `
    <div class="empty" style="margin-top:10px;">
      <div class="pill">${cat.icon} ${escapeHtml(cat.name)}</div>
      <h3 style="margin:10px 0 6px;">Servicios disponibles</h3>
      <p class="muted" style="margin:0;">Elige un servicio para ver detalles y demos/proyectos relacionados.</p>
    </div>

    <section class="grid" id="servicesGrid">
      ${services.map(s => serviceCard(s)).join("")}
    </section>
  `;

  const input = $("#searchInput");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const filtered = services.filter(s => {
      const hay = [
        s.name, s.short, s.description,
        ...(s.tags||[]), ...(s.includes||[])
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    $("#servicesGrid").innerHTML = filtered.length
      ? filtered.map(s => serviceCard(s)).join("")
      : `<div class="empty"><h3 style="margin:0 0 6px;">Sin resultados</h3><p class="muted" style="margin:0;">Prueba otra palabra.</p></div>`;
  });
}

function serviceCard(s) {
  return `
    <article class="card">
      <div class="card__top">
        <div>
          <div class="pill">${escapeHtml(getCategory(s.categoryId)?.name || "Servicio")}</div>
          <h3>${escapeHtml(s.name)}</h3>
          <p class="muted">${escapeHtml(s.short)}</p>
        </div>
        <div class="price">${escapeHtml(s.priceFrom)}</div>
      </div>

      <div class="tags">
        ${(s.tags || []).slice(0,3).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>

      <div class="card__actions">
        <a class="btn btn--ghost" href="#/servicio/${s.id}">Ver detalles + demos</a>
        <a class="btn btn--primary" href="${makeWhatsappLink(s.name, "¿Me pasas opciones y tiempos?")}" target="_blank" rel="noopener">Cotizar</a>
      </div>
    </article>
  `;
}

function viewService(serviceId) {
  const s = getService(serviceId);
  if (!s) return viewNotFound();

  const cat = getCategory(s.categoryId);

  renderBreadcrumbs([
    { label: "Inicio", href: "#/" },
    { label: cat?.name || "Categoría", href: `#/categoria/${s.categoryId}` },
    { label: s.name, href: `#/servicio/${s.id}` },
  ]);

  renderToolbarRight(`
    <a class="btn btn--ghost" href="#/categoria/${s.categoryId}">← Volver</a>
    <a class="btn btn--primary" href="${makeWhatsappLink(s.name, "Quiero cotizar este servicio")}">Cotizar este</a>
  `);

  const projects = getProjectsByService(s.id);

  const view = $("#view");
  view.innerHTML = `
    <section class="empty" style="margin-top:10px;">
      <div class="pill">${escapeHtml(cat?.name || "")}</div>
      <h3 style="margin:10px 0 6px;">${escapeHtml(s.name)}</h3>
      <p class="muted" style="margin:0 0 10px;">${escapeHtml(s.description)}</p>

      <div class="modal__meta" style="margin:0;">
        <div class="metaBox">
          <span class="metaLabel">Precio</span>
          <span class="metaValue">${escapeHtml(s.priceFrom)}</span>
        </div>
        <div class="metaBox">
          <span class="metaLabel">Entrega</span>
          <span class="metaValue">${escapeHtml(s.delivery)}</span>
        </div>
        <div class="metaBox">
          <span class="metaLabel">Modalidad</span>
          <span class="metaValue">${escapeHtml(s.mode)}</span>
        </div>
      </div>

      <h4 style="margin:14px 0 8px;">Incluye</h4>
      <ul style="margin:0 0 0 18px; color: rgba(189,189,189,.95);">
        ${(s.includes || []).map(x => `<li>${escapeHtml(x)}</li>`).join("")}
      </ul>
    </section>

    <section style="margin-top:14px;">
      <div class="empty">
        <h3 style="margin:0 0 6px;">Demos / Proyectos</h3>
        <p class="muted" style="margin:0;">Demostraciones relacionadas a este servicio para que el cliente vea resultados reales.</p>
      </div>

      ${projects.length ? `
        <div class="projectGrid">
          ${projects.map(p => projectCard(p, s)).join("")}
        </div>
      ` : `
        <div class="empty" style="margin-top:12px;">
          <h3 style="margin:0 0 6px;">Aún no hay demos cargadas</h3>
          <p class="muted" style="margin:0;">En el app.js agrega proyectos en PROJECTS con serviceId: <b>${escapeHtml(s.id)}</b>.</p>
        </div>
      `}
    </section>
  `;
}

function projectCard(p, service) {
  const openLabel = (p.url && p.url !== "#") ? "Abrir demo" : "Sin link";
  const openDisabled = (!p.url || p.url === "#") ? "aria-disabled='true' style='opacity:.6; pointer-events:none;'" : "";
  return `
    <article class="project">
      <div class="project__media"></div>
      <div class="project__body">
        <h4 class="project__title">${escapeHtml(p.title)}</h4>
        <div class="project__meta">
          <span class="pill">${escapeHtml(p.type)}</span>
          <span>•</span>
          <span>${escapeHtml(p.year)}</span>
          <span>•</span>
          <span>${escapeHtml(p.client)}</span>
        </div>
        <p class="muted" style="margin:0;">${escapeHtml(p.notes || "")}</p>

        <div class="project__actions">
          <a class="btn btn--ghost" href="#" data-open-project="${p.id}">${openLabel}</a>
          <a class="btn btn--primary" href="${makeWhatsappLink(service.name, `Me interesa el proyecto: ${p.title}`)}" target="_blank" rel="noopener">
            Cotizar
          </a>
        </div>
      </div>
    </article>
  `;
}

function viewNotFound() {
  renderBreadcrumbs([{ label: "Inicio", href: "#/" }, { label: "No encontrado", href: "#/" }]);
  renderToolbarRight(`<a class="btn btn--primary" href="#/">Volver al inicio</a>`);

  $("#view").innerHTML = `
    <div class="empty" style="margin-top:10px;">
      <h3 style="margin:0 0 6px;">Página no encontrada</h3>
      <p class="muted" style="margin:0;">Revisa el enlace o vuelve al inicio.</p>
    </div>
  `;
}

// =======================
// ROUTER
// =======================
function parseHash() {
  const raw = (location.hash || "#/").replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean);
  // parts: [] -> home
  // ["categoria","web"]
  // ["servicio","web-catalogo"]
  return parts;
}

function route() {
  const parts = parseHash();

  // Siempre setear botones globales
  setGlobalWhatsappButtons();

  // Home when empty
  if (parts.length === 0) return viewHome();

  const [base, id] = parts;

  if (base === "categoria" && id) return viewCategory(id);
  if (base === "servicio" && id) return viewService(id);

  return viewNotFound();
}

window.addEventListener("hashchange", route);

// =======================
// MODAL PROJECT
// =======================
const modal = $("#modal");
const modalClose = $("#modalClose");
const modalPill = $("#modalPill");
const modalTitle = $("#modalTitle");
const modalSubtitle = $("#modalSubtitle");
const modalClient = $("#modalClient");
const modalYear = $("#modalYear");
const modalType = $("#modalType");
const modalNotes = $("#modalNotes");
const modalOpen = $("#modalOpen");
const modalWhatsapp = $("#modalWhatsapp");

function openProjectModal(projectId) {
  const p = PROJECTS.find(x => x.id === projectId);
  if (!p) return;

  const service = getService(p.serviceId);
  const cat = service ? getCategory(service.categoryId) : null;

  modal.setAttribute("aria-hidden", "false");
  modalPill.textContent = cat ? cat.name : "Proyecto";
  modalTitle.textContent = p.title;
  modalSubtitle.textContent = service ? service.name : "";
  modalClient.textContent = p.client || "—";
  modalYear.textContent = p.year || "—";
  modalType.textContent = p.type || "—";
  modalNotes.textContent = p.notes || "";

  if (p.url && p.url !== "#") {
    modalOpen.href = p.url;
    modalOpen.style.pointerEvents = "auto";
    modalOpen.style.opacity = "1";
    modalOpen.textContent = "Abrir demo";
  } else {
    modalOpen.href = "#";
    modalOpen.style.pointerEvents = "none";
    modalOpen.style.opacity = ".6";
    modalOpen.textContent = "Demo bajo solicitud";
  }

  const serviceName = service ? service.name : "un servicio";
  modalWhatsapp.href = makeWhatsappLink(serviceName, `Me interesa el proyecto: ${p.title}`);
}

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
}

modal.addEventListener("click", (e) => {
  const shouldClose = e.target?.dataset?.close === "true";
  if (shouldClose) closeModal();
});
modalClose.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Delegación para botones "Abrir demo" en cards
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open-project]");
  if (!btn) return;
  e.preventDefault();
  const projectId = btn.getAttribute("data-open-project");
  openProjectModal(projectId);
});

// =======================
// INIT
// =======================
document.getElementById("year").textContent = new Date().getFullYear();
if (!location.hash) location.hash = "#/";
route();
