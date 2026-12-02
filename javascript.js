/* =========================================================
   CONFIGURACIÓN DE VIDEOS — EDITA SOLO ESTA PARTE
   - src: ruta a un MP4 (ej. "videos/minidocumental.mp4")
   - youtube: enlace de YouTube (ej. "https://youtu.be/XXXXXXXXXXX")
   - poster: ruta a la imagen de portada/miniatura (ej. "img/portada.jpg")
   Si src y youtube están vacíos se muestra "EN PREPARACIÓN".
   ========================================================= */
const MINIDOCUMENTAL = {
  src: "LA-VERDAD.mp4",
  poster: "",
  titulo: "La verdad sobre la educación en el Perú",
  descripcion: "Una investigación sobre la desinformación estadística en la educación peruana.",
  creditos: "Curso: Comunicaciones Digitales. Docente: CHRISTOPHER ALBERTO MARTINEZ SAENZ",
  participantes: ["CASO PERLA GERARDO", "JEREMY EDWIN TORRES NOLASCO"]
};
const SHORTS = [
  { titulo: "¿Desinformación estadística?", descripcion: "Cómo una cifra sin contexto puede cambiar la percepción de la educación.", src: "DESINFORMACION.mp4", youtube: "", poster: "" },
  { titulo: "¿Conoces estas cuatro afirmaciones sobre la educación peruana?", descripcion: "Resumen de las cuatro afirmaciones analizadas y sus datos reales.", src: "CUATRO-AFIRMACIONES.mp4", youtube: "", poster: "" },
  { titulo: "¿Sabías que una estadística puede parecer verdadera, pero estar presentada de manera engañosa?", descripcion: "Preguntas clave: fuente, año, población e indicador.", src: "ESTADISTICA.mp4", youtube: "", poster: "" }
];
const MINIDOCUMENTAL = {
  src: "",
  poster: "",
  titulo: "Desinformación estadística en la educación peruana",
  descripcion: "Una investigación sobre la desinformación estadística en la educación peruana.",
  creditos: "Proyecto de investigación escolar. (Agrega aquí colegio, curso y docente.)",
  participantes: ["Integrante 1", "Integrante 2", "Integrante 3"]
};
const SHORTS = [
  { titulo: "SHORT 01: ¿Cómo se manipulan las estadísticas educativas?", descripcion: "Cómo una cifra sin contexto puede cambiar la percepción de la educación.", src: "", youtube: "", poster: "" },
  { titulo: "SHORT 02: Cuatro casos de desinformación sobre la educación en el Perú.", descripcion: "Resumen de las cuatro afirmaciones analizadas y sus datos reales.", src: "", youtube: "", poster: "" },
  { titulo: "SHORT 03: ¿Cómo reconocer una estadística falsa?", descripcion: "Preguntas clave: fuente, año, población e indicador.", src: "", youtube: "", poster: "" }
];

/* ---------------- DATOS DE LAS NOTICIAS ---------------- */
const NEWS = [
  {
    n: 1, persona: "Herbert Caller", veredicto: "FALSO", color: "red",
    titulo: "“1,8 de cada 100 niños peruanos comprenden lo que leen o pueden resolver operaciones matemáticas”",
    afirmo: "“1,8 de cada 100 niños peruanos comprenden lo que leen o pueden resolver operaciones matemáticas”.",
    real: ["Según la ENLA 2024 del Ministerio de Educación, en cuarto grado de primaria:", "<ul><li>32,8 % alcanzó el nivel satisfactorio en lectura.</li><li>29,5 % alcanzó el nivel satisfactorio en matemática.</li></ul>", "Las cifras nacionales no corresponden al 1,8 % mencionado."],
    nota: "Estos porcentajes son de cuarto grado de primaria; no representan a todos los estudiantes del Perú.",
    porque: "La cifra de 1,8 % no coincide con los resultados oficiales. Además, hay que revisar qué indicador se usó y a qué población corresponde antes de generalizar.",
    anio: "2024", poblacion: "Estudiantes de 4.º de primaria (ENLA)",
    chart: { type: "bar", title: "Afirmación vs. resultados ENLA 2024 (4.º primaria)", labels: ["Afirmación (1,8 %)", "Lectura (satisfactorio)", "Matemática (satisfactorio)"], data: [1.8, 32.8, 29.5], colors: ["#d62839", "#1b9e5a", "#1b9e5a"], max: 50 },
    chartNote: "La barra roja es la cifra afirmada; las verdes son datos oficiales. No se completan otros valores.",
    fuente: "https://elbuho.pe/2026/01/es-falso-que-1-8-de-cada-100-ninos-en-el-peru-leen-y-resuelven-problemas-matematicos-como-dijo-herbert-caller/"
  },
  {
    n: 2, persona: "Guillermo Bermejo", veredicto: "FALSO", color: "red",
    titulo: "“9 de cada 10 estudiantes no entienden lo que leen al terminar quinto de secundaria”",
    afirmo: "“9 de cada 10 estudiantes no entienden lo que leen al terminar quinto de secundaria”.",
    real: ["PerúCheck señala que no existían evaluaciones actuales que permitieran confirmar esa afirmación para quinto de secundaria.", "La última evaluación nacional mencionada para ese grado fue en <b>2004</b>: menos del 10 % alcanzó el nivel suficiente en comprensión de textos escritos.", "Ese resultado es histórico y no permite afirmar que hoy 9 de cada 10 terminan la secundaria sin comprender lo que leen."],
    nota: "El gráfico muestra solo el dato histórico de 2004 (“menos del 10 %”). La barra es un tope, no un valor exacto. No se grafica ningún porcentaje actual porque no hay evaluación que lo respalde.",
    porque: "Generaliza la situación educativa actual con un dato de hace casi dos décadas. Se necesita una evaluación específica, del grado mencionado y vigente, que respalde el porcentaje.",
    anio: "2004 (dato histórico, no actual)", poblacion: "Estudiantes de 5.º de secundaria",
    chart: { type: "bar", title: "Evaluación nacional 2004 · 5.º de secundaria · nivel suficiente en comprensión de textos", labels: ["Nivel suficiente, 2004 (menos de 10 %)"], data: [10], colors: ["#f08a24"], max: 100, labelsText: ["< 10 %"] },
    chartNote: "Dato de 2004. No es una estadística actual.",
    fuente: "https://perucheck.pe/articles/verificadas/2021/09/04/es-falso-que-9-de-cada-10-estudiantes-no-entienden-lo-que-leen-al-terminar-la-secundaria-como-dice-bermejo-446"
  },
  {
    n: 3, persona: "Pedro Castillo", veredicto: "FALSO", color: "red",
    titulo: "“Solo el 26 % de los escolares accedió al programa Aprendo en Casa durante el 2020”",
    afirmo: "“Solo el 26 % de los escolares accedió al programa Aprendo en Casa durante el 2020”.",
    real: ["Según el INEI (octubre-diciembre 2020):", "<ul><li>Inicial: 83,2 %.</li><li>Primaria: 94,1 %.</li><li>Secundaria: 79,1 %.</li></ul>", "El Ministerio de Educación confirmó además que el 93,1 % de las familias con algún menor matriculado en colegios públicos accedió al contenido hasta noviembre de 2020."],
    nota: "El porcentaje por nivel educativo y el porcentaje de familias son indicadores y periodos distintos. El gráfico solo incluye los tres niveles y la cifra afirmada.",
    porque: "El acceso fue considerablemente mayor al 26 %. Aun así, existían dificultades de conectividad y cobertura que conviene mencionar sin exagerar.",
    anio: "Oct.–dic. de 2020", poblacion: "Escolares por nivel educativo (INEI)",
    chart: { type: "bar", title: "Acceso a Aprendo en Casa por nivel (oct.–dic. 2020)", labels: ["Afirmación (26 %)", "Inicial", "Primaria", "Secundaria"], data: [26, 83.2, 94.1, 79.1], colors: ["#d62839", "#1b9e5a", "#1b9e5a", "#1b9e5a"], max: 100 },
    chartNote: "Barra roja: cifra afirmada. Barras verdes: datos del INEI.",
    fuente: "https://larepublica.pe/verificador/2021/06/03/es-falso-que-solo-el-26-de-los-escolares-accedio-al-programa-aprendo-en-casa-en-el-2020-como-aseguro-pedro-castillo"
  },
  {
    n: 4, persona: "Ángela Ccanto", veredicto: "IMPRECISO", color: "orange",
    titulo: "“3 de cada 100 estudiantes peruanos abandonan el colegio”",
    afirmo: "“3 de cada 100 estudiantes peruanos abandonan el colegio”.",
    real: ["Según PerúCheck, en 2023-2024 la tasa de deserción escolar fue de <b>2,5 %</b>.", "Por otro lado, alrededor de 3 de cada 10 peruanos mayores de 15 años (más del 30 %) no habían culminado la educación secundaria.", "<ul><li>El 2,5 % es deserción interanual: la interrupción de estudios durante un periodo.</li><li>Quienes no culminaron secundaria son una situación educativa acumulada.</li></ul>"],
    nota: "Son indicadores distintos: no se comparan entre sí ni significan lo mismo. Para “sin secundaria” solo hay una referencia aproximada (cerca de 30 %), por eso se rotula como aproximada.",
    porque: "La afirmación es imprecisa porque no explica qué indicador usa. El 3 de cada 100 se acerca a la deserción anual (2,5 %), pero puede confundirse con quienes nunca terminaron la secundaria, que son muchos más.",
    anio: "2023-2024 (deserción); referencia general para mayores de 15 años", poblacion: "Estudiantes (deserción) y población mayor de 15 años (secundaria incompleta)",
    chart: { type: "bar", title: "Dos indicadores distintos (no comparables entre sí)", labels: ["Deserción escolar interanual 2023-2024", "Mayores de 15 años sin secundaria completa (aprox.)"], data: [2.5, 30], colors: ["#2f7bff", "#7b4cc9"], max: 40, labelsText: ["2,5 %", "≈ 30 % (más del 30 %)"] },
    chartNote: "Colores distintos porque miden cosas distintas: periodo anual vs. situación acumulada.",
    fuente: "https://perucheck.pe/articles/verificadas/2026/01/27/es-impreciso-que-3-de-cada-100-estudiantes-peruanos-abandonen-el-colegio-como-indico-la-candidata-angela-ccanto-217125"
  }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = v => String(v).replace(".", ",");

/* ---------------- NOTICIAS ---------------- */
const list = $("#news-list");
NEWS.forEach((x, i) => {
  const el = document.createElement("article");
  el.className = "news reveal";
  el.innerHTML = `
    <button class="news-top" aria-expanded="false" aria-controls="nb${i}">
      <span class="num">${x.n}</span>
      <span class="who"><small>${x.persona}</small><strong>${x.titulo}</strong></span>
      <span class="chip ${x.color}">${x.veredicto}</span>
      <span class="arrow" aria-hidden="true">⌄</span>
    </button>
    <div class="news-body" id="nb${i}">
      <div class="versus">
        <div class="box bad"><h4>Lo que se afirmó</h4><p class="quote">${x.afirmo}</p></div>
        <div class="box good"><h4>Lo que realmente indican los datos</h4>${x.real.map(p => p.startsWith("<ul") ? p : `<p>${p}</p>`).join("")}</div>
      </div>
      <div class="meta"><span>📅 Año: ${x.anio}</span><span>👥 Población: ${x.poblacion}</span></div>
      <div class="chart-box"><canvas></canvas></div>
      <p class="note">${x.chartNote}</p>
      <p class="note">⚠️ ${x.nota}</p>
      <div class="why"><h4>¿Por qué ${x.veredicto === "IMPRECISO" ? "es imprecisa" : "es falsa"} la afirmación?</h4><p>${x.porque}</p></div>
      <a class="btn small" href="${x.fuente}" target="_blank" rel="noopener">Consultar fuente original</a>
    </div>`;
  list.appendChild(el);

  const btn = $(".news-top", el);
  btn.addEventListener("click", () => {
    const open = el.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    if (open && !el.dataset.chart) { el.dataset.chart = 1; makeChart($("canvas", el), x.chart); }
  });
});

/* Lista de verificaciones en Fuentes */
$("#verif-list").innerHTML = NEWS.map(x => `<li>Noticia ${x.n} · ${x.persona}: <a href="${x.fuente}" target="_blank" rel="noopener">verificación</a></li>`).join("");

/* ---------------- GRÁFICAS (Chart.js) ---------------- */
const valueLabels = {
  id: "valueLabels",
  afterDatasetsDraw(chart, _a, opts) {
    const { ctx } = chart; ctx.save();
    ctx.font = "700 14px Sora, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "#14213d";
    chart.getDatasetMeta(0).data.forEach((bar, i) => {
      const t = opts.texts ? opts.texts[i] : fmt(chart.data.datasets[0].data[i]) + " %";
      ctx.fillText(t, bar.x, bar.y - 8);
    });
    ctx.restore();
  }
};
function makeChart(canvas, c) {
  new Chart(canvas, {
    type: "bar",
    data: { labels: c.labels, datasets: [{ label: "Porcentaje (%)", data: c.data, backgroundColor: c.colors, borderRadius: 10, maxBarThickness: 90 }] },
    plugins: [valueLabels],
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 1400, easing: "easeOutQuart" },
      layout: { padding: { top: 28 } },
      plugins: {
        valueLabels: { texts: c.labelsText },
        title: { display: true, text: c.title, font: { size: 15, family: "Sora" }, color: "#14213d" },
        legend: { display: true, labels: { generateLabels: ch => ch.data.labels.map((l, i) => ({ text: l, fillStyle: c.colors[i], strokeStyle: c.colors[i], index: i })) } },
        tooltip: { callbacks: { label: ctx => " " + (c.labelsText ? c.labelsText[ctx.dataIndex] : fmt(ctx.parsed.y) + " %") } }
      },
      scales: { y: { beginAtZero: true, max: c.max, ticks: { callback: v => v + " %" }, grid: { color: "#e3e9f4" } }, x: { ticks: { maxRotation: 0 }, grid: { display: false } } }
    }
  });
}

/* ---------------- VIDEOS ---------------- */
function ytEmbed(url) {
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? "https://www.youtube.com/embed/" + m[1] : null;
}
function mountPlayer(box, v, label) {
  if (v.poster) box.style.backgroundImage = `url("${v.poster}")`;
  const yt = v.youtube ? ytEmbed(v.youtube) : null;
  if (v.src) {
    box.classList.add("ready");
    box.innerHTML = `<video controls playsinline preload="metadata" ${v.poster ? `poster="${v.poster}"` : ""} src="${v.src}"></video>`;
    return true;
  }
  if (yt) {
    box.classList.add("ready");
    box.innerHTML = `<iframe src="${yt}" title="${label}" allowfullscreen loading="lazy"></iframe>`;
    return true;
  }
  box.innerHTML = `<div class="placeholder"><div class="play">▶</div><strong>${label}</strong></div>`;
  return false;
}
$("#doc-title").textContent = MINIDOCUMENTAL.titulo;
$("#doc-desc").textContent = MINIDOCUMENTAL.descripcion;
$("#doc-credits").textContent = MINIDOCUMENTAL.creditos;
$("#doc-people").innerHTML = MINIDOCUMENTAL.participantes.map(p => `<li>${p}</li>`).join("");
mountPlayer($("#doc-player"), MINIDOCUMENTAL, "MINIDOCUMENTAL EN PREPARACIÓN");

const grid = $("#shorts-grid");
SHORTS.forEach((s, i) => {
  const el = document.createElement("article");
  el.className = "short reveal";
  el.innerHTML = `<div class="player ratio916"></div><span class="chip">EN PREPARACIÓN</span><h3>${s.titulo}</h3><p>${s.descripcion}</p>`;
  grid.appendChild(el);
  const ok = mountPlayer($(".player", el), s, `SHORT 0${i + 1} EN PREPARACIÓN`);
  if (ok) { const c = $(".chip", el); c.textContent = "PUBLICADO"; c.classList.add("live"); }
});

/* ---------------- MENÚ, SCROLL Y ANIMACIONES ---------------- */
const menu = $("#menu"), burger = $("#burger");
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
$$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

const topBtn = $("#top"), bar = $("#progress");
const links = $$("#menu a"), secs = links.map(a => $(a.getAttribute("href")));
function onScroll() {
  const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  topBtn.classList.toggle("show", h.scrollTop > 600);
  let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) cur = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === cur));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));
