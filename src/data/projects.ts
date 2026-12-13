import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'reparty',
    name: 'Reparty',
    category: { en: 'Backend · Infrastructure', id: 'Backend · Infrastructure' },
    year: '2026',
    status: 'Live',
    role: {
      en: 'Backend Developer: backend, infra, security, CMS',
      id: 'Backend Developer: backend, infra, keamanan, CMS',
    },
    tagline: {
      en: 'A social party app where real money moves. I built the whole backend, from the API down to the infrastructure it runs on.',
      id: 'Aplikasi social party tempat uang beneran berputar. Saya bangun seluruh backend-nya, dari API sampai infrastruktur tempat semuanya jalan.',
    },
    problem: {
      en: 'Reparty lets people host and join social parties, so money has to move safely (tickets, escrow, payouts), everything has to be realtime, and the whole thing has to be secure. All of it had to be designed, built, and operated by one backend developer.',
      id: 'Reparty bikin orang bisa nge-host dan join social party, jadi uang harus mengalir dengan aman (tiket, escrow, payout), semuanya harus realtime, dan sistemnya harus secure. Semua itu harus dirancang, dibangun, dan dioperasikan sendiri oleh satu backend developer.',
    },
    solution: {
      en: 'I built the full production backend (Laravel 13 / PostgreSQL): payments and escrow via Xendit, WhatsApp OTP auth, anti-oversell multi-tier ticketing, realtime chat over WebSocket, and layered security. Then I shipped and ran it myself: a Dockerized multi-env setup on a self-managed VPS with CI/CD, plus a Vue admin CMS. The only part I did not build is the Flutter mobile app.',
      id: 'Saya bangun seluruh backend production-nya (Laravel 13 / PostgreSQL): payment dan escrow lewat Xendit, auth WhatsApp OTP, ticketing multi-tier anti-oversell, chat realtime lewat WebSocket, dan security berlapis. Lalu saya deploy dan operasikan sendiri: setup Docker multi-env di VPS yang saya kelola sendiri dengan CI/CD, plus CMS admin pakai Vue. Satu-satunya bagian yang bukan saya yang bangun adalah aplikasi mobile Flutter.',
    },
    highlights: [
      {
        en: 'Party escrow via Xendit: funds held until a party ends, then released to hosts with dynamic fees, guarded by money-conservation invariants and auto-reconciliation',
        id: 'Escrow party lewat Xendit: dana ditahan sampai party selesai, lalu di-release ke host dengan fee dinamis, dijaga money-conservation invariant dan auto-reconciliation',
      },
      {
        en: 'HMAC-SHA256 request signing, RBAC, and append-only PostgreSQL-trigger audit logs that stay tamper-evident even with database access',
        id: 'HMAC-SHA256 request signing, RBAC, dan audit log append-only berbasis trigger PostgreSQL yang tetap tamper-evident bahkan kalau punya akses ke database',
      },
      {
        en: 'Race-condition guards (row locking and partial unique indexes) on every money and ticket flow, so no oversell and no double-charge',
        id: 'Guard race condition (row locking dan partial unique index) di setiap flow uang dan tiket, jadi anti oversell dan double-charge',
      },
      {
        en: 'Self-managed infra: a 7-container Docker stack per env, Nginx and SSL, GitHub Actions CI/CD, Cloudflare R2 and Backblaze B2 backups, Sentry',
        id: 'Infra dikelola sendiri: Docker stack 7-container per env, Nginx dan SSL, GitHub Actions CI/CD, backup Cloudflare R2 dan Backblaze B2, Sentry',
      },
      {
        en: 'Realtime chat (Laravel Reverb), WhatsApp OTP, idempotent 2-stage withdrawal approvals, and DB-driven feature flags',
        id: 'Chat realtime (Laravel Reverb), WhatsApp OTP, approval withdrawal 2-tahap yang idempotent, dan feature flag berbasis database',
      },
    ],
    stack: ['Laravel 13', 'PHP 8.3', 'PostgreSQL', 'Redis', 'Xendit', 'Laravel Reverb', 'Docker', 'Nginx', 'GitHub Actions', 'Vue'],
    metrics: [
      { value: '484', label: { en: 'Automated tests', id: 'Automated test' } },
      { value: '1,371', label: { en: 'Assertions', id: 'Assertion' } },
      { value: '26k+', label: { en: 'Users served', id: 'User dilayani' } },
    ],
    image: '/projects/reparty.png',
    logo: '/hwg-logo.png',
    accent: '#d7a94e',
    featured: true,
    links: [
      {
        label: { en: 'Code under NDA — walkthrough on request', id: 'Kode under NDA — walkthrough kalau diminta' },
        href: 'mailto:Irfannurroja28@gmail.com?subject=Reparty%20walkthrough',
        icon: 'lock',
      },
    ],
  },
  {
    id: 'kuras',
    name: 'Kuras',
    category: { en: 'Desktop App · CLI', id: 'Aplikasi Desktop · CLI' },
    year: '2026',
    status: 'Live',
    role: {
      en: 'Solo Developer: Rust + Tauri + Vue',
      id: 'Solo Developer: Rust + Tauri + Vue',
    },
    tagline: {
      en: 'A cross-platform disk cleaner that shows you what it will delete before it touches anything.',
      id: 'Disk cleaner lintas platform yang nunjukin apa yang bakal dihapus sebelum menyentuh apa pun.',
    },
    problem: {
      en: 'Most disk cleaners either hide what they are about to remove or run too slowly to be worth it. I wanted one that scans fast and never deletes something I did not agree to.',
      id: 'Kebanyakan disk cleaner suka nyembunyiin apa yang mau dihapus, atau jalannya lambat sampai nggak worth it. Saya pengen yang scan-nya cepat dan nggak pernah menghapus sesuatu yang belum saya setujui.',
    },
    solution: {
      en: 'Kuras scans the disk in parallel with jwalk and rayon, previews every change as a dry run first, and keeps safety blocklists so system paths never get touched. It is built with Rust and Tauri v2, with a Vue 3 and TypeScript interface, and runs on both macOS and Windows from one codebase.',
      id: 'Kuras men-scan disk secara paralel pakai jwalk dan rayon, menampilkan setiap perubahan lewat dry-run dulu, dan punya blocklist keamanan supaya path sistem nggak pernah tersentuh. Dibangun dengan Rust dan Tauri v2, dengan interface Vue 3 dan TypeScript, dan jalan di macOS maupun Windows dari satu codebase.',
    },
    highlights: [
      {
        en: 'Parallel disk scanning with jwalk and rayon for fast results on large drives',
        id: 'Scan disk paralel pakai jwalk dan rayon biar cepat di drive besar',
      },
      {
        en: 'Dry-run preview so you see every change before anything is deleted',
        id: 'Preview dry-run supaya kelihatan setiap perubahan sebelum ada yang dihapus',
      },
      {
        en: 'Safety blocklists that keep system paths off limits',
        id: 'Blocklist keamanan yang menjaga path sistem tetap aman',
      },
      {
        en: 'One codebase for macOS and Windows via Tauri v2',
        id: 'Satu codebase untuk macOS dan Windows lewat Tauri v2',
      },
    ],
    stack: ['Rust', 'Tauri v2', 'Vue 3', 'TypeScript', 'jwalk', 'rayon'],
    metrics: [
      { value: 'Rust', label: { en: 'Tauri v2 core', id: 'Core Tauri v2' } },
      { value: '2 OS', label: { en: 'macOS & Windows', id: 'macOS & Windows' } },
      { value: 'Dry-run', label: { en: 'Safe by default', id: 'Aman secara default' } },
    ],
    image: '/projects/kuras.png',
    accent: '#e07a5f',
    featured: true,
    links: [
      { label: { en: 'View on GitHub', id: 'Lihat di GitHub' }, href: 'https://github.com/Fanjaa/kuras', icon: 'github' },
    ],
  },
  {
    id: 'hris',
    name: 'HRIS Platform',
    category: { en: 'Enterprise Product', id: 'Product Enterprise' },
    year: '2025',
    status: 'Private',
    role: {
      en: 'Mobile & Backend Developer, NestJS + Flutter',
      id: 'Mobile & Backend Developer, NestJS + Flutter',
    },
    tagline: {
      en: 'Attendance, leave, and payroll for real employees, built from the ground up.',
      id: 'Absensi, cuti, dan payroll buat karyawan beneran, dibangun dari nol.',
    },
    problem: {
      en: 'HR teams ran attendance, leave, overtime, payroll and reporting across disconnected legacy systems and several databases. It was manual, error-prone, and there was no real-time visibility for employees or approvers.',
      id: 'Tim HR menjalankan absensi, cuti, lembur, payroll, dan reporting di beberapa sistem legacy yang terpisah-pisah dan beberapa database. Prosesnya manual, rawan error, dan nggak ada visibility realtime buat karyawan maupun approver.',
    },
    solution: {
      en: 'A full HRIS: NestJS services behind a Flutter app. Employees check in with face recognition, request leave and overtime, and see approvals in real time. Payroll and reports are generated from the same source of truth and synced back to the existing HRIS.',
      id: 'HRIS lengkap: service NestJS di belakang aplikasi Flutter. Karyawan check-in dengan face recognition, mengajukan cuti dan lembur, serta melihat approval secara realtime. Payroll dan report di-generate dari source of truth yang sama dan di-sync balik ke HRIS yang sudah ada.',
    },
    highlights: [
      {
        en: 'Face-recognition check-in with the Luxand SDK for secure, accurate attendance',
        id: 'Check-in face recognition pakai Luxand SDK buat absensi yang aman dan akurat',
      },
      {
        en: 'Real-time push (Firebase FCM) for approvals, payroll and system alerts',
        id: 'Push notification realtime (Firebase FCM) untuk approval, payroll, dan alert sistem',
      },
      {
        en: 'Cross-database synchronization with the legacy payroll system',
        id: 'Sync lintas database dengan sistem payroll legacy',
      },
      {
        en: 'Payroll migrated to NestJS with query optimization and business-logic refactoring',
        id: 'Payroll di-migrate ke NestJS dengan query optimization dan refactor business logic',
      },
    ],
    stack: ['NestJS', 'TypeScript', 'Flutter', 'Dart', 'GetX', 'MySQL', 'Docker', 'CodeIgniter 3'],
    metrics: [
      { value: '7', label: { en: 'HRIS modules shipped', id: 'Modul HRIS yang dirilis' } },
      { value: 'Face ID', label: { en: 'Verified check-in', id: 'Check-in terverifikasi' } },
      { value: 'Real-time', label: { en: 'Approvals & payroll', id: 'Approval & payroll' } },
    ],
    accent: '#2fbfb0',
    featured: true,
    links: [
      {
        label: { en: 'Company project, walkthrough on request', id: 'Proyek company, walkthrough kalau diminta' },
        href: 'mailto:Irfannurroja28@gmail.com?subject=HRIS%20walkthrough',
        icon: 'lock',
      },
    ],
  },
  {
    id: 'dental',
    name: 'Dental Clinic',
    category: { en: 'Frontend · Product UI', id: 'Frontend · UI Produk' },
    year: '2026',
    status: 'Live',
    role: {
      en: 'Design & Frontend — the UI; backend built on request',
      id: 'Desain & Frontend — UI-nya; backend dibangun kalau diminta',
    },
    tagline: {
      en: 'A full dental-clinic interface, both sides: online booking for patients and a management dashboard for the clinic. This is the live UI — the system behind it, I build on request.',
      id: 'Interface klinik gigi yang lengkap, dua sisi: booking online buat pasien dan dashboard manajemen buat klinik. Ini UI-nya yang sudah live — sistem di baliknya saya bangun kalau diminta.',
    },
    problem: {
      en: 'Most small clinics still run appointments over chat and paper books, and patients have no easy way to see open slots or book online. I wanted to show, start to finish, what a clean digital front could feel like for both sides of the desk — the patient and the clinic.',
      id: 'Kebanyakan klinik kecil masih urus janji temu lewat chat dan buku catatan, dan pasien nggak punya cara gampang buat lihat slot kosong atau booking online. Saya ingin menunjukkan, dari awal sampai akhir, gimana rasanya sebuah front digital yang rapi untuk kedua sisi meja — pasien dan klinik.',
    },
    solution: {
      en: 'A complete Vue 3 + TailwindCSS interface covering both sides: a patient-facing flow to browse services, pick a dentist and a time, and book; and a clinic dashboard for appointments, patient records, schedules and billing. It is a working, responsive UI — built deliberately so the system underneath (auth, database, payments, notifications) can be wired up to it when a client wants the real thing.',
      id: 'Interface lengkap Vue 3 + TailwindCSS yang mencakup dua sisi: flow pasien buat lihat layanan, pilih dokter dan jadwal, lalu booking; dan dashboard klinik buat janji temu, data pasien, jadwal, dan billing. Ini UI yang beneran jalan dan responsive — sengaja dibangun supaya sistem di baliknya (auth, database, payment, notifikasi) bisa dipasang kalau klien mau versi aslinya.',
    },
    highlights: [
      {
        en: 'Patient side: browse services, pick a dentist and slot, and run through an online booking flow',
        id: 'Sisi pasien: lihat layanan, pilih dokter dan slot, lalu jalani flow booking online',
      },
      {
        en: 'Clinic side: appointment calendar, patient records, doctor schedules, and billing views',
        id: 'Sisi klinik: kalender janji temu, data pasien, jadwal dokter, dan tampilan billing',
      },
      {
        en: 'Built in Vue 3, TypeScript and TailwindCSS — fully responsive, clean on phone and desktop',
        id: 'Dibangun pakai Vue 3, TypeScript, dan TailwindCSS — fully responsive, rapi di HP maupun desktop',
      },
      {
        en: 'Shipped as a live, clickable UI; the full backend is built to order',
        id: 'Dirilis sebagai UI yang live dan bisa diklik; backend lengkapnya dibangun sesuai pesanan',
      },
    ],
    stack: ['Vue 3', 'TypeScript', 'TailwindCSS', 'Vite'],
    metrics: [
      { value: '2-in-1', label: { en: 'Patient & clinic', id: 'Pasien & klinik' } },
      { value: 'Live', label: { en: 'Clickable demo', id: 'Demo bisa diklik' } },
      { value: 'Responsive', label: { en: 'Phone & desktop', id: 'HP & desktop' } },
    ],
    image: '/projects/dental.png',
    accent: '#45a06a',
    featured: true,
    links: [
      { label: { en: 'Open live UI', id: 'Buka UI live' }, href: 'https://dental.fanja.web.id', icon: 'arrow-up-right' },
      {
        label: { en: 'Want the full system?', id: 'Mau sistem lengkapnya?' },
        href: 'mailto:Irfannurroja28@gmail.com?subject=Dental%20clinic%20system',
        icon: 'mail',
      },
    ],
  },
  {
    id: 'movie-db',
    name: 'Movie Database',
    category: { en: 'Web App', id: 'Aplikasi Web' },
    year: '2024',
    status: 'Live',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    tagline: {
      en: 'Search the movie universe with instant, dynamic results.',
      id: 'Jelajahi semesta film dengan hasil yang instan dan dinamis.',
    },
    problem: {
      en: 'A fast way to browse and search films with live results, without a heavy UI framework getting in the way.',
      id: 'Cara cepat buat browsing dan cari film dengan hasil realtime, tanpa framework UI berat yang bikin lambat.',
    },
    solution: {
      en: 'A React app on top of the TMDb REST API with real-time search, filtering and dynamic updates. Styled in native CSS for a clean, fully responsive layout that stays quick.',
      id: 'Aplikasi React di atas TMDb REST API dengan search realtime, filter, dan update dinamis. Di-styling pakai CSS native untuk layout yang bersih, fully responsive, dan tetap ngebut.',
    },
    highlights: [
      {
        en: 'Real-time search and filtering against the TMDb API',
        id: 'Search dan filter realtime ke TMDb API',
      },
      {
        en: 'Dynamic, responsive UI built with native CSS',
        id: 'UI dinamis dan responsive dibangun dengan CSS native',
      },
      {
        en: 'Popular-film discovery with detail views',
        id: 'Discovery film populer dengan halaman detail',
      },
    ],
    stack: ['React', 'REST API', 'TMDb', 'CSS'],
    image: '/projects/movie-database.png',
    accent: '#7c85ff',
    links: [{ label: { en: 'Live site', id: 'Live site' }, href: 'https://database-film.netlify.app/', icon: 'arrow-up-right' }],
  },
  {
    id: 'flower-shop',
    name: 'Flower Shop UI',
    category: { en: 'Frontend', id: 'Frontend' },
    year: '2025',
    status: 'Live',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    tagline: {
      en: 'Pixel-perfect slicing with motion that earns its place.',
      id: 'Slicing pixel-perfect dengan animasi yang beneran fungsional, bukan sekadar hiasan.',
    },
    problem: {
      en: 'Translate a detailed design into a faithful, responsive, animated storefront.',
      id: 'Menerjemahkan desain yang detail jadi storefront yang persis, responsive, dan beranimasi.',
    },
    solution: {
      en: 'A pixel-perfect slicing build in React + Vite and TailwindCSS, with AOS scroll animations used sparingly to guide the eye rather than decorate.',
      id: 'Build slicing pixel-perfect pakai React + Vite dan TailwindCSS, dengan animasi scroll AOS yang dipakai secukupnya buat mengarahkan mata, bukan sekadar dekorasi.',
    },
    highlights: [
      { en: 'Pixel-accurate to the source design', id: 'Akurat pixel-per-pixel dengan desain aslinya' },
      { en: 'Scroll-reveal motion with AOS', id: 'Animasi scroll-reveal pakai AOS' },
      { en: 'Fully responsive layout', id: 'Layout yang fully responsive' },
    ],
    stack: ['React', 'Vite', 'TailwindCSS', 'AOS'],
    accent: '#f0a5c0',
    links: [{ label: { en: 'Live site', id: 'Live site' }, href: 'https://flowershop-fe.netlify.app/', icon: 'arrow-up-right' }],
  },
  {
    id: 'badminton',
    name: 'Badminton Club',
    category: { en: 'Landing Page', id: 'Landing Page' },
    year: '2024',
    status: 'Live',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    tagline: {
      en: 'A club landing page built around news and events.',
      id: 'Landing page klub yang dibangun seputar berita dan acara.',
    },
    problem: {
      en: 'Give a local club a clean home for updates and event highlights.',
      id: 'Ngasih klub lokal wadah yang rapi buat update dan highlight acara.',
    },
    solution: {
      en: 'A responsive React landing page structured around news updates and event highlights, with a straightforward content layout that reads well on any screen.',
      id: 'Landing page React yang responsive, disusun seputar update berita dan highlight acara, dengan layout konten yang simpel dan enak dibaca di layar apa pun.',
    },
    highlights: [
      { en: 'News & event highlight sections', id: 'Section highlight berita & acara' },
      { en: 'Responsive, content-first layout', id: 'Layout responsive yang mengutamakan konten' },
      { en: 'Built in React', id: 'Dibangun pakai React' },
    ],
    stack: ['React', 'JavaScript'],
    accent: '#6fd08c',
    links: [{ label: { en: 'Live site', id: 'Live site' }, href: 'https://pbwbr02.netlify.app/', icon: 'arrow-up-right' }],
  },
  {
    id: 'gemini-clone',
    name: 'Gemini Clone',
    category: { en: 'Web App', id: 'Aplikasi Web' },
    year: '2024',
    status: 'Live',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    tagline: {
      en: 'A responsive AI chat interface wired to the Gemini API.',
      id: 'Interface chat AI yang responsive dan terhubung ke Gemini API.',
    },
    problem: {
      en: 'Recreate a modern AI-chat experience with real responses and clean navigation.',
      id: 'Bikin ulang pengalaman AI-chat modern dengan response beneran dan navigasi yang bersih.',
    },
    solution: {
      en: 'A responsive React app using the Gemini API for chat, with a modern interface and intuitive navigation modelled on the real product.',
      id: 'Aplikasi React yang responsive pakai Gemini API untuk chat, dengan interface modern dan navigasi intuitif yang meniru produk aslinya.',
    },
    highlights: [
      { en: 'Live Gemini API chat', id: 'Chat live dengan Gemini API' },
      { en: 'Responsive, modern chat UI', id: 'UI chat modern dan responsive' },
      { en: 'Intuitive navigation', id: 'Navigasi yang intuitif' },
    ],
    stack: ['React', 'Gemini API', 'CSS'],
    image: '/projects/gemini-clone.png',
    accent: '#7c85ff',
    links: [{ label: { en: 'Live site', id: 'Live site' }, href: 'https://gemini-clone-fanja.netlify.app/', icon: 'arrow-up-right' }],
  },
  {
    id: 'bento-grid',
    name: 'Bento Grid',
    category: { en: 'Frontend', id: 'Frontend' },
    year: '2024',
    status: 'Live',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    tagline: {
      en: 'A pure-CSS responsive bento layout, built as a Frontend Mentor challenge.',
      id: 'Layout bento responsive dengan pure CSS, dikerjakan sebagai challenge Frontend Mentor.',
    },
    problem: {
      en: 'Solve a responsive bento-grid challenge with CSS alone, no framework.',
      id: 'Menyelesaikan challenge bento-grid responsive hanya dengan CSS, tanpa framework.',
    },
    solution: {
      en: 'A responsive bento layout built with pure, modern CSS as a Frontend Mentor challenge solution, a study in getting grid and spacing right by hand.',
      id: 'Layout bento responsive yang dibangun dengan pure CSS modern sebagai solusi challenge Frontend Mentor, latihan menata grid dan spacing dengan tepat secara manual.',
    },
    highlights: [
      { en: 'Pure CSS, no framework', id: 'Pure CSS, tanpa framework' },
      { en: 'Responsive bento grid', id: 'Bento grid yang responsive' },
      { en: 'Frontend Mentor challenge', id: 'Challenge Frontend Mentor' },
    ],
    stack: ['HTML', 'CSS'],
    image: '/projects/bento-grid.png',
    accent: '#f2b872',
    links: [{ label: { en: 'Live site', id: 'Live site' }, href: 'https://bento-grid-fanja.netlify.app/', icon: 'arrow-up-right' }],
  },
]
