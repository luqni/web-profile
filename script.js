/**
 * Muhammad Luqni Baehaqi — web profile
 * Logic: i18n (EN/ID), theme, mobile menu, reveals, tagline word reveal, active nav.
 */

const translations = {
    en: {
        title: 'Muhammad Luqni Baehaqi | Software engineer and AI architect',
        description: 'Muhammad Luqni Baehaqi is a software engineer and AI architect. He builds distributed backends, edge AI models, and autonomous agent workflows. Creator of Loker Merah Putih, FastingMate, Qanaah, and Quran Mind Map.',
        skip: 'Skip to content',
        nav_skills: 'Skills',
        nav_projects: 'Projects',
        nav_contact: 'Contact',
        hero_status: 'Open for collaboration',
        h1_l1: 'Resilient systems',
        h1_l2: 'and autonomous AI,',
        h1_l3: 'built to ship.',
        hero_sub: "I'm Luqni, a software engineer who designs distributed backends, edge AI models, and autonomous agent workflows that keep running in production.",
        cta_projects: 'See my projects',
        cta_email: 'Email me',
        cloud_role: 'Software engineer and AI architect',
        mini_edge: 'Edge AI',
        mini_backend: 'Backend',
        mini_agents: 'Agents',
        proof_1: 'Platforms live in production',
        proof_2: 'Edge language model that runs on a standard CPU',
        proof_3: 'Automated health checks on iClean Plus',
        skills_tag: 'Skills',
        skills_title: 'Four areas I work in',
        skills_sub: 'The tools and patterns behind the systems below.',
        cat_backend: 'Backend and distributed systems',
        cat_ai: 'Edge AI and autonomous agents',
        cat_web: 'Web and progressive apps',
        cat_devops: 'DevOps and cloud',
        tagline: 'I build software that runs where it matters: on a server, on a phone, or on a CPU with less than 1 GB of RAM.',
        projects_tag: 'Projects',
        projects_title: 'Selected projects',
        projects_sub: 'Live products, open models, and open source tools.',
        live: 'Live',
        open: 'Open',
        open_app: 'Open app',
        open_hf: 'View on Hugging Face',
        open_gh: 'View on GitHub',
        loker_badge: 'AI agent crawler',
        loker_desc: 'A job aggregator where autonomous Hermes agents crawl, normalize, and sync listings from many channels.',
        fm_badge: 'Progressive web app',
        fm_desc: 'A progressive web app that helps Muslim women track Ramadan fasting debts (qadha), plan make up days, and calculate fidyah.',
        qn_badge: 'Open source finance',
        qn_desc: 'An open source family budgeting app that keeps expense tracking simple and your data private.',
        qm_badge: 'Cognitive mapping',
        qm_desc: 'A visual map of the themes of the Quran, built as structured roadmaps for students and academics.',
        ak_badge: 'Edge AI model',
        ak_desc: 'A compact Indonesian language model quantized to GGUF Q4_K_M at 762 MB. It runs on a standard CPU with under 1 GB of RAM and needs no GPU.',
        br_badge: 'Open source tool',
        br_desc: 'A remote control for the Google Antigravity CLI over Telegram, with inline approval buttons, a dry run plan mode, and a 180 second fail secure timeout.',
        cta_title: 'Have a system to build?',
        cta_sub: 'From high traffic backends to autonomous AI workflows, tell me what you are building.',
        cta_linkedin: 'Connect on LinkedIn',
        cta_mail: 'Send an email',
        footer_copy: '© 2026 Muhammad Luqni Baehaqi. All rights reserved.'
    },
    id: {
        title: 'Muhammad Luqni Baehaqi | Software engineer dan arsitek AI',
        description: 'Muhammad Luqni Baehaqi adalah software engineer dan arsitek AI. Membangun backend terdistribusi, model AI edge, dan alur kerja agen otonom. Pembuat Loker Merah Putih, FastingMate, Qanaah, dan Quran Mind Map.',
        skip: 'Lompat ke konten',
        nav_skills: 'Keahlian',
        nav_projects: 'Proyek',
        nav_contact: 'Kontak',
        hero_status: 'Terbuka untuk kolaborasi',
        h1_l1: 'Sistem yang tangguh',
        h1_l2: 'dan AI otonom,',
        h1_l3: 'siap dipakai.',
        hero_sub: 'Saya Luqni, software engineer yang merancang backend terdistribusi, model AI edge, dan alur kerja agen otonom yang tetap andal di produksi.',
        cta_projects: 'Lihat proyek saya',
        cta_email: 'Kirim email',
        cloud_role: 'Software engineer dan arsitek AI',
        mini_edge: 'AI edge',
        mini_backend: 'Backend',
        mini_agents: 'Agen',
        proof_1: 'Platform aktif di produksi',
        proof_2: 'Model bahasa edge yang berjalan di CPU standar',
        proof_3: 'Pemeriksaan kesehatan otomatis di iClean Plus',
        skills_tag: 'Keahlian',
        skills_title: 'Empat bidang yang saya kerjakan',
        skills_sub: 'Teknologi dan pola di balik sistem yang ditampilkan di bawah.',
        cat_backend: 'Backend dan sistem terdistribusi',
        cat_ai: 'AI edge dan agen otonom',
        cat_web: 'Web dan aplikasi progresif',
        cat_devops: 'DevOps dan cloud',
        tagline: 'Saya membangun software yang berjalan di tempat yang penting: di server, di ponsel, atau di CPU dengan RAM kurang dari 1 GB.',
        projects_tag: 'Proyek',
        projects_title: 'Proyek pilihan',
        projects_sub: 'Produk yang sudah live, model terbuka, dan alat open source.',
        live: 'Aktif',
        open: 'Terbuka',
        open_app: 'Buka aplikasi',
        open_hf: 'Lihat di Hugging Face',
        open_gh: 'Lihat di GitHub',
        loker_badge: 'Crawler agen AI',
        loker_desc: 'Agregator lowongan kerja tempat agen Hermes otonom mengumpulkan, menormalisasi, dan menyinkronkan lowongan dari banyak kanal.',
        fm_badge: 'Aplikasi web progresif',
        fm_desc: 'Aplikasi web progresif untuk membantu muslimah mencatat hutang puasa Ramadhan (qadha), menjadwalkan hari pengganti, dan menghitung fidyah.',
        qn_badge: 'Keuangan open source',
        qn_desc: 'Aplikasi anggaran keluarga open source yang membuat pencatatan pengeluaran tetap sederhana dan data Anda tetap privat.',
        qm_badge: 'Pemetaan kognitif',
        qm_desc: 'Peta visual tema Al-Qur\'an yang disusun sebagai peta jalan terstruktur untuk pelajar dan akademisi.',
        ak_badge: 'Model AI edge',
        ak_desc: 'Model bahasa Indonesia ringkas yang dikuantisasi ke GGUF Q4_K_M sebesar 762 MB. Berjalan di CPU standar dengan RAM di bawah 1 GB tanpa GPU.',
        br_badge: 'Alat open source',
        br_desc: 'Kendali jarak jauh untuk CLI Google Antigravity lewat Telegram, dengan tombol persetujuan inline, mode rencana dry run, dan timeout aman 180 detik.',
        cta_title: 'Punya sistem yang ingin dibangun?',
        cta_sub: 'Dari backend berlalu lintas tinggi sampai alur kerja AI otonom, ceritakan apa yang sedang Anda bangun.',
        cta_linkedin: 'Terhubung di LinkedIn',
        cta_mail: 'Kirim email',
        footer_copy: '© 2026 Muhammad Luqni Baehaqi. Seluruh hak cipta dilindungi.'
    }
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let wordObserver = null;

/* ───────── i18n ───────── */
function updateContent(lang) {
    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const value = dict[el.getAttribute('data-i18n')];
        if (!value) return;
        if (el.tagName === 'META') {
            el.setAttribute('content', value);
        } else {
            el.textContent = value;
        }
    });

    document.documentElement.lang = lang;

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.textContent = lang === 'en' ? 'ID' : 'EN';
        langBtn.setAttribute('aria-label', lang === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English');
    }

    initTagline();
}

function toggleLanguage() {
    const current = localStorage.getItem('language') || 'en';
    const next = current === 'en' ? 'id' : 'en';
    localStorage.setItem('language', next);
    updateContent(next);
}

/* ───────── theme ───────── */
function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#1F1F1F' : '#E6EFFB');
}

/* ───────── mobile menu ───────── */
function setMenu(open) {
    const toggle = document.getElementById('menu-toggle');
    const panel = document.getElementById('mobile-menu');
    document.body.classList.toggle('menu-open', open);
    if (toggle) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (panel) panel.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
}

function initMenu() {
    const toggle = document.getElementById('menu-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    document.querySelectorAll('.mobile-link').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
            setMenu(false);
            toggle.focus();
        }
    });
    window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
        if (e.matches) setMenu(false);
    });
}

/* ───────── scroll reveal (once) ───────── */
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('in', 'settled'));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.classList.add('in');
            observer.unobserve(el);
            // after the entrance, hand transforms back to hover states
            setTimeout(() => el.classList.add('settled'), 1100);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => observer.observe(el));
}

/* ───────── tagline: words light up one by one ───────── */
function initTagline() {
    const el = document.getElementById('tagline');
    if (!el) return;

    if (wordObserver) wordObserver.disconnect();

    const text = el.textContent.trim();
    el.textContent = '';
    text.split(/\s+/).forEach((word, i, arr) => {
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = word;
        el.appendChild(span);
        if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
    });

    const words = el.querySelectorAll('.w');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        words.forEach((w) => w.classList.add('on'));
        return;
    }

    // a word turns on once it passes the trigger line (65% down the viewport)
    wordObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('on');
            wordObserver.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -35% 0px', threshold: 0 });
    words.forEach((w) => wordObserver.observe(w));
}

/* ───────── current section in nav ───────── */
function initActiveNav() {
    const links = document.querySelectorAll('.nav-link[data-section]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    links.forEach((link) => {
        const section = document.getElementById(link.dataset.section);
        if (section) map.set(section, link);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const link = map.get(entry.target);
            if (!link) return;
            if (entry.isIntersecting) {
                links.forEach((l) => l.removeAttribute('aria-current'));
                link.setAttribute('aria-current', 'true');
            } else if (link.getAttribute('aria-current') === 'true') {
                link.removeAttribute('aria-current');
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

    map.forEach((_, section) => observer.observe(section));
}

/* ───────── init ───────── */
function init() {
    initScrollReveal();
    initMenu();
    initActiveNav();

    const themeBtn = document.getElementById('theme-toggle');
    const langBtn = document.getElementById('lang-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    if (langBtn) langBtn.addEventListener('click', toggleLanguage);

    updateContent(localStorage.getItem('language') || 'en');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
