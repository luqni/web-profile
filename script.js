/**
 * Muhammad Luqni Baehaqi — web profile
 * Logic: i18n (EN/ID), theme, mobile menu, reveals, tagline word reveal, active nav.
 */

const translations = {
    en: {
        title: 'Muhammad Luqni Baehaqi | Software engineer and AI architect',
        description: 'Muhammad Luqni Baehaqi is a software engineer and AI architect. He builds distributed backends, edge AI models, and autonomous agent workflows. Creator of Akal Islamic, Akal Tumbuh, FastingMate, Qanaah, and Quran Mind Map.',
        skip: 'Skip to content',
        nav_skills: 'Skills',
        nav_opensource: 'AI & Agents',
        nav_projects: 'Projects',
        nav_contact: 'Contact',
        hero_status: 'Hello from Indonesia',
        h1_l1: 'Resilient systems',
        h1_l2: 'and autonomous AI,',
        h1_l3: 'built to ship.',
        hero_sub: "I'm Luqni, a software engineer who designs distributed backends, edge AI models, and autonomous agent workflows that keep running in production.",
        cta_projects: 'Explore AI & projects',
        cta_collaborate: 'Start a project',
        cloud_role: 'Software engineer and AI architect',
        mini_edge: 'Edge AI',
        mini_backend: 'Backend',
        mini_agents: 'Agents',
        proof_1: 'All-time downloads across 8 open Akal AI models',
        proof_2: 'Open source AI agent systems shipped on GitHub',
        proof_3: 'Production web platforms actively serving users',
        skills_tag: 'Skills',
        skills_title: 'Four areas I work in',
        skills_sub: 'The tools and patterns behind the systems below.',
        cat_backend: 'Backend and distributed systems',
        cat_ai: 'Edge AI and autonomous agents',
        cat_web: 'Web and progressive apps',
        cat_devops: 'DevOps and cloud',
        tagline: 'I build software that runs where it matters: on a server, on a phone, or on a CPU with less than 1 GB of RAM.',
        os_tag: 'Open source AI',
        os_title: 'Open models and agent systems',
        os_sub: 'Proven code and quantized models built in the open, ready to adapt for your team.',
        akal_suite_badge: 'Featured AI ecosystem',
        akal_growing: '10,074+ all-time downloads and growing',
        akal_suite_title: 'Akal Edge AI Model Suite',
        akal_suite_desc: 'A family of compact Indonesian, domain, and microcontroller AI models (from 762 MB GGUF down to 9.3 KB Pure C99), backed by 5 technical research papers (Vol. 1–5) and a 100K Islamic taxonomy. Built to run fast on standard CPUs under 1 GB of RAM—and even Rp35k MCUs—with zero GPU bills.',
        akal_cta_partner: 'Deploy private AI',
        akal_stat_total: 'All-time Hugging Face downloads across 8 open Akal models',
        akal_stat_1b: 'All-time downloads on Akal 1B GGUF alone, climbing daily',
        akal_stat_ram: 'Q4_K_M footprint running on CPU under 1 GB RAM',
        br_badge: 'Agent remote control',
        br_stat: '11 GitHub stars',
        br_desc: 'A remote control for the Google Antigravity CLI over Telegram, with inline approval buttons, a dry run plan mode, and a 180 second fail secure timeout.',
        mcp_badge: 'Zero trust AI firewall',
        mcp_desc: 'Managed Model Context Protocol gateway sitting between LLM agents and databases, enforcing read only SQL, table whitelists, PII masking, and audit logs.',
        mc_badge: 'Multi agent pipeline',
        mc_desc: 'Autonomous software engineering team over Telegram where Researcher, Developer, and QA agents coordinate specs, modular code, and security audits with persistent memory.',
        hk_badge: 'Agentic security',
        hk_desc: 'Automated red team penetration testing workflow powered by CrewAI and Gemini agents for port reconnaissance, XSS and SQLi surface analysis, and markdown reporting.',
        hc_badge: 'Autonomous crawler',
        hc_desc: 'Headless Hermes agent pipeline that crawls, normalizes, and deduplicates Indonesian job listings across channels in production.',
        er_badge: 'Local CPU RAG',
        er_stat: '1,137+ downloads',
        er_desc: 'Paired GGUF embedding and cross encoder reranker models for private semantic search and document retrieval on standard CPUs with zero external API calls.',
        projects_tag: 'Production',
        projects_title: 'Live platforms in the wild',
        projects_sub: 'Consumer and community web applications running reliably in production.',
        live: 'Live',
        open: 'Open',
        open_app: 'Open app',
        open_hf: 'View on Hugging Face',
        open_gh: 'View on GitHub',
        akal_islamic_badge: 'Edge Islamic AI',
        akal_islamic_desc: 'An Indonesian fiqih and Islamic heritage assistant powered by local Akal-Islamic-1B with Maktabah Syamilah RAG and verified classical book citations.',
        tumbuh_badge: 'Private family AI',
        tumbuh_desc: 'A private family nutrition and child growth tracker powered by local Akal-1B, deterministic TKPI meal parsing, and WHO/KMS Z-Score curves.',
        fm_badge: 'Progressive web app',
        fm_desc: 'A progressive web app that helps Muslim women track Ramadan fasting debts (qadha), plan make up days, and calculate fidyah.',
        qn_badge: 'Open source finance',
        qn_desc: 'An open source family budgeting app that keeps expense tracking simple and your data private.',
        qm_badge: 'Cognitive mapping',
        qm_desc: 'A visual map of the themes of the Quran, built as structured roadmaps for students and academics.',
        cta_title: 'Have an AI or backend project in mind?',
        cta_sub: 'I partner with founders and engineering teams to ship custom AI agents, private edge models, MCP gateways, and scalable backends.',
        cta_scope_1: 'Custom AI agents and automation',
        cta_scope_2: 'Private on premise edge AI',
        cta_scope_3: 'Full stack backend systems',
        cta_linkedin: 'Connect on LinkedIn',
        cta_mail: 'Start a project via email',
        footer_copy: '© 2026 Muhammad Luqni Baehaqi. All rights reserved.',
        chat_fab: 'Ask about Luqni',
        chat_title: 'Luqni\'s AI Assistant',
        chat_sub: 'Powered by Akal-1B • Online',
        chat_welcome: 'Hi! I\'m Luqni\'s AI assistant. Ask me about his skills, experience, Akal LM models, live projects, or B2B collaboration.',
        chat_q1: 'Skills?',
        chat_q2: 'Akal Models?',
        chat_q3: 'Projects & Research?',
        chat_q4: 'Collaborate?',
        chat_placeholder: 'Ask anything about Luqni...'
    },
    id: {
        title: 'Muhammad Luqni Baehaqi | Software engineer dan arsitek AI',
        description: 'Muhammad Luqni Baehaqi adalah software engineer dan arsitek AI. Membangun backend terdistribusi, model AI edge, dan alur kerja agen otonom. Pembuat Akal Islamic, Akal Tumbuh, FastingMate, Qanaah, dan Quran Mind Map.',
        skip: 'Lompat ke konten',
        nav_skills: 'Keahlian',
        nav_opensource: 'AI & Agen',
        nav_projects: 'Proyek',
        nav_contact: 'Kontak',
        hero_status: 'Salam dari Indonesia',
        h1_l1: 'Sistem yang tangguh',
        h1_l2: 'dan AI otonom,',
        h1_l3: 'siap dipakai.',
        hero_sub: 'Saya Luqni, software engineer yang merancang backend terdistribusi, model AI edge, dan alur kerja agen otonom yang tetap andal di produksi.',
        cta_projects: 'Lihat AI & proyek',
        cta_collaborate: 'Ajukan proyek',
        cloud_role: 'Software engineer dan arsitek AI',
        mini_edge: 'AI edge',
        mini_backend: 'Backend',
        mini_agents: 'Agen',
        proof_1: 'Total unduhan sepanjang waktu di 8 model AI terbuka Akal',
        proof_2: 'Sistem agen AI open source yang dirilis di GitHub',
        proof_3: 'Platform web produksi yang aktif melayani pengguna',
        skills_tag: 'Keahlian',
        skills_title: 'Empat bidang yang saya kerjakan',
        skills_sub: 'Teknologi dan pola di balik sistem yang ditampilkan di bawah.',
        cat_backend: 'Backend dan sistem terdistribusi',
        cat_ai: 'AI edge dan agen otonom',
        cat_web: 'Web dan aplikasi progresif',
        cat_devops: 'DevOps dan cloud',
        tagline: 'Saya membangun software yang berjalan di tempat yang penting: di server, di ponsel, atau di CPU dengan RAM kurang dari 1 GB.',
        os_tag: 'AI open source',
        os_title: 'Model terbuka dan sistem agen AI',
        os_sub: 'Kode teruji dan model terkuantisasi yang dibangun terbuka, siap diadaptasi untuk tim Anda.',
        akal_suite_badge: 'Ekosistem AI unggulan',
        akal_growing: '10.074+ unduhan sepanjang waktu dan terus bertambah',
        akal_suite_title: 'Akal Edge AI Model Suite',
        akal_suite_desc: 'Kumpulan model AI bahasa Indonesia, domain khusus, hingga mikrokontroler (dari 762 MB GGUF sampai 9,3 KB Pure C99), didukung 5 makalah riset teknis (Vol. 1–5) serta taksonomi Islami 100K. Berjalan cepat di CPU standar di bawah 1 GB RAM—hingga MCU Rp35 ribuan—tanpa biaya GPU.',
        akal_cta_partner: 'Pasang AI privat',
        akal_stat_total: 'Total unduhan sepanjang waktu di 8 model terbuka Akal',
        akal_stat_1b: 'Total unduhan sepanjang waktu pada Akal 1B GGUF saja',
        akal_stat_ram: 'Ukuran Q4_K_M yang berjalan di CPU dengan RAM di bawah 1 GB',
        br_badge: 'Kendali agen AI',
        br_stat: '11 bintang GitHub',
        br_desc: 'Kendali jarak jauh untuk CLI Google Antigravity lewat Telegram dengan tombol persetujuan inline, mode rencana dry run, dan timeout aman 180 detik.',
        mcp_badge: 'Firewall data AI',
        mcp_desc: 'Gateway Model Context Protocol di antara agen LLM dan database. Menegakkan kueri hanya baca, daftar putih tabel, penyamaran data sensitif, dan log audit.',
        mc_badge: 'Tim multi agen',
        mc_desc: 'Tim rekayasa software otonom lewat Telegram tempat agen Researcher, Developer, dan QA berkoordinasi menyusun spesifikasi, kode modular, dan audit keamanan.',
        hk_badge: 'Keamanan agen AI',
        hk_desc: 'Alur kerja uji penetrasi otomatis berbasis CrewAI dan agen Gemini untuk pemindaian port, analisis celah XSS dan SQLi, serta laporan mitigasi.',
        hc_badge: 'Crawler otonom',
        hc_desc: 'Alur kerja agen Hermes tanpa antarmuka yang mengumpulkan, menormalisasi, dan menyelaraskan lowongan kerja Indonesia di produksi.',
        er_badge: 'RAG CPU lokal',
        er_stat: '1.137+ unduhan',
        er_desc: 'Pasangan model embedding dan cross encoder reranker dalam format GGUF untuk pencarian semantik dan RAG privat di CPU standar tanpa API eksternal.',
        projects_tag: 'Produksi',
        projects_title: 'Platform aktif di produksi',
        projects_sub: 'Aplikasi web konsumen dan komunitas yang berjalan andal di dunia nyata.',
        live: 'Aktif',
        open: 'Terbuka',
        open_app: 'Buka aplikasi',
        open_hf: 'Lihat di Hugging Face',
        open_gh: 'Lihat di GitHub',
        akal_islamic_badge: 'AI Islami Edge',
        akal_islamic_desc: 'Asisten fiqih dan literasi turats berbahasa Indonesia berbasis Akal-Islamic-1B lokal dengan RAG Maktabah Syamilah dan sitasi kitab klasik terverifikasi.',
        tumbuh_badge: 'AI Keluarga Privat',
        tumbuh_desc: 'Aplikasi privat pemantau gizi masakan rumahan dan tumbuh kembang anak berbasis Akal-1B lokal, parser TKPI Kemenkes, dan kurva Z-Score WHO/KMS.',
        fm_badge: 'Aplikasi web progresif',
        fm_desc: 'Aplikasi web progresif untuk membantu muslimah mencatat hutang puasa Ramadhan (qadha), menjadwalkan hari pengganti, dan menghitung fidyah.',
        qn_badge: 'Keuangan open source',
        qn_desc: 'Aplikasi anggaran keluarga open source yang membuat pencatatan pengeluaran tetap sederhana dan data Anda tetap privat.',
        qm_badge: 'Pemetaan kognitif',
        qm_desc: 'Peta visual tema Al-Qur\'an yang disusun sebagai peta jalan terstruktur untuk pelajar dan akademisi.',
        cta_title: 'Punya proyek AI atau backend yang ingin dibangun?',
        cta_sub: 'Saya berkolaborasi dengan founder dan tim produk untuk membangun agen AI kustom, model edge privat, gateway MCP, dan backend skala produksi.',
        cta_scope_1: 'Agen AI dan otomasi kustom',
        cta_scope_2: 'AI edge privat di server Anda',
        cta_scope_3: 'Rekayasa backend produksi',
        cta_linkedin: 'Terhubung di LinkedIn',
        cta_mail: 'Diskusi proyek lewat email',
        footer_copy: '© 2026 Muhammad Luqni Baehaqi. Seluruh hak cipta dilindungi.',
        chat_fab: 'Tanya tentang Luqni',
        chat_title: 'Asisten Profil Luqni',
        chat_sub: 'Didukung Akal-1B • Online',
        chat_welcome: 'Halo! Saya asisten AI profil Luqni. Tanyakan apa saja seputar keahlian, pengalaman, proyek live, model Akal LM, atau kolaborasi B2B.',
        chat_q1: 'Keahlian?',
        chat_q2: 'Model Akal?',
        chat_q3: 'Proyek & Riset?',
        chat_q4: 'Kolaborasi?',
        chat_placeholder: 'Tanyakan seputar Luqni...'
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

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const value = dict[el.getAttribute('data-i18n-placeholder')];
        if (value) el.setAttribute('placeholder', value);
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

/* ───────── Akal Profile Chatbot ───────── */
function initAkalChatbot() {
    const fab = document.getElementById('akal-chat-fab');
    const panel = document.getElementById('akal-chat-panel');
    const closeBtn = document.getElementById('akal-chat-close');
    const form = document.getElementById('akal-chat-form');
    const input = document.getElementById('akal-chat-input');
    const sendBtn = document.getElementById('akal-chat-send');
    const messages = document.getElementById('akal-chat-messages');
    const quickWrap = document.getElementById('akal-chat-quick');
    if (!fab || !panel || !form || !input || !messages) return;

    const apiEndpoint = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')
        ? 'http://127.0.0.1:8080/api/profile-chat'
        : 'https://akal.luqni.my.id/api/profile-chat';

    const escapeHtml = (s) => String(s || '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const formatReply = (text) => {
        let html = escapeHtml(text)
            .replace(/(^|\n)[*-]\s+/g, '$1• ')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
            .replace(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, '<a href="mailto:$1">$1</a>');
        return html.replace(/\n/g, '<br>');
    };

    const appendMsg = (text, role) => {
        const div = document.createElement('div');
        div.className = `akal-msg akal-msg-${role}`;
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
        return div;
    };

    const togglePanel = (open) => {
        panel.hidden = !open;
        document.body.classList.toggle('chat-open', open);
        fab.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && window.innerWidth > 520) setTimeout(() => input.focus(), 60);
    };

    fab.addEventListener('click', () => togglePanel(panel.hidden));
    if (closeBtn) closeBtn.addEventListener('click', () => togglePanel(false));

    const typeReply = (el, rawText) => new Promise((resolve) => {
        const text = String(rawText || '').trim();
        if (!text || reduceMotion) {
            el.innerHTML = formatReply(text);
            messages.scrollTop = messages.scrollHeight;
            return resolve();
        }
        const words = text.split(/(\s+)/);
        let idx = 0;
        let acc = '';
        const step = () => {
            const chunk = words.slice(idx, idx + 3).join('');
            acc += chunk;
            idx += 3;
            el.innerHTML = formatReply(acc);
            messages.scrollTop = messages.scrollHeight;
            if (idx < words.length) {
                setTimeout(step, 24);
            } else {
                resolve();
            }
        };
        step();
    });

    const submitQuestion = async (text) => {
        const q = (text || '').trim();
        if (!q || sendBtn.disabled) return;
        appendMsg(q, 'user');
        input.value = '';
        sendBtn.disabled = true;

        const lang = localStorage.getItem('language') || 'en';
        const typing = appendMsg('', 'bot');
        typing.innerHTML = '<span class="akal-typing-dots" aria-label="Typing"><span></span><span></span><span></span></span>';
        messages.scrollTop = messages.scrollHeight;
        try {
            const res = await fetch(apiEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: q, lang }),
            });
            const data = await res.json();
            await typeReply(typing, data.reply || (lang === 'id' ? 'Maaf, coba lagi sebentar.' : 'Sorry, please try again.'));
        } catch (err) {
            typing.textContent = lang === 'id'
                ? 'Koneksi ke server Akal-1B sedang sibuk. Silakan hubungi mluqnibaehaqi@gmail.com.'
                : 'Akal-1B server is currently busy. Please reach out via mluqnibaehaqi@gmail.com.';
        } finally {
            sendBtn.disabled = false;
            messages.scrollTop = messages.scrollHeight;
        }
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitQuestion(input.value);
    });

    if (quickWrap) {
        quickWrap.querySelectorAll('.akal-quick-chip').forEach((btn) => {
            btn.addEventListener('click', () => {
                const lang = localStorage.getItem('language') || 'en';
                const q = lang === 'id' ? btn.dataset.qId : btn.dataset.qEn;
                submitQuestion(q);
            });
        });
    }
}

/* ───────── live Hugging Face all-time downloads ───────── */
async function initLiveHfDownloads() {
    try {
        const res = await fetch('https://huggingface.co/api/models?author=akal-lm&expand[]=downloadsAllTime&expand[]=downloads');
        if (!res.ok) return;
        const models = await res.json();
        if (!Array.isArray(models) || models.length === 0) return;

        let totalAll = 0;
        let akal1bAll = 0;
        for (const m of models) {
            const count = Number(m.downloadsAllTime ?? m.downloads ?? 0);
            if (!Number.isFinite(count)) continue;
            totalAll += count;
            if (m.id === 'akal-lm/Akal-1B-GGUF') akal1bAll = count;
        }

        if (totalAll > 8655) {
            const fmtEn = totalAll.toLocaleString('en-US') + '+';
            const fmtId = totalAll.toLocaleString('id-ID') + '+';
            document.querySelectorAll('[data-hf-total]').forEach((el) => { el.textContent = fmtEn; });
            if (translations?.en) translations.en.akal_growing = `${fmtEn} all-time downloads and growing`;
            if (translations?.id) translations.id.akal_growing = `${fmtId} unduhan sepanjang waktu dan terus bertambah`;
            const growingEl = document.querySelector('[data-i18n="akal_growing"]');
            if (growingEl) {
                const lang = localStorage.getItem('language') || 'en';
                growingEl.textContent = lang === 'id' ? translations.id.akal_growing : translations.en.akal_growing;
            }
        }
        if (akal1bAll > 6049) {
            const fmt1b = akal1bAll.toLocaleString('en-US') + '+';
            document.querySelectorAll('[data-hf-1b]').forEach((el) => { el.textContent = fmt1b; });
            document.querySelectorAll('[data-hf-1b-chip]').forEach((el) => { el.textContent = `Akal 1B GGUF (${fmt1b})`; });
        }
    } catch (_) {
        /* Fallback silently to baked-in 10,074+ / 7,172+ numbers */
    }
}

/* ───────── init ───────── */
function init() {
    initScrollReveal();
    initMenu();
    initActiveNav();
    initAkalChatbot();
    initLiveHfDownloads();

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
