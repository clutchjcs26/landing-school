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
        "nav.method": "Jornada",
        "nav.enroll": "Inscrição",
        "header.cta": "Garantir Vaga ↗",
        "header.ctaMobile": "Reservar Vaga no WhatsApp",
        "hero.status": "Admissões 2026 · Luanda & Online Ao Vivo",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Formação prática</span></span><span class="mask-line"><span class="mask-inner"><em>que acelera carreiras.</em></span></span>',
        "hero.lead": "Turmas reduzidas de 14 alunos, projetos reais publicados em portfólio e mentoria direta de profissionais no mercado.",
        "hero.ctaPrimary": "Explorar Programas →",
        "hero.ctaSecondary": "Garantir Vaga",
        "bento.tracks": "PRÓXIMAS TURMAS",
        "bento.campus": "INGOMBOTA · LABORATÓRIO PRÁTICO",
        "bento.outcomes": "RESULTADOS",
        "stat.m1": "Taxa de conclusão",
        "stat.m2": "Máx. alunos por turma",
        "stat.m3": "Ex-alunos certificados",
        "courses.eyebrow": "Catálogo 2026 · Inscrições Abertas",
        "courses.title": "Programas desenhados<br><em>para resultados rápidos.</em>",
        "filter.all": "Todos (04)",
        "filter.tech": "Tech & Design",
        "filter.career": "Gestão & Idiomas",
        "method.eyebrow": "Jornada do Aluno",
        "method.title": "Da primeira aula ao<br><em>portfólio publicado.</em>",
        "method.lead": "Cada semana combina prática guiada, revisão crítica de mentores e entregas reais prontas a mostrar a empresas.",
        "method.s1.k": "SEMANAS 1–2 · FUNDAÇÃO",
        "method.s1.t": "Aprender a construir",
        "method.s1.d": "80% das aulas são mão na massa: código, dashboards executivos, interfaces Figma e simulações reais de reuniões em inglês.",
        "method.s2.k": "SEMANAS 3–6 · MENTORIA",
        "method.s2.t": "Revisão semanal ao vivo",
        "method.s2.d": "Cada projeto recebe feedback individual de profissionais ativos no mercado angolano e internacional.",
        "method.s3.k": "PROJETO FINAL · LANÇAMENTO",
        "method.s3.t": "Portfólio + Certificado",
        "method.s3.d": "Terminas o programa com peças publicadas e certificado pronto para apresentar a recrutadores ou clientes.",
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
        pickCta: "Reservar vaga →",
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
        "nav.method": "Journey",
        "nav.enroll": "Enroll",
        "header.cta": "Reserve Seat ↗",
        "header.ctaMobile": "Reserve Seat on WhatsApp",
        "hero.status": "2026 Admissions · Luanda & Live Online",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Hands-on training</span></span><span class="mask-line"><span class="mask-inner"><em>built for careers.</em></span></span>',
        "hero.lead": "Small 14-seat cohorts, published portfolio projects, and live critiques from active industry practitioners.",
        "hero.ctaPrimary": "Explore Programs →",
        "hero.ctaSecondary": "Reserve Seat",
        "bento.tracks": "UPCOMING COHORTS",
        "bento.campus": "INGOMBOTA · PRACTICAL STUDIO",
        "bento.outcomes": "OUTCOMES",
        "stat.m1": "Completion rate",
        "stat.m2": "Max seats per cohort",
        "stat.m3": "Certified alumni",
        "courses.eyebrow": "2026 Catalog · Admissions Open",
        "courses.title": "Programs engineered<br><em>for measurable growth.</em>",
        "filter.all": "All (04)",
        "filter.tech": "Tech & Design",
        "filter.career": "Business & Languages",
        "method.eyebrow": "Learning Journey",
        "method.title": "From day one to a<br><em>published portfolio.</em>",
        "method.lead": "Every week pairs guided builds, mentor reviews, and real deliverables ready for employers or international clients.",
        "method.s1.k": "WEEKS 1–2 · FOUNDATIONS",
        "method.s1.t": "Learn by building",
        "method.s1.d": "80% of every session is practical: live code, executive spreadsheets, Figma prototypes, and real business communication.",
        "method.s2.k": "WEEKS 3–6 · MENTORSHIP",
        "method.s2.t": "Weekly live critiques",
        "method.s2.d": "Every assignment receives direct feedback from practitioners active across Angola and global teams.",
        "method.s3.k": "CAPSTONE · LAUNCH",
        "method.s3.t": "Portfolio + Certificate",
        "method.s3.d": "Graduate with published work and a verified certificate ready to showcase to recruiters.",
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
        pickCta: "Reserve seat →",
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
    { id: "web", num: "01", cat: "tech", priceAoa: 55000, img: "assets/hero-school.jpg", pt: { badge: "Próxima turma", dur: "8 semanas", title: "Desenvolvimento Web Moderno", desc: "HTML5, CSS3, JavaScript e publicação de portfólio real do zero." }, en: { badge: "Next cohort", dur: "8 weeks", title: "Modern Web Development", desc: "HTML5, CSS3, JavaScript, and launching your real portfolio from scratch." } },
    { id: "excel", num: "02", cat: "career", priceAoa: 38000, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=82", pt: { badge: "Mais procurado", dur: "5 semanas", title: "Excel Pro & Dashboards", desc: "Domina relatórios executivos, gráficos dinâmicos e automação prática." }, en: { badge: "Most popular", dur: "5 weeks", title: "Excel Pro & Dashboards", desc: "Master executive reporting, dynamic charts, and practical automation." } },
    { id: "english", num: "03", cat: "career", priceAoa: 35000, img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1000&q=82", pt: { badge: "Carreira global", dur: "10 semanas", title: "Inglês Executivo", desc: "Fala com confiança em reuniões, entrevistas e negociações internacionais." }, en: { badge: "Global career", dur: "10 weeks", title: "Business English", desc: "Speak confidently in meetings, interviews, and global client calls." } },
    { id: "ui", num: "04", cat: "tech", priceAoa: 48000, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=82", pt: { badge: "Design digital", dur: "6 semanas", title: "Design UI/UX com Figma", desc: "Cria interfaces modernas e protótipos interativos prontos para clientes." }, en: { badge: "Digital design", dur: "6 weeks", title: "UI/UX Design with Figma", desc: "Craft modern interfaces and interactive prototypes ready for real clients." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let activeCourseId = "web";
let currentFilter = "all";
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }

const bentoTracksEl = document.getElementById("bento-track-list");
const coursesGridEl = document.getElementById("courses-grid");
const courseSelectEl = document.getElementById("s-course");
const selectedCourseDisplay = document.getElementById("selected-course-display");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;

function renderBentoTracks() {
    bentoTracksEl.innerHTML = COURSES.map((c) => `
        <button type="button" class="bt-btn" data-pick="${c.id}">
            <strong>${c[currentLang].title}</strong>
            <span>${formatPrice(c.priceAoa)}</span>
        </button>
    `).join("");
    bentoTracksEl.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => syncSelectedCourse(b.dataset.pick, true)));
}

function syncSelectedCourse(id, scrollToForm = false) {
    activeCourseId = id;
    courseSelectEl.value = id;
    const c = COURSES.find((x) => x.id === id) || COURSES[0];
    selectedCourseDisplay.textContent = `${c[currentLang].title} · ${formatPrice(c.priceAoa)}`;
    renderBentoTracks();
    renderCourses();
    if (scrollToForm) {
        revealTargetSection("#inscricao");
        document.getElementById("inscricao").scrollIntoView({ behavior: "smooth" });
    }
}
courseSelectEl.addEventListener("change", () => syncSelectedCourse(courseSelectEl.value, false));

function renderCourses() {
    const dict = TRANSLATIONS[currentLang];
    coursesGridEl.innerHTML = COURSES.map((c) => {
        const hidden = currentFilter !== "all" && c.cat !== currentFilter;
        return `
            <article class="course-card${hidden ? " is-hidden" : ""}${c.id === activeCourseId ? " is-active" : ""}" data-id="${c.id}">
                <div class="cc-media">
                    <img src="${c.img}" alt="${c[currentLang].title}" loading="lazy">
                    <span class="cc-badge">${c[currentLang].badge}</span>
                </div>
                <div class="cc-body">
                    <div class="cc-meta"><span>${c.num}</span><span>${c[currentLang].dur}</span></div>
                    <h3>${c[currentLang].title}</h3>
                    <p>${c[currentLang].desc}</p>
                    <div class="cc-foot">
                        <strong class="cc-price">${formatPrice(c.priceAoa)}</strong>
                        <button type="button" class="cc-pick-btn" data-course-pick="${c.id}">${dict.pickCta}</button>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    coursesGridEl.querySelectorAll("[data-course-pick]").forEach((b) => b.addEventListener("click", () => syncSelectedCourse(b.dataset.coursePick, true)));
    if (finePointer) {
        coursesGridEl.querySelectorAll(".course-card").forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const r = card.getBoundingClientRect();
                const rx = ((e.clientY - r.top) / r.height - 0.5) * -4.5;
                const ry = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
                card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener("mouseleave", () => { card.style.transform = ""; });
        });
    }
}

document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        currentFilter = tab.dataset.filter;
        document.querySelectorAll(".filter-tab").forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-pressed", String(t === tab)); });
        renderCourses();
        if (window.gsap && !reducedMotion) {
            gsap.fromTo(".course-card:not(.is-hidden)", { y: 10, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.26, stagger: 0.04, ease: "power2.out", overwrite: "auto" });
        }
    });
});

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; syncSelectedCourse(activeCourseId, false); }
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
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 1.02;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => { if (el.getBoundingClientRect().top + window.scrollY <= limitY || t.contains(el)) el.classList.add("is-visible"); });
    }
    setTimeout(revealInView, 150);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        closeDrawer();
        if (href && href.startsWith("#")) {
            e.preventDefault();
            revealTargetSection(href);
            const target = document.querySelector(href);
            if (target) { history.replaceState(null, "", href); requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" })); }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });
window.addEventListener("resize", () => { if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);

/* GSAP + ScrollTrigger Vertical Timeline & Counters */
(function initHorizonteMotion() {
    if (reducedMotion || !window.gsap) {
        const rail = document.getElementById("timeline-rail-fill");
        if (rail) rail.style.height = "100%";
        return;
    }
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (window.Lenis && finePointer) {
        lenis = new Lenis({ duration: 1.0, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hasAttribute("data-drawer-close")) return;
        a.addEventListener("click", (e) => {
            const hash = a.getAttribute("href");
            if (hash === "#top" || hash === "#hero") {
                e.preventDefault();
                if (lenis) {
                    lenis.scrollTo(0, { duration: 0.75, force: true });
                    setTimeout(() => { if (window.scrollY > 60) window.scrollTo(0, 0); }, 850);
                } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
                history.replaceState(null, "", "#hero");
                return;
            }
            const target = hash && hash !== "#" ? document.querySelector(hash) : null;
            if (target) {
                revealTargetSection(hash);
                if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -64, duration: 0.85 }); history.replaceState(null, "", hash); }
            }
        });
    });

    const railFill = document.getElementById("timeline-rail-fill");
    if (railFill) {
        gsap.to(railFill, {
            height: "100%",
            ease: "none",
            scrollTrigger: { trigger: ".timeline-track-wrap", start: "top 78%", end: "bottom 62%", scrub: 0.6 },
        });
    }

    document.querySelectorAll("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count) || 0;
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const useSep = el.dataset.format === "sep";
        const obj = { n: 0 };
        ScrollTrigger.create({
            trigger: el,
            start: "top 95%",
            once: true,
            onEnter: () => gsap.to(obj, {
                n: end,
                duration: 1.15,
                ease: "power2.out",
                onUpdate: () => {
                    const rounded = Math.round(obj.n);
                    el.textContent = `${prefix}${useSep ? rounded.toLocaleString("pt-PT") : rounded}${suffix}`;
                },
            }),
        });
    });
})();
