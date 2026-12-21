/* Wolf · Cursos de IA — lógica compartida de todas las páginas.
   Cada bloque se ejecuta solo si su contenedor existe en la página. */
{
const body = document.body;
const pages = body.dataset.pages || '';   // "pages/" en index.html, "" dentro de /pages

const arrow = '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M5 13L13 5M6 5h7v7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const il = {
  gen: '<g fill="none" stroke-width="1.4"><rect x="60" y="25" width="120" height="100" rx="14" stroke="#2A303B"/><path d="M80 55h60M80 72h80M80 89h45" stroke="#8A93A3"/><path d="M150 100l14-14 14 14-14 14z" fill="#2FE0FF" stroke="#2FE0FF"/><circle cx="196" cy="40" r="5" fill="#6A4BFF" stroke="none"/><circle cx="44" cy="118" r="3" fill="#2FE0FF" stroke="none"/></g>',
  ml: '<g fill="none" stroke-width="1.4"><path d="M30 125H210M30 125V20" stroke="#2A303B"/><path d="M40 112L80 90L110 98L150 58L200 35" stroke="#2FE0FF"/><g fill="#8A93A3" stroke="none"><circle cx="55" cy="100" r="3"/><circle cx="70" cy="108" r="3"/><circle cx="95" cy="86" r="3"/><circle cx="120" cy="92" r="3"/><circle cx="140" cy="70" r="3"/><circle cx="165" cy="60" r="3"/><circle cx="185" cy="48" r="3"/></g><circle cx="200" cy="35" r="5" fill="#2FE0FF" stroke="none"/></g>',
  ag: '<g fill="none" stroke-width="1.4"><circle cx="120" cy="75" r="22" stroke="#2FE0FF"/><circle cx="120" cy="75" r="7" fill="#2FE0FF" stroke="none"/><path d="M120 53V25M142 75H190M120 97V125M98 75H50" stroke="#2A303B"/><rect x="104" y="10" width="32" height="18" rx="5" stroke="#8A93A3"/><rect x="190" y="64" width="32" height="22" rx="5" stroke="#8A93A3"/><rect x="104" y="122" width="32" height="18" rx="5" stroke="#6A4BFF"/><rect x="18" y="64" width="32" height="22" rx="5" stroke="#8A93A3"/></g>',
  cv: '<g fill="none" stroke-width="1.4"><rect x="40" y="20" width="160" height="110" rx="12" stroke="#2A303B"/><path d="M70 105l30-36 24 26 16-16 30 26" stroke="#8A93A3"/><rect x="88" y="48" width="70" height="60" stroke="#2FE0FF" stroke-dasharray="4 4"/><path d="M40 40V20h20M200 40V20h-20M40 110v20h20M200 110v20h-20" stroke="#2FE0FF"/><circle cx="160" cy="45" r="6" fill="#6A4BFF" stroke="none"/></g>',
  py: '<g fill="none" stroke-width="1.4"><rect x="40" y="22" width="160" height="106" rx="12" stroke="#2A303B"/><path d="M40 44H200" stroke="#2A303B"/><circle cx="54" cy="33" r="3" fill="#8A93A3" stroke="none"/><circle cx="66" cy="33" r="3" fill="#8A93A3" stroke="none"/><path d="M62 66l14 12-14 12" stroke="#2FE0FF"/><path d="M86 92h40" stroke="#8A93A3"/><path d="M62 108h100" stroke="#2A303B"/><circle cx="176" cy="66" r="6" fill="#6A4BFF" stroke="none"/></g>',
  et: '<g fill="none" stroke-width="1.4"><path d="M120 20L180 44V80C180 108 152 126 120 134C88 126 60 108 60 80V44Z" stroke="#2A303B"/><path d="M120 38L162 55V80C162 100 143 113 120 119C97 113 78 100 78 80V55Z" stroke="#8A93A3"/><path d="M100 78l14 14 26-28" stroke="#2FE0FF" stroke-width="2"/><circle cx="190" cy="30" r="5" fill="#6A4BFF" stroke="none"/></g>'
};

/* Tarjetas del catálogo (ejemplo). El temario de cada curso está en pages/curso-<id>.html. */
const courses = [
  { id: 'ia-generativa', t: 'IA generativa', s: 'Claude, Gemini, ChatGPT y Perplexity', k: 'gen', lv: 'Inicial', d: '8 semanas', tag: 'Nuevo' },
  { id: 'machine-learning', t: 'Machine learning', s: 'Modelos predictivos con Python', k: 'ml', lv: 'Intermedio', d: '10 semanas' },
  { id: 'agentes', t: 'Agentes de IA', s: 'Automatización y flujos', k: 'ag', lv: 'Intermedio', d: '8 semanas', tag: 'Popular' },
  { id: 'vision', t: 'Visión artificial', s: 'Imágenes y video con IA', k: 'cv', lv: 'Avanzado', d: '8 semanas' },
  { id: 'python-ia', t: 'Python para IA', s: 'La base para programar con datos', k: 'py', lv: 'Inicial', d: '4 semanas' },
  { id: 'etica-ia', t: 'Ética y gobierno de IA', s: 'Uso responsable en organizaciones', k: 'et', lv: 'Inicial', d: '4 semanas' }
];

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = (c) => `${pages}curso-${c.id}.html`;

const card = (c, i) => `<article class="card" data-aos="fade-up" data-aos-delay="${(i % 4) * 100}">
<h3>${esc(c.t)}</h3><p class="sub">${esc(c.s)}</p>
<svg class="il" viewBox="0 0 240 150" aria-hidden="true">${il[c.k]}</svg>
<div class="meta"><span>${esc(c.lv)}</span>${c.tag ? `<span class="ai">${esc(c.tag)}</span>` : ''}</div>
<div class="foot"><b>${esc(c.d)}</b><a class="ico" href="${link(c)}" aria-label="Ver curso ${esc(c.t)}">${arrow}</a></div>
</article>`;

const feature = `<article class="feature" data-aos="fade-left" data-aos-delay="400">
<svg class="rings" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#fff"><circle cx="100" cy="100" r="40"/><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="98"/></g></svg>
<h3>Rutas cortas.<br>Carreras<br>largas.</h3>
<p>Combina cursos en una ruta de especialización y obtén un certificado por cada proyecto aprobado.</p>
<a class="ico" href="${pages}cursos.html" aria-label="Ver todos los cursos">${arrow}</a>
</article>`;

/* Inicio: cuatro cursos destacados + tarjeta de rutas */
const home = document.getElementById('grid');
if (home) home.innerHTML = courses.slice(0, 4).map(card).join('') + feature;

/* Catálogo con filtro por nivel */
const cat = document.getElementById('catalog');
if (cat) {
  const filters = document.getElementById('filters');
  const draw = (lv) => {
    const list = lv === 'Todos' ? courses : courses.filter((c) => c.lv === lv);
    cat.innerHTML = list.map(card).join('');
    filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lv === lv)));
    if (window.AOS && document.documentElement.classList.contains('aos-on')) AOS.refreshHard();
  };
  filters.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) draw(b.dataset.lv); });
  draw('Todos');
}

/* Página de curso: cursos relacionados */
const more = document.getElementById('more');
if (more) {
  const id = body.dataset.course;
  more.innerHTML = courses.filter((x) => x.id !== id).slice(0, 3).map(card).join('');
}

/* Proceso (inicio y metodología) */
const steps = document.getElementById('steps');
if (steps) {
  const list = [
    ['Explora', 'Diagnóstico de nivel y elección de ruta.'],
    ['Practica', 'Laboratorios guiados con datos reales.'],
    ['Construye', 'Un proyecto propio revisado por mentores.'],
    ['Certifica', 'Portafolio y certificado verificable.']
  ];
  steps.innerHTML = list.map((s, i) => `<div class="step" data-aos="fade-up" data-aos-delay="${i * 120}">
<div class="top"><span class="n">0${i + 1}</span><i></i></div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
}

/* Selector de curso del formulario de contacto */
const sel = document.getElementById('interes');
if (sel) {
  sel.insertAdjacentHTML('beforeend', courses.map((c) => `<option value="${c.id}">${esc(c.t)}</option>`).join(''));
  const want = location.hash.slice(1);
  if (want === 'empresa' || courses.some((c) => c.id === want)) sel.value = want;
}

/* Formulario de contacto: no hay servidor, se confirma en pantalla */
const form = document.getElementById('form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const name = form.querySelector('#nombre').value.trim().split(' ')[0];
    const ok = document.getElementById('ok');
    ok.textContent = `Gracias, ${name}. Este formulario es una demostración: conecta aquí tu servicio de correo o CRM para recibir la solicitud.`;
    ok.hidden = false;
    form.reset();
  });
}

/* Enlace activo del menú */
const here = body.dataset.page;
document.querySelectorAll('.links a').forEach((a) => { if (a.dataset.page === here) a.setAttribute('aria-current', 'page'); });

/* AOS: solo si cargó y la persona no pidió reducir el movimiento */
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.AOS && !still) {
  document.documentElement.classList.add('aos-on');
  AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
}
}
