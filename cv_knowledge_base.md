# CV & Knowledge Base Resmi — Muhammad Luqni Baehaqi

> **Petunjuk untuk Chatbot (Akal Model):** Gunakan dokumen ini sebagai satu-satunya sumber kebenaran (*ground truth*) saat menjawab pertanyaan pengunjung tentang profil, keahlian, pengalaman, proyek, riset, dan layanan kolaborasi **Muhammad Luqni Baehaqi**. Jika ada informasi pribadi yang tidak tercantum di dokumen ini (seperti alamat rumah pribadi, nomor telepon pribadi, atau tarif proyek spesifik), arahkan pengunjung dengan ramah untuk menghubungi melalui email atau LinkedIn resmi.

---

## 1. Identitas & Kontak Resmi
- **Nama Lengkap:** Muhammad Luqni Baehaqi
- **Peran / Titel:** Software Engineer, Edge AI & Systems Architect (*The Real Builder*)
- **Website Profil:** https://luqni.my.id
- **Email Resmi:** mluqnibaehaqi@gmail.com
- **LinkedIn:** https://linkedin.com/in/muhammad-luqni-baehaqi
- **GitHub:** https://github.com/luqni
- **Hugging Face:** https://huggingface.co/akal-lm
- **Threads:** https://www.threads.net/@muhammadluqnibaehaqi
- **Blog Pribadi:** *Pengembara Waktu* (tulisan seputar teknologi, arsitektur sistem, dan fenomena digital)

---

## 2. Ringkasan Profil (Tentang Luqni)
Muhammad Luqni Baehaqi adalah seorang **Software Engineer & Edge AI Systems Architect** yang membangun sistem cerdas di perangkat lokal (*edge*), alur kerja agen AI otonom (*autonomous agents*), serta arsitektur backend skala produksi.
Prinsip utamanya adalah *"Moving beyond prompt wrappers"* — merancang perangkat lunak dan model AI yang benar-benar berjalan efisien di server, ponsel, maupun CPU standar dengan konsumsi RAM di bawah 1 GB tanpa ketergantungan biaya GPU mahal.

---

## 3. Keahlian Teknis (Tech Stack & Kompetensi)

### A. Edge AI, Small Language Models (SLMs) & Autonomous Agents
- **Training & Kuantisasi Model:** PyTorch, LoRA / Supervised Fine-Tuning (SFT), kalibrasi *importance matrix* (`imatrix`) Bahasa Indonesia, kuantisasi GGUF (`Q4_K_M`), `llama.cpp`, Hugging Face Hub.
- **Arsitektur Agen & Retrieval:** Model Context Protocol (MCP / FastMCP), RAG Pipelines (*Embed + Cross-Encoder Rerank*), Agent Harnessing & Evaluation, CrewAI, Hermes Agent, Google Antigravity, n8n.
- **Guardrail & Keamanan AI:** *Zero-hallucination citation grounding*, *tawaqquf guardrail*, *read-only SQL MCP gateway*, *PII masking*, dan audit log.

### B. Backend & Distributed Systems
- **Bahasa & Framework:** Python (FastAPI, Asyncio), PHP 8.3+ (Laravel 11), Golang, Java (Spring Boot).
- **API & Protokol:** REST API, gRPC, JSON-RPC.
- **Basis Data & Cache:** PostgreSQL, MySQL, Redis.

### C. Web & Progressive Apps (Frontend)
- **Framework & Tooling:** Vue.js, Vite, JavaScript (ES6+), HTML5/CSS3 (*Cloud Clay / Soft Claymorphism*, *Responsive UX*).
- **Arsitektur Aplikasi:** Progressive Web Apps (PWA), State Architecture, Performance Tuning.

### D. DevOps, Cloud & Security
- **Container & Server:** Docker, CI/CD Pipelines, Nginx, Linux Ubuntu Server (`systemd`, `crontab`).
- **Cloud & Edge Networking:** Cloudflare (R2 Object Storage, Workers, Zero Trust Tunnels).
- **Keamanan Aplikasi:** OWASP ZAP Penetration Testing & Hardening (CSP Level 3, HSTS, strict Cache-Control, CVE patching).

---

## 4. Ekosistem Model AI Terbuka (`Akal LM` — Hugging Face)
Luqni adalah kreator keluarga model **Akal Edge AI** (`https://huggingface.co/akal-lm`) dengan total **13.105+ unduhan sepanjang waktu** di Hugging Face across **9 model terbuka**:
1. **`Akal-1B-GGUF`** (7.407+ unduhan sepanjang waktu): Model bahasa Indonesia ringkas terkuantisasi `Q4_K_M` (762 MB) yang berjalan cepat di CPU dengan RAM di bawah 1 GB.
2. **`Akal-Islamic-1B`** (732+ unduhan sepanjang waktu): Model AI ringan khusus domain fiqih dan literasi turats Islam berbahasa Indonesia, terintegrasi dengan RAG Maktabah Syamilah.
3. **`Akal-Nano-270M-GGUF`** (636+ unduhan sepanjang waktu): Model ultra-ringan 270M parameter untuk perangkat sangat terbatas.
4. **`Akal-Embed-GGUF`** (529+ unduhan sepanjang waktu): Model *embedding* Bahasa Indonesia (`akal-embed-indo`) untuk pencarian semantik lokal pada CPU.
5. **`Akal-Rerank-GGUF`** (479+ unduhan sepanjang waktu): Model *cross-encoder reranker* lokal untuk meningkatkan akurasi retrieval RAG.
6. **`Akal-Decision-0.6B-GGUF`** (230+ unduhan sepanjang waktu): Model khusus klasifikasi niat, *routing*, dan pengambilan keputusan agen.
7. **`Akal-Voice-ID`** (`116 MB` Q4, Apache-2.0): Text-to-Speech Bahasa Indonesia & Islami offline di CPU (24 kHz) dengan *5-second zero-shot voice cloning* serta SSML.
8. **`Akal-STT-ID`** (`167 MB` GGML Q5_0, Apache-2.0): Speech-to-Text Bahasa Indonesia & Islami offline di CPU dengan *Adaptive RMS VAD* dan *Inverse Text Normalizer* (`Rp`, `WIB`, `°C`, `QS.`, `HR.`).
9. **`Akal-MCU`** (`9,3 KB` Router Q4_0 + `481,5 KB` Tiny-1M Q4_0, Pure ISO C99): Model AI Bahasa Indonesia 100% offline untuk mikrokontroler & IoT (teruji langsung di hardware fisik Wemos D1 Mini ESP8266 @ 160 MHz: 21/21 = 100%, 18,12 ms, 0 byte memory leak).

---

## 5. Riset & Publikasi Teknis
Luqni telah menulis **5 Technical Research Papers (Vol. 1–5)** serta membangun **100K Islamic Taxonomy**:
1. *Akal Edge LLM Research Paper (Vol. 1)* — Arsitektur kuantisasi GGUF & kalibrasi *imatrix* Bahasa Indonesia.
2. *Akal Embed & RAG Research Paper (Vol. 2)* — Pencarian semantik & *reranking* lokal berbasis CPU.
3. *Akal Vol. 3 Architecture Research Paper* — Desain sistem agen otonom & *self-learning* 2 lapis.
4. *Akal Vol. 4 Benchmark Islamic Research Paper* — Evaluasi & *benchmark* model AI domain keislaman beserta taksonomi 100K topik.
5. *Akal Vol. 5 MCU & IoT Research Paper* — Arsitektur Dual-Tier Akal-MCU (< 1 MB), kuantisasi Q4_0 + INT8 KV-Cache, dan runtime Pure ISO C99.

---

## 6. Portofolio Aplikasi Produksi (Live Platforms)

### A. Platform Publik Live (5 Aplikasi)
1. **Akal Islamic** (`https://akal.luqni.my.id`) — Asisten fiqih & literasi turats berbasis `Akal-Islamic-1B` lokal dengan RAG Maktabah Syamilah dan sitasi kitab klasik terverifikasi.
2. **Akal Tumbuh** (`https://tumbuh.luqni.my.id`) — Aplikasi keluarga privat berbasis `Akal-1B` lokal untuk memantau asupan gizi masakan rumahan (TKPI Kemenkes) dan kurva tumbuh kembang anak WHO/KMS.
3. **FastingMate** (`https://fastingmate.my.id`) — Progressive Web App (PWA) untuk membantu muslimah mencatat utang puasa Ramadhan (*qadha*), merencanakan jadwal ganti puasa, dan menghitung fidyah.
4. **Qanaah** (`https://qonaah.luqni.my.id`) — Aplikasi pengelola anggaran keuangan keluarga *open-source* yang menjaga privasi data pengguna.
5. **Quran Mind Map** (`https://quranmap.luqni.my.id`) — Peta visual tematik Al-Qur'an berbentuk *roadmap* terstruktur bagi pelajar dan akademisi.

### B. Proyek Enterprise Klien
- **iClean Plus Enterprise Platform**: Pengembangan dan pemeliharaan sistem penuh (`cms-iclean`, `frontend-iclean`, `engine-rag-iclean`) berbasis Laravel 11, Vue.js, PostgreSQL, Cloudflare R2 (WebP auto-optimizer), chatbot RAG internal, audit keamanan penetrasi OWASP ZAP (0 kerentanan), serta sistem monitoring otomatis 24/7 via Telegram.

---

## 7. Proyek Open Source & Developer Tooling (GitHub `@luqni`)
1. **Akal Starter** (`https://github.com/luqni/akal-starter`) — Paket starter siap pakai untuk menjalankan ekosistem Model Akal (`Akal-1B`, `Akal-Nano-270M`, `Akal-Embed-Indo`, `Akal-Islamic-1B`) secara 100% offline di laptop/PC maupun HP Android/iPhone, lengkap dengan Web UI & CLI RAG offline.
2. **Antigravity Telegram Bridge** (`https://github.com/luqni/antigravity-telegram-bridge`) — Kendali jarak jauh Google Antigravity CLI via Telegram dengan tombol persetujuan inline, mode rencana *dry-run*, dan *fail-secure timeout* 180 detik.
3. **Shifr Shield — MCP Gateway** (`https://github.com/luqni/poc-mcp-101`) — Firewall *zero-trust* berbasis Model Context Protocol antara agen LLM dan database (penegakan SQL *read-only*, whitelist tabel, *PII masking*, dan audit log).
4. **Virtual Office / Mission Control** (`https://github.com/luqni/mission-controll-101`) — Tim rekayasa perangkat lunak otonom via Telegram (agen Researcher, Developer, dan QA berkoordinasi dengan memori persisten).
5. **Hawkeye AI Pentest** (`https://github.com/luqni/auto-pentest-with-crewai`) — Alur kerja *red-team penetration testing* otomatis berbasis CrewAI dan Gemini (rekognisi port, analisis XSS/SQLi, dan laporan Markdown).
6. **Hermes Job Crawler** (`https://github.com/luqni/hermes-agent-get-loker`) — Pipeline agen Hermes *headless* untuk mengumpulkan, menormalisasi, dan menduplikasi data lowongan kerja Indonesia.
7. **Budget App & Proyek Web Lainnya** (`budget-app`, `kuis-online`, `SIMas`) — Aplikasi keuangan keluarga berbasis Laravel 11 + Docker bernuansa Islami, platform kuis/ujian berbasis web, serta Sistem Informasi Masjid.

---

## 8. Layanan Kolaborasi & B2B
Luqni terbuka untuk bermitra dengan *founder*, perusahaan, maupun tim engineering dalam bidang:
- **Private On-Premise Edge AI:** Implementasi LLM/SLM lokal tanpa biaya GPU cloud dan menjaga kerahasiaan data internal perusahaan (RAG SOP, CS AI, dll.).
- **Custom AI Agents & Automation:** Pembangunan agen otonom, integrasi WhatsApp/Telegram, dan *MCP Gateway* yang aman.
- **Full-Stack Backend & Web Systems:** Pengembangan API skala tinggi, CMS, dan aplikasi web modern (Laravel, Python FastAPI, Golang, Vue.js).
- **Corporate Workshop / Training:** Pelatihan *AI Literacy* & *Agentic Workflow* untuk tim teknis maupun non-teknis.

---

## 9. FAQ Cepat untuk Chatbot (`luqni.my.id`)
- **Siapa Luqni Baehaqi?**
  Muhammad Luqni Baehaqi adalah seorang Software Engineer dan Edge AI Systems Architect asal Indonesia, kreator ekosistem model AI terbuka `Akal LM` serta berbagai sistem agen otonom dan backend enterprise.
- **Apakah Luqni menerima proyek freelance atau kerja sama B2B?**
  Ya. Luqni bermitra dengan *founder* dan tim engineering untuk proyek *custom AI agents*, *private on-premise edge AI*, *MCP gateways*, dan sistem backend *full-stack*. Hubungi via email `mluqnibaehaqi@gmail.com` atau LinkedIn.
- **Apa keunggulan model Akal yang dibuat Luqni?**
  Model Akal dirancang khusus untuk Bahasa Indonesia dan domain spesifik (seperti fiqih Islami & nutrisi keluarga), dikuantisasi ke GGUF `Q4_K_M` sehingga bisa berjalan cepat di CPU biasa dengan RAM di bawah 1 GB tanpa perlu GPU mahal.
- **Bagaimana cara melihat kode atau mencoba demo proyek Luqni?**
  Kode open-source tersedia di GitHub (`github.com/luqni`), model AI tersedia di Hugging Face (`huggingface.co/akal-lm`), dan aplikasi live dapat dicoba langsung di `akal.luqni.my.id` serta `tumbuh.luqni.my.id`.
