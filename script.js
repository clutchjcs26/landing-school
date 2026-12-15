const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.max(10, Math.round(v)).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.max(10, Math.round(v)).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.max(50, Math.round(v)).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Academia Horizonte — Formação Prática · Luanda",
        "brand.sub": "Academia Digital · Luanda",
        "nav.courses": "Programas",
        "nav.method": "Método",
        "nav.enroll": "Inscrição",
        "header.cta": "Garantir Vaga ↗",
        "header.ctaMobile": "Reservar Vaga no WhatsApp",
        "hero.status": "Turmas Presenciais em Luanda & Online Ao Vivo",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Formação prática</span></span><span class="mask-line"><span class="mask-inner"><em>que transforma</em></span></span><span class="mask-line"><span class="mask-inner">talento em carreira.</span></span>',
        "hero.lead": "Turmas reduzidas de 14 alunos, mentoria com projetos reais e certificado reconhecido — da primeira aula ao portfólio pronto para o mercado.",
        "hero.ctaPrimary": "Garantir Vaga",
        "hero.ctaSecondary": "Explorar Programas",
        "hero.scroll": "Scroll para explorar",
        "stage.pick": "Reservar turma",
        "stage.t0": "Web Dev",
        "stage.t1": "Excel Pro",
        "stage.t2": "Inglês",
        "stage.t3": "UI/UX",
        "marquee.text": "<span>TURMAS MÁX. 14 ALUNOS</span><i>✦</i><span>PROJETOS REAIS DE PORTFÓLIO</span><i>✦</i><span>MENTORES NO MERCADO</span><i>✦</i><span>PRESENCIAL EM LUANDA &amp; ONLINE</span><i>✦</i>",
        "courses.eyebrow": "Catálogo 2026 · Inscrições Abertas",
        "courses.title": "Programas desenhados<br><em>para resultados rápidos.</em>",
        "filter.all": "Todos",
        "filter.tech": "Tech & Design",
        "filter.career": "Gestão & Idiomas",
        "stat.m1": "Conclusão",
        "stat.m2": "Max. por turma",
        "stat.m3": "Ex-alunos",
        "manifesto.lines": '<span>MENOS TEORIA.</span><span class="serif-line">Projetos reais.</span><span>CARREIRA GLOBAL.</span>',
        "method.s1.t": "Aprender a construir",
        "method.s1.d": "80% das aulas são mão na massa: código, folhas de cálculo reais, interfaces Figma e simulações de reuniões em inglês.",
        "method.s2.t": "Revisão semanal ao vivo",
        "method.s2.d": "Cada projeto recebe feedback individual de profissionais ativos no mercado angolano e internacional.",
        "method.s3.t": "Portfólio + Certificado",
        "method.s3.d": "Terminas o curso com peças publicadas para apresentar a recrutadores, clientes ou empresas.",
        "enroll.eyebrow": "Pré-Inscrição · WhatsApp",
        "enroll.title": "Garante o teu lugar <em>na próxima turma.</em>",
        "enroll.lead": "Vagas limitadas a 14 participantes por edição. Envia os teus dados para receberes o plano de estudos e reservar vaga no WhatsApp.",
        "enroll.selectedLabel": "PROGRAMA SELECIONADO",
        "form.kicker": "CANDIDATURA RÁPIDA",
        "form.heading": "Os teus dados",
        "form.nameLabel": "Nome completo",
        "form.namePlaceholder": "Ex.: João Pedro Lopes",
        "form.courseLabel": "Programa",
        "opt.web": "Desenvolvimento Web Moderno",
        "opt.excel": "Excel Pro & Dashboards",
        "opt.english": "Inglês Executivo",
        "opt.ui": "Design UI/UX com Figma",
        "form.modeLabel": "Formato",
        "form.inPerson": "Presencial (Luanda)",
        "form.online": "Online Ao Vivo",
        "form.shiftLabel": "Turno",
        "form.evening": "Pós-Laboral (18h–20h)",
        "form.sat": "Sábados Intensivo",
        "form.submit": "Reservar Vaga no WhatsApp",
        "footer.credit": 'Demo interativa por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        errName: "Indica o teu nome completo para continuar.",
        okWa: "A abrir o WhatsApp com a tua pré-inscrição...",
        waHead: "Olá Academia Horizonte! Quero reservar vaga neste programa:",
        waStudent: "Aluno",
        waCourse: "Programa",
        waMode: "Formato",
        waShift: "Turno",
        waTuition: "Propina",
    },
    en: {
        pageTitle: "Horizonte Academy — Practical Tech & Career Training",
        "brand.sub": "Digital Academy · Luanda",
        "nav.courses": "Programs",
        "nav.method": "Method",
        "nav.enroll": "Enroll",
        "header.cta": "Reserve Seat ↗",
        "header.ctaMobile": "Reserve Seat on WhatsApp",
        "hero.status": "In-Person Cohorts in Luanda & Live Online",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Hands-on training</span></span><span class="mask-line"><span class="mask-inner"><em>built to launch</em></span></span><span class="mask-line"><span class="mask-inner">modern careers.</span></span>',
        "hero.lead": "Small 14-seat cohorts, active industry mentors, and real portfolio projects — taking you from day one to hire-ready work.",
        "hero.ctaPrimary": "Reserve Seat",
        "hero.ctaSecondary": "Explore Programs",
        "hero.scroll": "Scroll to explore",
        "stage.pick": "Select cohort",
        "stage.t0": "Web Dev",
        "stage.t1": "Excel Pro",
        "stage.t2": "English",
        "stage.t3": "UI/UX",
        "marquee.text": "<span>MAX 14 SEATS PER COHORT</span><i>✦</i><span>REAL PORTFOLIO PROJECTS</span><i>✦</i><span>INDUSTRY MENTORS</span><i>✦</i><span>IN-PERSON LUANDA &amp; LIVE ONLINE</span><i>✦</i>",
        "courses.eyebrow": "2026 Catalog · Admissions Open",
        "courses.title": "Programs engineered<br><em>for measurable growth.</em>",
        "filter.all": "All",
        "filter.tech": "Tech & Design",
        "filter.career": "Business & Languages",
        "stat.m1": "Completion",
        "stat.m2": "Max per cohort",
        "stat.m3": "Alumni",
        "manifesto.lines": '<span>LESS THEORY.</span><span class="serif-line">Real deliverables.</span><span>GLOBAL CAREERS.</span>',
        "method.s1.t": "Learn by building",
        "method.s1.d": "80% of every session is practical: live code, executive spreadsheets, Figma prototypes, and real business communication.",
        "method.s2.t": "Weekly live critiques",
        "method.s2.d": "Every assignment receives direct feedback from practitioners active across Angola and global teams.",
        "method.s3.t": "Portfolio + Certificate",
        "method.s3.d": "Graduate with published work ready to showcase to employers, international clients, or promotions.",
        "enroll.eyebrow": "Admissions · WhatsApp",
        "enroll.title": "Secure your seat <em>in the next cohort.</em>",
        "enroll.lead": "Limited to 14 students per cohort. Share your details to receive the full syllabus and lock your seat on WhatsApp.",
        "enroll.selectedLabel": "SELECTED PROGRAM",
        "form.kicker": "FAST APPLICATION",
        "form.heading": "Your details",
        "form.nameLabel": "Full name",
        "form.namePlaceholder": "e.g., Daniel Oliveira",
        "form.courseLabel": "Program",
        "opt.web": "Modern Web Development",
        "opt.excel": "Excel Pro & Dashboards",
        "opt.english": "Business English",
        "opt.ui": "UI/UX Design with Figma",
        "form.modeLabel": "Format",
        "form.inPerson": "In-Person (Luanda)",
        "form.online": "Live Online",
        "form.shiftLabel": "Schedule",
        "form.evening": "Evening (18:00–20:00)",
        "form.sat": "Saturday Intensive",
        "form.submit": "Reserve Seat on WhatsApp",
        "footer.credit": 'Interactive demo by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        errName: "Please enter your full name to continue.",
        okWa: "Opening WhatsApp with your application ready...",
        waHead: "Hi Horizonte Academy! I want to reserve a seat in this program:",
        waStudent: "Student",
        waCourse: "Program",
        waMode: "Format",
        waShift: "Schedule",
        waTuition: "Tuition",
    },
};

const COURSES = [
    { id: "web", num: "01", cat: "tech", word: "CÓDIGO", edge: "#070c1c", center: "#1a387d", accent: "#f5b041", glow: "rgba(245,176,65,0.32)", priceAoa: 55000, img: "assets/hero-school.jpg", pt: { idx: "01 / 04 — TECNOLOGIA", badge: "Próxima turma", dur: "8 semanas", title: "Desenvolvimento Web Moderno", desc: "HTML5, CSS3, JavaScript e publicação de portfólio real do zero." }, en: { idx: "01 / 04 — TECHNOLOGY", badge: "Next cohort", dur: "8 weeks", title: "Modern Web Development", desc: "HTML5, CSS3, JavaScript, and launching your real portfolio from scratch." } },
    { id: "excel", num: "02", cat: "career", word: "DADOS", edge: "#071517", center: "#124b47", accent: "#5eead4", glow: "rgba(94,234,212,0.3)", priceAoa: 38000, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=82", pt: { idx: "02 / 04 — ANÁLISE", badge: "Mais procurado", dur: "5 semanas", title: "Excel Pro & Dashboards", desc: "Domina relatórios executivos, gráficos dinâmicos e automação prática." }, en: { idx: "02 / 04 — ANALYTICS", badge: "Most popular", dur: "5 weeks", title: "Excel Pro & Dashboards", desc: "Master executive reporting, dynamic charts, and practical automation." } },
    { id: "english", num: "03", cat: "career", word: "GLOBAL", edge: "#160e07", center: "#543211", accent: "#fbbf24", glow: "rgba(251,191,36,0.3)", priceAoa: 35000, img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=82", pt: { idx: "03 / 04 — IDIOMAS", badge: "Carreira global", dur: "10 semanas", title: "Inglês Executivo", desc: "Fala com confiança em reuniões, entrevistas e negociações internacionais." }, en: { idx: "03 / 04 — LANGUAGES", badge: "Global career", dur: "10 weeks", title: "Business English", desc: "Speak confidently in meetings, interviews, and global client calls." } },
    { id: "ui", num: "04", cat: "tech", word: "DESIGN", edge: "#110a1e", center: "#3c1e70", accent: "#c4b5fd", glow: "rgba(196,181,253,0.3)", priceAoa: 48000, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=82", pt: { idx: "04 / 04 — PRODUTO", badge: "Design digital", dur: "6 semanas", title: "Design UI/UX com Figma", desc: "Cria interfaces modernas e protótipos interativos prontos para clientes." }, en: { idx: "04 / 04 — PRODUCT", badge: "Digital design", dur: "6 weeks", title: "UI/UX Design with Figma", desc: "Craft modern interfaces and interactive prototypes ready for real clients." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentStage = 0;
let activeCourseId = "web";
let currentFilter = "all";
let slideSlot = "a";
let autoTimer = null;
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }

const rootEl = document.documentElement;
const giantWordEl = document.getElementById("hero-giant-word");
function setUniverse(idx, animate = true) {
    currentStage = idx;
    const c = COURSES[idx];
    const copy = c[currentLang];
    rootEl.style.setProperty("--hero-edge", c.edge);
    rootEl.style.setProperty("--hero-center", c.center);
    rootEl.style.setProperty("--accent", c.accent);
    rootEl.style.setProperty("--accent-glow", c.glow);

    if (animate && giantWordEl.textContent !== c.word) {
        giantWordEl.classList.add("is-switching");
        setTimeout(() => { giantWordEl.textContent = c.word; giantWordEl.classList.remove("is-switching"); }, 180);
    } else { giantWordEl.textContent = c.word; }

    document.getElementById("hero-index").textContent = copy.idx;
    document.getElementById("dossier-badge").textContent = copy.badge;
    document.getElementById("dossier-dur").textContent = copy.dur;
    document.getElementById("dossier-title").textContent = copy.title;
    document.getElementById("dossier-desc").textContent = copy.desc;
    document.getElementById("dossier-price").textContent = formatPrice(c.priceAoa);

    const cur = slideSlot === "a" ? document.getElementById("hero-slide-a") : document.getElementById("hero-slide-b");
    const next = slideSlot === "a" ? document.getElementById("hero-slide-b") : document.getElementById("hero-slide-a");
    if (animate && !cur.src.endsWith(c.img)) {
        next.classList.remove("is-exiting", "is-active");
        next.src = c.img; next.alt = copy.title; next.removeAttribute("aria-hidden");
        void next.offsetWidth;
        cur.classList.remove("is-active"); cur.classList.add("is-exiting"); cur.setAttribute("aria-hidden", "true");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = c.img; cur.alt = copy.title; }

    document.querySelectorAll(".orb-item").forEach((b, i) => { b.classList.toggle("is-active", i === idx); b.setAttribute("aria-selected", String(i === idx)); });
}
function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setUniverse((currentStage + 1) % COURSES.length, true), 5800);
}
document.querySelectorAll(".orb-item").forEach((b) => b.addEventListener("click", () => { setUniverse(Number(b.dataset.stage), true); startAuto(); }));

const courseSelectEl = document.getElementById("s-course");
const selectedCourseDisplay = document.getElementById("selected-course-display");
function syncSelectedCourse(id, scrollToForm = false) {
    activeCourseId = id;
    courseSelectEl.value = id;
    const c = COURSES.find((x) => x.id === id) || COURSES[0];
    selectedCourseDisplay.textContent = `${c[currentLang].title} · ${formatPrice(c.priceAoa)}`;
    updatePreview(c);
    renderCourses();
    if (scrollToForm) {
        document.getElementById("inscricao").scrollIntoView({ behavior: "smooth" });
        revealTargetSection("#inscricao");
    }
}
document.getElementById("dossier-pick").addEventListener("click", () => syncSelectedCourse(COURSES[currentStage].id, true));
courseSelectEl.addEventListener("change", () => syncSelectedCourse(courseSelectEl.value, false));

const ledgerEl = document.getElementById("course-ledger");
const previewFrame = document.getElementById("course-preview-frame");
const previewImg = document.getElementById("course-preview-img");
function updatePreview(c) {
    if (!previewImg.src.endsWith(c.img)) {
        previewFrame.classList.add("is-swapping");
        setTimeout(() => { previewImg.src = c.img; previewImg.alt = c[currentLang].title; previewFrame.classList.remove("is-swapping"); }, 130);
    }
    document.getElementById("course-preview-num").textContent = c.num;
    document.getElementById("course-preview-dur").textContent = c[currentLang].dur;
}
function renderCourses() {
    ledgerEl.innerHTML = COURSES.map((c) => {
        const hidden = currentFilter !== "all" && c.cat !== currentFilter;
        return `
            <button type="button" class="course-row${hidden ? " is-hidden" : ""}${c.id === activeCourseId ? " is-active" : ""}" data-id="${c.id}" data-cursor="INSCREVER">
                <span class="c-num">${c.num}</span>
                <span class="c-main"><h3>${c[currentLang].title}</h3><p>${c[currentLang].desc}</p></span>
                <span class="c-right"><strong class="c-price">${formatPrice(c.priceAoa)}</strong><span class="c-dur">${c[currentLang].dur}</span></span>
            </button>
        `;
    }).join("");
    ledgerEl.querySelectorAll(".course-row").forEach((row) => {
        const c = COURSES.find((x) => x.id === row.dataset.id);
        row.addEventListener("mouseenter", () => updatePreview(c));
        row.addEventListener("click", () => { updatePreview(c); syncSelectedCourse(c.id, true); });
    });
    bindCursorTargets();
}
document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        currentFilter = tab.dataset.filter;
        document.querySelectorAll(".filter-tab").forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-pressed", String(t === tab)); });
        renderCourses();
    });
});

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setUniverse(currentStage, false); syncSelectedCourse(activeCourseId, false); }
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    setUniverse(currentStage, false);
    syncSelectedCourse(activeCourseId, false);
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

const enrollForm = document.getElementById("enroll-form");
const formStatus = document.getElementById("form-status");
enrollForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = enrollForm.elements.name.value.trim();
    formStatus.classList.remove("is-error");
    if (!name) { formStatus.textContent = dict.errName; formStatus.classList.add("is-error"); return; }
    const c = COURSES.find((x) => x.id === enrollForm.elements.course.value) || COURSES[0];
    const msg = `${dict.waHead}\n\n${dict.waStudent}: ${name}\n${dict.waCourse}: ${c[currentLang].title}\n${dict.waMode}: ${enrollForm.elements.mode.value}\n${dict.waShift}: ${enrollForm.elements.shift.value}\n${dict.waTuition}: ${formatPrice(c.priceAoa)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const giantLayer = document.getElementById("hero-giant-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 0.98;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => {
            const elY = el.getBoundingClientRect().top + window.scrollY;
            if (elY <= limitY || t.contains(el)) el.classList.add("is-visible");
        });
    }
    setTimeout(revealInView, 150);
    setTimeout(revealInView, 500);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    if (!reducedMotion && st < window.innerHeight * 1.2) giantLayer.style.transform = `translateY(${st * 0.15}px)`;
    if (!reducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const offset = (el.getBoundingClientRect().top - window.innerHeight * 0.5) * (Number(el.dataset.parallax) || 0.05);
            el.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
    }
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
document.querySelectorAll('a[href^="#"]').forEach((l) => l.addEventListener("click", () => revealTargetSection(l.getAttribute("href"))));
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const visualFrame = document.getElementById("visual-frame");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursorEl.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
    const heroEl = document.getElementById("hero");
    heroEl.addEventListener("mousemove", (e) => { const r = heroEl.getBoundingClientRect(); visualFrame.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px, 0)`; });
    heroEl.addEventListener("mouseleave", () => { visualFrame.style.transform = ""; });
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
}
function bindCursorTargets() {
    if (!finePointer) return;
    document.querySelectorAll("[data-cursor]").forEach((el) => {
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = "1";
        el.addEventListener("mouseenter", () => { cursorLabel.textContent = el.dataset.cursor; cursorEl.classList.add("is-expanded"); });
        el.addEventListener("mouseleave", () => { cursorEl.classList.remove("is-expanded"); cursorLabel.textContent = ""; });
    });
}

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
bindCursorTargets();
startAuto();
