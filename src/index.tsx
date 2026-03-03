import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>The Cursed Bunnies – Agência VTuber</title>
  <meta name="description" content="A agência VTuber mais amaldiçoada do Wonderland. Onde a loucura encontra o talento." />
  <meta property="og:title" content="The Cursed Bunnies – Agência VTuber" />
  <meta property="og:description" content="A agência VTuber mais amaldiçoada do Wonderland." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=UnifrakturMaguntia&family=Josefin+Sans:wght@300;400;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --blood: #8b0000;
      --rose: #c0392b;
      --magenta: #9b1b6e;
      --violet: #4a0e78;
      --deep-purple: #1a0030;
      --midnight: #0d0018;
      --gold: #d4af37;
      --silver: #a8a9ad;
      --cream: #f5f0e8;
      --glitch-green: #00ff9f;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Josefin Sans', sans-serif;
      background-color: var(--midnight);
      color: var(--cream);
      overflow-x: hidden;
    }

    /* ===== CUSTOM CURSOR ===== */
    * { cursor: none !important; }
    .cursor {
      width: 22px; height: 22px;
      position: fixed;
      top: 0; left: 0;
      pointer-events: none;
      z-index: 99999;
      filter: drop-shadow(0 0 6px rgba(212,175,55,0.9));
      transition: width 0.2s, height 0.2s, filter 0.2s;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120'%3E%3Cpath d='M50 8 C50 8 10 48 10 68 C10 85 28 96 45 90 C41 102 32 108 32 108 L68 108 C68 108 59 102 55 90 C72 96 90 85 90 68 C90 48 50 8 50 8Z' fill='%23d4af37'/%3E%3C/svg%3E");
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
      /* rotaciona para apontar -> tipo cursor */
      transform: rotate(135deg);
    }
    .cursor.hovered {
      width: 30px; height: 30px;
      filter: drop-shadow(0 0 18px rgba(212,175,55,1)) drop-shadow(0 0 8px rgba(155,27,110,0.9));
    }
    .cursor-dot { display: none; }

    /* ===== NOISE OVERLAY ===== */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 9999;
      opacity: 0.4;
    }

    /* ===== PARTICLES ===== */
    #particles-canvas {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 0;
    }

    /* ===== SCROLLBAR ===== */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--midnight); }
    ::-webkit-scrollbar-thumb { background: var(--magenta); border-radius: 3px; }

    /* ===== FONTS ===== */
    .font-gothic { font-family: 'Cinzel Decorative', serif; }
    .font-crimson { font-family: 'Crimson Text', serif; }
    .font-fraktur { font-family: 'UnifrakturMaguntia', cursive; }

    /* ===== NAV ===== */
    nav {
      position: fixed; top: 0; left: 0; right: 0;
      z-index: 1000;
      padding: 1rem 2rem;
      display: flex; align-items: center; justify-content: space-between;
      background: linear-gradient(to bottom, rgba(13,0,24,0.95), transparent);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid rgba(212,175,55,0.15);
      transition: all 0.3s;
    }
    nav.scrolled {
      background: rgba(13,0,24,0.98);
      border-bottom-color: rgba(212,175,55,0.3);
    }
    .nav-logo {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1.1rem;
      font-weight: 900;
      background: linear-gradient(135deg, var(--gold), var(--rose), var(--magenta));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: 0.05em;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .nav-logo-img {
      width: 30px; height: 30px;
      object-fit: contain;
      mix-blend-mode: screen;
      filter: brightness(1.6) contrast(1.1) drop-shadow(0 0 5px rgba(155,27,110,0.7));
      flex-shrink: 0;
    }
    .nav-links { display: flex; gap: 2rem; list-style: none; }
    .nav-links a {
      color: rgba(245,240,232,0.7);
      text-decoration: none;
      font-size: 0.8rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      transition: color 0.3s;
      position: relative;
    }
    .nav-links a::after {
      content: '';
      position: absolute; bottom: -4px; left: 0; right: 0;
      height: 1px;
      background: var(--gold);
      transform: scaleX(0);
      transition: transform 0.3s;
    }
    .nav-links a:hover { color: var(--gold); }
    .nav-links a:hover::after { transform: scaleX(1); }
    .nav-cta {
      background: linear-gradient(135deg, var(--blood), var(--magenta));
      color: var(--cream) !important;
      padding: 0.5rem 1.2rem;
      border-radius: 2px;
      font-size: 0.75rem !important;
      letter-spacing: 0.1em !important;
      border: 1px solid rgba(212,175,55,0.3);
      transition: all 0.3s !important;
    }
    .nav-cta:hover {
      background: linear-gradient(135deg, var(--magenta), var(--blood)) !important;
      box-shadow: 0 0 20px rgba(155,27,110,0.5);
    }
    .nav-cta::after { display: none !important; }
    .menu-toggle { display: none; cursor: pointer; }

    /* ===== HERO ===== */
    #hero {
      min-height: 100vh;
      display: flex; align-items: center; justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 60% 60% at 50% 0%, rgba(74,14,120,0.4) 0%, transparent 70%),
        radial-gradient(ellipse 40% 40% at 20% 80%, rgba(139,0,0,0.3) 0%, transparent 60%),
        radial-gradient(ellipse 50% 50% at 80% 50%, rgba(155,27,110,0.2) 0%, transparent 60%),
        var(--midnight);
    }
    .hero-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px);
      background-size: 60px 60px;
    }
    .hero-content {
      position: relative; z-index: 10;
      text-align: center;
      padding: 0 1.5rem;
      max-width: 900px;
    }
    .hero-eyebrow {
      font-size: 0.75rem;
      letter-spacing: 0.4em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 1.5rem;
      opacity: 0;
      animation: fadeUp 1s ease 0.3s forwards;
    }
    .hero-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(2.5rem, 8vw, 6rem);
      font-weight: 900;
      line-height: 1.05;
      margin-bottom: 0.5rem;
      opacity: 0;
      animation: fadeUp 1s ease 0.6s forwards;
    }
    .hero-title .the { color: rgba(245,240,232,0.5); font-size: 0.6em; display: block; }
    .hero-title .cursed {
      background: linear-gradient(135deg, var(--gold) 0%, var(--rose) 40%, var(--magenta) 80%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: block;
      filter: drop-shadow(0 0 30px rgba(155,27,110,0.5));
    }
    .hero-title .bunnies { color: var(--cream); display: block; }
    .hero-divider {
      display: flex; align-items: center; justify-content: center;
      gap: 1rem; margin: 1.5rem 0;
      opacity: 0;
      animation: fadeUp 1s ease 0.9s forwards;
    }
    .hero-divider span { height: 1px; width: 80px; background: linear-gradient(to right, transparent, var(--gold)); }
    .hero-divider span:last-child { transform: scaleX(-1); }
    .hero-divider i { color: var(--gold); font-size: 0.8rem; }
    .hero-subtitle {
      font-family: 'Crimson Text', serif;
      font-size: clamp(1.1rem, 3vw, 1.4rem);
      font-style: italic;
      color: rgba(245,240,232,0.75);
      margin-bottom: 2.5rem;
      opacity: 0;
      animation: fadeUp 1s ease 1.1s forwards;
    }
    .hero-btns {
      display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;
      opacity: 0;
      animation: fadeUp 1s ease 1.3s forwards;
    }
    .btn-primary {
      padding: 0.85rem 2.5rem;
      background: linear-gradient(135deg, var(--blood), var(--magenta));
      color: var(--cream);
      border: 1px solid rgba(212,175,55,0.4);
      font-family: 'Josefin Sans', sans-serif;
      font-size: 0.8rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.3s;
      clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
    }
    .btn-primary:hover {
      background: linear-gradient(135deg, var(--magenta), var(--violet));
      box-shadow: 0 0 30px rgba(155,27,110,0.6), 0 0 60px rgba(155,27,110,0.2);
      transform: translateY(-2px);
    }
    .btn-secondary {
      padding: 0.85rem 2.5rem;
      background: transparent;
      color: var(--gold);
      border: 1px solid rgba(212,175,55,0.5);
      font-family: 'Josefin Sans', sans-serif;
      font-size: 0.8rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.3s;
      clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
    }
    .btn-secondary:hover {
      background: rgba(212,175,55,0.1);
      box-shadow: 0 0 20px rgba(212,175,55,0.3);
      transform: translateY(-2px);
    }
    .hero-scroll {
      position: absolute; bottom: 2rem; left: 50%;
      transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center;
      gap: 0.5rem;
      opacity: 0;
      animation: fadeUp 1s ease 1.8s forwards;
      color: rgba(212,175,55,0.5);
      font-size: 0.7rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    .scroll-line {
      width: 1px; height: 60px;
      background: linear-gradient(to bottom, var(--gold), transparent);
      animation: scrollPulse 2s ease-in-out infinite;
    }

    /* ===== FLOATING CARDS - Rotating symbols ===== */
    .floating-symbol {
      position: absolute;
      font-family: 'Cinzel Decorative', serif;
      color: rgba(212,175,55,0.07);
      pointer-events: none;
      user-select: none;
      animation: floatSym linear infinite;
    }

    /* ===== SECTION BASE ===== */
    section { position: relative; z-index: 1; }
    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }
    .section-tag {
      font-size: 0.7rem;
      letter-spacing: 0.4em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 0.75rem;
      display: block;
    }
    .section-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(1.8rem, 5vw, 3rem);
      font-weight: 900;
      background: linear-gradient(135deg, var(--cream) 0%, var(--gold) 50%, var(--cream) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .section-line {
      display: flex; align-items: center; justify-content: center;
      gap: 1rem; margin-top: 1rem;
    }
    .section-line::before, .section-line::after {
      content: '';
      height: 1px; width: 60px;
      background: linear-gradient(to right, transparent, rgba(212,175,55,0.5));
    }
    .section-line::after { transform: scaleX(-1); }
    .section-line i { color: rgba(212,175,55,0.5); font-size: 0.6rem; }

    /* ===== ABOUT / LORE ===== */
    #lore {
      padding: 8rem 2rem;
      background: linear-gradient(180deg, var(--midnight) 0%, var(--deep-purple) 50%, var(--midnight) 100%);
    }
    .lore-container {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
    }
    .lore-visual {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .lore-card {
      width: 320px; height: 420px;
      background: linear-gradient(135deg, rgba(74,14,120,0.3), rgba(139,0,0,0.2));
      border: 1px solid rgba(212,175,55,0.2);
      position: relative;
      display: flex; align-items: center; justify-content: center;
      overflow: hidden;
    }
    .lore-card::before, .lore-card::after {
      content: '';
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(212,175,55,0.1);
      pointer-events: none;
    }
    .lore-card-inner {
      text-align: center;
      padding: 2rem;
    }
    .lore-rabbit {
      font-size: 6rem;
      line-height: 1;
      filter: drop-shadow(0 0 20px rgba(155,27,110,0.8));
      animation: rabbitFloat 4s ease-in-out infinite;
    }
    .lore-card-title {
      font-family: 'UnifrakturMaguntia', cursive;
      font-size: 2.5rem;
      background: linear-gradient(135deg, var(--gold), var(--rose));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-top: 1rem;
    }
    .lore-card-sub {
      font-family: 'Crimson Text', serif;
      font-style: italic;
      color: rgba(245,240,232,0.5);
      font-size: 0.9rem;
      margin-top: 0.5rem;
    }
    .lore-corner {
      position: absolute;
      width: 20px; height: 20px;
      border-color: var(--gold);
      border-style: solid;
      opacity: 0.5;
    }
    .lore-corner.tl { top: 0; left: 0; border-width: 2px 0 0 2px; }
    .lore-corner.tr { top: 0; right: 0; border-width: 2px 2px 0 0; }
    .lore-corner.bl { bottom: 0; left: 0; border-width: 0 0 2px 2px; }
    .lore-corner.br { bottom: 0; right: 0; border-width: 0 2px 2px 0; }

    .lore-text h2 {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(1.5rem, 3vw, 2.2rem);
      margin-bottom: 1.5rem;
      background: linear-gradient(135deg, var(--gold), var(--rose));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .lore-text p {
      font-family: 'Crimson Text', serif;
      font-size: 1.1rem;
      line-height: 1.8;
      color: rgba(245,240,232,0.75);
      margin-bottom: 1.2rem;
    }
    .lore-stats {
      display: grid; grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem; margin-top: 2.5rem;
    }
    .stat-card {
      text-align: center;
      padding: 1.2rem;
      border: 1px solid rgba(212,175,55,0.15);
      background: rgba(74,14,120,0.1);
    }
    .stat-number {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1.8rem;
      color: var(--gold);
    }
    .stat-label {
      font-size: 0.65rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(245,240,232,0.4);
      margin-top: 0.3rem;
    }

    /* ===== VTUBERS ROSTER ===== */
    #roster {
      padding: 8rem 2rem;
      background: var(--midnight);
    }
    /* ===== ROSTER GRID — carta mágica ===== */
    .roster-grid {
      max-width: 1300px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 2rem;
      perspective: 1200px;
    }
    @media (max-width: 600px) {
      .roster-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
    }

    /* ---- CARD — carta mágica 3D ---- */
    .vtuber-card {
      position: relative;
      aspect-ratio: 2/3;
      cursor: pointer;
      transform-style: preserve-3d;
      transition: transform 0.5s ease, box-shadow 0.5s ease;
      border-radius: 12px;
      will-change: transform;
      /* tilt é aplicado via JS inline */
    }

    /* Camada interna que recebe o tilt */
    .card-inner {
      position: absolute;
      inset: 0;
      border-radius: 12px;
      overflow: hidden;
      border: 2px solid rgba(155,27,110,0.4);
      background: rgba(8,0,18,0.9);
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
    .vtuber-card:hover .card-inner {
      border-color: rgba(212,175,55,0.7);
      box-shadow:
        0 0 0 1px rgba(212,175,55,0.15) inset,
        0 25px 60px rgba(0,0,0,0.8),
        0 0 50px rgba(155,27,110,0.35);
    }

    /* Borda decorativa interna (cantos e laterais como carta) */
    .card-border {
      position: absolute;
      inset: 6px;
      border: 1px solid rgba(155,27,110,0.25);
      border-radius: 8px;
      z-index: 4;
      pointer-events: none;
      transition: border-color 0.3s;
    }
    .vtuber-card:hover .card-border {
      border-color: rgba(212,175,55,0.35);
    }
    /* Cantos decorativos */
    .card-border::before, .card-border::after {
      content: '';
      position: absolute;
      width: 16px; height: 16px;
      border-color: var(--gold);
      border-style: solid;
      opacity: 0.6;
    }
    .card-border::before {
      top: -1px; left: -1px;
      border-width: 2px 0 0 2px;
    }
    .card-border::after {
      bottom: -1px; right: -1px;
      border-width: 0 2px 2px 0;
    }
    /* Cantos extras via pseudo em .card-inner */
    .card-inner::before {
      content: '';
      position: absolute;
      top: 13px; right: 13px;
      width: 16px; height: 16px;
      border-top: 2px solid rgba(212,175,55,0.6);
      border-right: 2px solid rgba(212,175,55,0.6);
      z-index: 5;
      pointer-events: none;
    }
    .card-inner::after {
      content: '';
      position: absolute;
      bottom: 13px; left: 13px;
      width: 16px; height: 16px;
      border-bottom: 2px solid rgba(212,175,55,0.6);
      border-left: 2px solid rgba(212,175,55,0.6);
      z-index: 5;
      pointer-events: none;
    }

    /* Efeito holográfico/foil que segue o mouse */
    .card-foil {
      position: absolute;
      inset: 0;
      z-index: 6;
      border-radius: 12px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s;
      /* Gradiente radial no ponto do mouse + shimmer arco-íris */
      background:
        radial-gradient(
          ellipse 80% 80% at var(--mx, 50%) var(--my, 50%),
          rgba(255,255,255,0.14) 0%,
          rgba(212,175,55,0.20) 15%,
          rgba(200,50,180,0.18) 35%,
          rgba(74,14,120,0.14) 60%,
          transparent 80%
        ),
        linear-gradient(
          calc(var(--mx, 50%) * 1.8deg + 80deg),
          rgba(212,175,55,0.06) 0%,
          rgba(155,27,110,0.08) 25%,
          rgba(74,14,120,0.06) 50%,
          rgba(212,175,55,0.05) 75%,
          rgba(200,50,180,0.06) 100%
        );
      mix-blend-mode: screen;
    }
    .vtuber-card:hover .card-foil { opacity: 1; }

    /* Arte — preenche o card inteiro */
    .vtuber-art {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      overflow: hidden;
      z-index: 1;
    }
    .vtuber-emoji {
      font-size: 10rem;
      position: relative; z-index: 2;
      margin-bottom: 4.5rem;
      filter: drop-shadow(0 0 25px rgba(155,27,110,0.55));
      transition: transform 0.5s ease, filter 0.5s ease;
      line-height: 1;
    }
    .vtuber-card:hover .vtuber-emoji {
      transform: scale(1.1) translateY(-14px);
      filter: drop-shadow(0 0 55px rgba(155,27,110,1)) drop-shadow(0 0 20px rgba(212,175,55,0.5));
    }
    .vtuber-art-bg {
      position: absolute; inset: 0;
      z-index: 0;
      transition: transform 0.5s ease;
    }
    .vtuber-card:hover .vtuber-art-bg {
      transform: scale(1.05);
    }

    /* Gradiente base — cria profundidade */
    .vtuber-art::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(
        to bottom,
        rgba(8,0,18,0.1) 0%,
        transparent 35%,
        rgba(8,0,18,0.5) 65%,
        rgba(8,0,18,0.97) 100%
      );
      z-index: 3;
      pointer-events: none;
    }

    /* Badge */
    .vtuber-badge {
      position: absolute; top: 10px; right: 10px;
      font-family: 'Josefin Sans', sans-serif;
      font-size: 0.52rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      padding: 0.22rem 0.55rem;
      border: 1px solid;
      z-index: 10;
      backdrop-filter: blur(6px);
    }
    .badge-live {
      color: #ff4444; border-color: #ff4444;
      background: rgba(255,68,68,0.12);
      animation: livePulse 1.5s ease-in-out infinite;
    }
    .badge-new {
      color: var(--gold); border-color: rgba(212,175,55,0.6);
      background: rgba(212,175,55,0.1);
    }
    .badge-hiatus {
      color: var(--silver); border-color: rgba(168,169,173,0.5);
      background: rgba(168,169,173,0.08);
    }

    /* Info overlay na base */
    .vtuber-info {
      position: absolute;
      bottom: 0; left: 0; right: 0;
      z-index: 8;
      padding: 1rem 1rem 0.9rem;
      background: linear-gradient(to top, rgba(8,0,18,0.98) 0%, rgba(8,0,18,0.8) 60%, transparent 100%);
    }
    .vtuber-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.82rem;
      color: var(--cream);
      margin-bottom: 0.15rem;
      letter-spacing: 0.04em;
      line-height: 1.3;
    }
    .vtuber-alias {
      font-family: 'Crimson Text', serif;
      font-style: italic;
      color: var(--gold);
      font-size: 0.78rem;
      opacity: 0.9;
    }

    /* Tags — reveladas no hover */
    .vtuber-tags {
      display: flex; flex-wrap: wrap; gap: 0.3rem;
      margin-top: 0.5rem;
      max-height: 0; overflow: hidden; opacity: 0;
      transition: max-height 0.35s ease, opacity 0.35s ease;
    }
    .vtuber-card:hover .vtuber-tags { max-height: 60px; opacity: 1; }
    .tag {
      font-size: 0.52rem; letter-spacing: 0.08em; text-transform: uppercase;
      padding: 0.12rem 0.45rem;
      border: 1px solid rgba(155,27,110,0.35);
      color: rgba(245,240,232,0.5);
      background: rgba(155,27,110,0.06);
    }

    /* Sociais — reveladas no hover */
    .vtuber-social {
      display: flex; gap: 0.45rem; margin-top: 0.6rem;
      max-height: 0; overflow: hidden; opacity: 0;
      transition: max-height 0.35s ease 0.05s, opacity 0.35s ease 0.05s;
    }
    .vtuber-card:hover .vtuber-social { max-height: 50px; opacity: 1; }
    .social-btn {
      width: 26px; height: 26px;
      border: 1px solid rgba(212,175,55,0.3);
      display: flex; align-items: center; justify-content: center;
      color: rgba(245,240,232,0.6);
      text-decoration: none;
      transition: all 0.25s;
      font-size: 0.72rem;
      background: rgba(8,0,18,0.6);
      backdrop-filter: blur(4px);
    }
    .social-btn:hover {
      border-color: var(--gold); color: var(--gold);
      background: rgba(212,175,55,0.15);
      transform: scale(1.12);
    }
    .vtuber-sub {
      font-family: 'Josefin Sans', sans-serif;
      font-size: 0.58rem; color: rgba(245,240,232,0.28);
      margin-top: 0.4rem; letter-spacing: 0.12em;
    }
    .sub-count { color: var(--gold); font-weight: 600; }

    /* ===== MARQUEE ===== */
    .marquee-section {
      padding: 1.5rem 0;
      background: linear-gradient(90deg, var(--blood), var(--magenta), var(--violet), var(--magenta), var(--blood));
      overflow: hidden;
      border-top: 1px solid rgba(212,175,55,0.2);
      border-bottom: 1px solid rgba(212,175,55,0.2);
    }
    .marquee-track {
      display: flex;
      animation: marqueeScroll 20s linear infinite;
      white-space: nowrap;
    }
    .marquee-item {
      display: inline-flex;
      align-items: center;
      gap: 1rem;
      padding: 0 2rem;
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(245,240,232,0.9);
    }
    .marquee-item i { color: var(--gold); font-size: 0.6rem; }

    /* ===== WONDERLAND ===== */
    #wonderland {
      padding: 8rem 2rem;
      background: linear-gradient(180deg, var(--midnight), rgba(74,14,120,0.15), var(--midnight));
      overflow: hidden;
    }
    .wonderland-content {
      max-width: 1100px;
      margin: 0 auto;
    }
    .wonderland-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-top: 3rem;
    }
    .wonder-card {
      padding: 2.5rem 1.5rem;
      background: linear-gradient(135deg, rgba(26,0,48,0.6), rgba(13,0,24,0.8));
      border: 1px solid rgba(212,175,55,0.1);
      text-align: center;
      position: relative;
      overflow: hidden;
      transition: all 0.4s;
    }
    .wonder-card::before {
      content: '';
      position: absolute; top: 0; left: 0;
      width: 100%; height: 2px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
      transform: scaleX(0);
      transition: transform 0.4s;
    }
    .wonder-card:hover::before { transform: scaleX(1); }
    .wonder-card:hover {
      border-color: rgba(212,175,55,0.25);
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.4);
    }
    .wonder-icon {
      font-size: 2.5rem;
      margin-bottom: 1.2rem;
      display: block;
      filter: drop-shadow(0 0 15px rgba(155,27,110,0.5));
    }
    .wonder-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1rem;
      color: var(--gold);
      margin-bottom: 0.8rem;
    }
    .wonder-desc {
      font-family: 'Crimson Text', serif;
      font-size: 0.95rem;
      line-height: 1.7;
      color: rgba(245,240,232,0.6);
    }

    /* ===== AUDITIONS ===== */
    #auditions {
      padding: 8rem 2rem;
      background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(139,0,0,0.12), transparent),
                  var(--midnight);
      position: relative;
    }
    .auditions-content {
      max-width: 800px;
      margin: 0 auto;
      text-align: center;
    }
    .auditions-content .section-title {
      font-size: clamp(2rem, 5vw, 3.5rem);
    }
    .audition-subtitle {
      font-family: 'Crimson Text', serif;
      font-size: 1.2rem;
      font-style: italic;
      color: rgba(245,240,232,0.65);
      margin: 1.5rem 0 3rem;
    }
    .requirements {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      text-align: left;
      margin-bottom: 3rem;
    }
    .req-item {
      display: flex; align-items: flex-start; gap: 0.8rem;
      padding: 1rem;
      background: rgba(74,14,120,0.1);
      border-left: 2px solid rgba(212,175,55,0.3);
    }
    .req-item i {
      color: var(--gold);
      margin-top: 0.2rem;
      font-size: 0.8rem;
    }
    .req-text {
      font-family: 'Crimson Text', serif;
      font-size: 1rem;
      color: rgba(245,240,232,0.75);
      line-height: 1.5;
    }
    .req-text strong { color: var(--cream); }
    .auditions-cta {
      display: flex; flex-direction: column; align-items: center; gap: 1rem;
    }
    .countdown-label {
      font-size: 0.7rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: rgba(212,175,55,0.6);
      margin-bottom: 0.5rem;
    }
    .countdown {
      display: flex; gap: 1.5rem; justify-content: center;
      margin: 1rem 0;
    }
    .countdown-unit {
      text-align: center;
    }
    .countdown-num {
      font-family: 'Cinzel Decorative', serif;
      font-size: 2rem;
      color: var(--gold);
      display: block;
      line-height: 1;
    }
    .countdown-unit-label {
      font-size: 0.6rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(245,240,232,0.4);
      margin-top: 0.3rem;
    }

    /* ===== MERCH ===== */
    #merch {
      padding: 8rem 2rem;
      background: linear-gradient(180deg, var(--midnight) 0%, var(--deep-purple) 50%, var(--midnight) 100%);
    }
    .merch-grid {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.5rem;
    }
    .merch-card {
      background: rgba(26,0,48,0.5);
      border: 1px solid rgba(212,175,55,0.1);
      overflow: hidden;
      transition: all 0.3s;
      cursor: pointer;
    }
    .merch-card:hover {
      border-color: rgba(212,175,55,0.3);
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(0,0,0,0.4);
    }
    .merch-img {
      width: 100%;
      aspect-ratio: 1;
      display: flex; align-items: center; justify-content: center;
      font-size: 4rem;
      background: linear-gradient(135deg, rgba(74,14,120,0.4), rgba(139,0,0,0.2));
      position: relative;
      overflow: hidden;
    }
    .merch-sold-out {
      position: absolute; inset: 0;
      background: rgba(0,0,0,0.6);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Cinzel Decorative', serif;
      font-size: 1rem;
      color: var(--rose);
      letter-spacing: 0.1em;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .merch-card.sold-out .merch-sold-out { opacity: 1; }
    .merch-details {
      padding: 1.2rem;
      border-top: 1px solid rgba(212,175,55,0.1);
    }
    .merch-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.85rem;
      color: var(--cream);
      margin-bottom: 0.3rem;
    }
    .merch-type {
      font-size: 0.7rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: rgba(245,240,232,0.4);
      margin-bottom: 0.8rem;
    }
    .merch-price-row {
      display: flex; align-items: center; justify-content: space-between;
    }
    .merch-price {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1.1rem;
      color: var(--gold);
    }
    .merch-btn {
      font-size: 0.65rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 0.4rem 0.8rem;
      border: 1px solid rgba(212,175,55,0.3);
      color: var(--gold);
      background: transparent;
      cursor: pointer;
      transition: all 0.3s;
    }
    .merch-btn:hover {
      background: rgba(212,175,55,0.1);
      border-color: var(--gold);
    }
    .merch-btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    /* ===== TALENTS SECTION ===== */

    /* ---- CARD DUPLO (irmãos/duo) — formato igual vtuber-card ---- */
    .duo-card {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, rgba(26,0,48,0.85), rgba(13,0,24,0.95));
      border: 1px solid rgba(155,27,110,0.35);
      transition: transform 0.5s ease, box-shadow 0.5s ease, border-color 0.3s ease;
      cursor: pointer;
      border-radius: 12px;
      will-change: transform;
      transform-style: preserve-3d;
    }
    .duo-card:hover {
      border-color: rgba(212,175,55,0.6);
    }
    .duo-card::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(155,27,110,0.05), rgba(74,14,120,0.08));
      opacity: 0; transition: opacity 0.4s;
    }
    .duo-card:hover::before { opacity: 1; }
    /* Área de arte do duo — banner panorâmico */
    .duo-art {
      width: 100%;
      aspect-ratio: 16/9;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      background: #1a0030;
    }
    .duo-art::after {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(to bottom, transparent 55%, rgba(10,0,20,0.85) 100%);
      pointer-events: none;
      z-index: 2;
    }
    /* Imagem panorâmica preenchendo o card */
    .duo-profile-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      position: absolute;
      inset: 0;
      z-index: 1;
      transition: transform 0.5s ease, filter 0.5s ease;
      filter: brightness(0.95);
    }
    .duo-card:hover .duo-profile-img {
      transform: scale(1.04);
      filter: brightness(1.05) drop-shadow(0 0 20px rgba(155,27,110,0.4));
    }
    /* Badge DUO centralizado */
    .duo-badge-duo {
      position: absolute;
      bottom: 1rem; left: 50%;
      transform: translateX(-50%);
      z-index: 6;
      font-size: 0.6rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      padding: 0.3rem 1.2rem;
      border: 1px solid rgba(155,27,110,0.6);
      background: rgba(74,14,120,0.6);
      color: rgba(245,240,232,0.9);
      backdrop-filter: blur(6px);
      white-space: nowrap;
      font-family: 'Josefin Sans', sans-serif;
    }
    /* Partículas decorativas */
    .duo-particles span {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      animation: floatParticle 4s ease-in-out infinite;
    }
    @keyframes floatParticle {
      0%,100% { transform: translateY(0) scale(1); opacity: 0.6; }
      50% { transform: translateY(-10px) scale(1.3); opacity: 1; }
    }
    /* Info section */
    .duo-info {
      padding: 1.2rem 1.5rem 1.4rem;
      border-top: 1px solid rgba(155,27,110,0.2);
    }
    .duo-title-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .duo-names {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1rem;
      color: var(--cream);
      text-shadow: 0 0 20px rgba(155,27,110,0.3);
    }
    .duo-names span {
      color: var(--magenta);
      font-size: 0.85rem;
      margin: 0 0.4rem;
    }
    .duo-alias {
      font-family: 'Crimson Text', serif;
      font-style: italic;
      color: var(--gold);
      font-size: 0.88rem;
      margin-bottom: 0.7rem;
    }
    .duo-desc {
      font-family: 'Crimson Text', serif;
      font-size: 0.92rem;
      line-height: 1.7;
      color: rgba(245,240,232,0.65);
      margin-bottom: 0.9rem;
    }
    .duo-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.6rem;
    }
    .talents-panel { display: none; }
    .talents-panel.active { display: block; }

    /* ===== TABS DE GERAÇÃO ===== */
    .talents-tabs {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }
    .talents-tab {
      position: relative;
      padding: 0.65rem 1.8rem;
      background: transparent;
      border: 1px solid rgba(212,175,55,0.2);
      color: rgba(245,240,232,0.45);
      font-family: 'Josefin Sans', sans-serif;
      font-size: 0.72rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.3s ease;
      clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
      outline: none;
    }
    .talents-tab:hover {
      border-color: rgba(212,175,55,0.5);
      color: rgba(245,240,232,0.8);
      background: rgba(212,175,55,0.06);
      transform: translateY(-2px);
    }
    .talents-tab.active {
      background: linear-gradient(135deg, rgba(155,27,110,0.35), rgba(74,14,120,0.3));
      border-color: rgba(212,175,55,0.6);
      color: var(--gold);
      box-shadow: 0 0 18px rgba(155,27,110,0.3), 0 4px 15px rgba(0,0,0,0.4);
    }
    .talents-tab.active::after {
      content: '';
      position: absolute;
      bottom: -1px; left: 10%; right: 10%;
      height: 2px;
      background: linear-gradient(to right, transparent, var(--gold), transparent);
    }

    /* ===== STAFF SECTION ===== */
    #staff {
      padding: 8rem 2rem;
      background: linear-gradient(180deg, var(--midnight) 0%, rgba(26,0,48,0.5) 50%, var(--midnight) 100%);
    }
    .staff-intro {
      max-width: 700px;
      margin: 0 auto 4rem;
      text-align: center;
    }
    .staff-intro p {
      font-family: 'Crimson Text', serif;
      font-size: 1.1rem;
      font-style: italic;
      color: rgba(245,240,232,0.6);
      line-height: 1.8;
    }
    .staff-owners {
      max-width: 1100px;
      margin: 0 auto 5rem;
    }
    .staff-owners-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.8rem;
      letter-spacing: 0.35em;
      text-transform: uppercase;
      color: var(--gold);
      text-align: center;
      margin-bottom: 2.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }
    .staff-owners-title::before, .staff-owners-title::after {
      content: '';
      height: 1px;
      width: 80px;
      background: linear-gradient(to right, transparent, rgba(212,175,55,0.4));
    }
    .staff-owners-title::after { transform: scaleX(-1); }
    .owners-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
    }
    .owner-card {
      position: relative;
      background: linear-gradient(135deg, rgba(139,0,0,0.12), rgba(74,14,120,0.18), rgba(13,0,24,0.9));
      border: 1px solid rgba(212,175,55,0.2);
      padding: 2.5rem;
      display: flex;
      gap: 1.8rem;
      align-items: flex-start;
      transition: all 0.4s;
      overflow: hidden;
    }
    .owner-card::before {
      content: '';
      position: absolute; top: 0; left: 0;
      width: 3px; height: 100%;
      background: linear-gradient(to bottom, var(--gold), var(--magenta), var(--blood));
    }
    .owner-card::after {
      content: '';
      position: absolute; top: 0; right: 0;
      width: 100%; height: 100%;
      background: radial-gradient(ellipse 60% 60% at 80% 50%, rgba(212,175,55,0.04), transparent);
      pointer-events: none;
    }
    .owner-card:hover {
      border-color: rgba(212,175,55,0.4);
      transform: translateY(-6px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(212,175,55,0.07);
    }
    .owner-avatar {
      width: 90px; height: 90px;
      flex-shrink: 0;
      border: 2px solid rgba(212,175,55,0.3);
      display: flex; align-items: center; justify-content: center;
      font-size: 3.2rem;
      background: linear-gradient(135deg, rgba(74,14,120,0.5), rgba(139,0,0,0.3));
      position: relative;
      filter: drop-shadow(0 0 15px rgba(212,175,55,0.2));
    }
    .owner-crown {
      position: absolute;
      top: -12px; left: 50%;
      transform: translateX(-50%);
      font-size: 1rem;
      filter: drop-shadow(0 0 6px rgba(212,175,55,0.8));
    }
    .owner-body { flex: 1; }
    .owner-role {
      font-size: 0.65rem;
      letter-spacing: 0.35em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 0.4rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .owner-role-dot {
      width: 4px; height: 4px;
      background: var(--gold);
      border-radius: 50%;
      display: inline-block;
    }
    .owner-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1.3rem;
      color: var(--cream);
      margin-bottom: 0.3rem;
    }
    .owner-handle {
      font-family: 'Crimson Text', serif;
      font-style: italic;
      color: rgba(212,175,55,0.6);
      font-size: 0.9rem;
      margin-bottom: 1rem;
    }
    .owner-desc {
      font-family: 'Crimson Text', serif;
      font-size: 0.95rem;
      line-height: 1.7;
      color: rgba(245,240,232,0.65);
      margin-bottom: 1.2rem;
    }
    .owner-skills {
      display: flex; flex-wrap: wrap; gap: 0.4rem;
      margin-bottom: 1.2rem;
    }
    .skill-tag {
      font-size: 0.6rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 0.25rem 0.65rem;
      border: 1px solid rgba(212,175,55,0.25);
      color: rgba(212,175,55,0.7);
      background: rgba(212,175,55,0.05);
    }
    .owner-socials {
      display: flex; gap: 0.6rem;
    }

    /* Staff Team Grid */
    .staff-team {
      max-width: 1100px;
      margin: 0 auto;
    }
    .team-dept {
      margin-bottom: 3.5rem;
    }
    .dept-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.75rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: rgba(245,240,232,0.35);
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .dept-title::after {
      content: '';
      flex: 1;
      height: 1px;
      background: linear-gradient(to right, rgba(212,175,55,0.15), transparent);
    }
    .dept-icon { color: var(--gold); }
    .team-row {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 1rem;
    }
    .staff-card {
      background: rgba(13,0,24,0.7);
      border: 1px solid rgba(212,175,55,0.08);
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.2rem;
      transition: all 0.3s;
      position: relative;
      overflow: hidden;
    }
    .staff-card::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(155,27,110,0.05), transparent);
      opacity: 0;
      transition: opacity 0.3s;
    }
    .staff-card:hover {
      border-color: rgba(212,175,55,0.2);
      transform: translateY(-3px);
      box-shadow: 0 8px 30px rgba(0,0,0,0.3);
    }
    .staff-card:hover::before { opacity: 1; }
    .staff-avatar-sm {
      width: 52px; height: 52px;
      flex-shrink: 0;
      border: 1px solid rgba(212,175,55,0.2);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.8rem;
      background: rgba(74,14,120,0.2);
    }
    .staff-info { flex: 1; }
    .staff-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.8rem;
      color: var(--cream);
      margin-bottom: 0.2rem;
    }
    .staff-role-tag {
      font-size: 0.62rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(245,240,232,0.35);
      margin-bottom: 0.5rem;
    }
    .staff-status {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.6rem;
      letter-spacing: 0.1em;
    }
    .status-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
    }
    .status-online .status-dot { background: #4ade80; box-shadow: 0 0 6px rgba(74,222,128,0.6); }
    .status-busy .status-dot { background: #facc15; box-shadow: 0 0 6px rgba(250,204,21,0.6); }
    .status-away .status-dot { background: var(--silver); }
    .status-online { color: #4ade80; }
    .status-busy { color: #facc15; }
    .status-away { color: var(--silver); }

    /* ===== STREAM SCHEDULE ===== */
    #schedule {
      padding: 8rem 2rem;
      background: var(--midnight);
    }
    .schedule-content {
      max-width: 900px;
      margin: 0 auto;
    }
    .schedule-table {
      width: 100%;
      border-collapse: collapse;
    }
    .schedule-row {
      border-bottom: 1px solid rgba(212,175,55,0.08);
      transition: background 0.3s;
    }
    .schedule-row:hover {
      background: rgba(74,14,120,0.1);
    }
    .schedule-row td {
      padding: 1.2rem 1rem;
      font-size: 0.9rem;
    }
    .sch-day {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.75rem;
      color: var(--gold);
      width: 100px;
      letter-spacing: 0.1em;
    }
    .sch-time {
      color: rgba(245,240,232,0.5);
      font-size: 0.8rem;
      width: 80px;
    }
    .sch-streamer {
      display: flex; align-items: center; gap: 0.8rem;
    }
    .sch-avatar {
      width: 32px; height: 32px;
      border-radius: 50%;
      border: 1px solid rgba(212,175,55,0.3);
      display: flex; align-items: center; justify-content: center;
      font-size: 1rem;
      background: rgba(74,14,120,0.3);
    }
    .sch-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.8rem;
      color: var(--cream);
    }
    .sch-content {
      font-family: 'Crimson Text', serif;
      color: rgba(245,240,232,0.6);
      font-size: 0.95rem;
    }
    .sch-platform {
      text-align: right;
    }
    .platform-badge {
      display: inline-flex;
      align-items: center; gap: 0.4rem;
      font-size: 0.65rem;
      letter-spacing: 0.1em;
      padding: 0.3rem 0.6rem;
      border: 1px solid;
    }
    .platform-yt { color: #ff0000; border-color: rgba(255,0,0,0.3); background: rgba(255,0,0,0.05); }
    .platform-tw { color: #9146ff; border-color: rgba(145,70,255,0.3); background: rgba(145,70,255,0.05); }
    .platform-kick { color: #53fc18; border-color: rgba(83,252,24,0.3); background: rgba(83,252,24,0.05); }

    /* ===== NEWSLETTER ===== */
    #newsletter {
      padding: 5rem 2rem;
      background: linear-gradient(135deg, rgba(139,0,0,0.15), rgba(74,14,120,0.2));
      border-top: 1px solid rgba(212,175,55,0.1);
      border-bottom: 1px solid rgba(212,175,55,0.1);
    }
    .newsletter-content {
      max-width: 600px;
      margin: 0 auto;
      text-align: center;
    }
    .newsletter-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(1.5rem, 4vw, 2.2rem);
      margin-bottom: 0.8rem;
      background: linear-gradient(135deg, var(--gold), var(--rose));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .newsletter-sub {
      font-family: 'Crimson Text', serif;
      font-size: 1rem;
      font-style: italic;
      color: rgba(245,240,232,0.6);
      margin-bottom: 2rem;
    }
    .newsletter-form {
      display: flex;
      gap: 0;
      max-width: 460px;
      margin: 0 auto;
    }
    .newsletter-input {
      flex: 1;
      padding: 0.85rem 1.2rem;
      background: rgba(13,0,24,0.8);
      border: 1px solid rgba(212,175,55,0.2);
      border-right: none;
      color: var(--cream);
      font-family: 'Josefin Sans', sans-serif;
      font-size: 0.85rem;
      outline: none;
    }
    .newsletter-input::placeholder { color: rgba(245,240,232,0.3); }
    .newsletter-input:focus { border-color: rgba(212,175,55,0.5); }
    .newsletter-submit {
      padding: 0.85rem 1.5rem;
      background: linear-gradient(135deg, var(--blood), var(--magenta));
      border: 1px solid rgba(212,175,55,0.2);
      color: var(--cream);
      font-family: 'Josefin Sans', sans-serif;
      font-size: 0.75rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.3s;
    }
    .newsletter-submit:hover {
      background: linear-gradient(135deg, var(--magenta), var(--blood));
      box-shadow: 0 0 20px rgba(155,27,110,0.4);
    }
    .newsletter-note {
      font-size: 0.7rem;
      color: rgba(245,240,232,0.3);
      margin-top: 1rem;
      letter-spacing: 0.1em;
    }

    /* ===== FOOTER ===== */
    footer {
      padding: 5rem 2rem 2rem;
      background: rgba(5,0,10,0.98);
      border-top: 1px solid rgba(212,175,55,0.1);
    }
    .footer-grid {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 3rem;
      margin-bottom: 4rem;
    }
    .footer-brand .footer-logo {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1.2rem;
      font-weight: 900;
      background: linear-gradient(135deg, var(--gold), var(--rose));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: block;
      margin-bottom: 1rem;
    }
    .footer-brand p {
      font-family: 'Crimson Text', serif;
      font-size: 0.95rem;
      line-height: 1.7;
      color: rgba(245,240,232,0.45);
      margin-bottom: 1.5rem;
    }
    .footer-socials {
      display: flex; gap: 0.8rem;
    }
    .footer-social-btn {
      width: 36px; height: 36px;
      border: 1px solid rgba(212,175,55,0.15);
      display: flex; align-items: center; justify-content: center;
      color: rgba(245,240,232,0.4);
      text-decoration: none;
      transition: all 0.3s;
      font-size: 0.85rem;
    }
    .footer-social-btn:hover {
      border-color: var(--gold);
      color: var(--gold);
      background: rgba(212,175,55,0.08);
    }
    .footer-col h4 {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.75rem;
      color: var(--gold);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      margin-bottom: 1.2rem;
    }
    .footer-col ul { list-style: none; }
    .footer-col ul li { margin-bottom: 0.6rem; }
    .footer-col ul li a {
      color: rgba(245,240,232,0.45);
      text-decoration: none;
      font-size: 0.85rem;
      transition: color 0.3s;
    }
    .footer-col ul li a:hover { color: var(--cream); }
    .footer-bottom {
      max-width: 1100px;
      margin: 0 auto;
      padding-top: 2rem;
      border-top: 1px solid rgba(212,175,55,0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .footer-bottom p {
      font-size: 0.75rem;
      color: rgba(245,240,232,0.25);
      letter-spacing: 0.1em;
    }
    .footer-bottom span { color: var(--rose); }

    /* ===== MODAL ===== */
    .modal-overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.85);
      backdrop-filter: blur(10px);
      z-index: 9000;
      display: flex; align-items: center; justify-content: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s;
    }
    .modal-overlay.active {
      opacity: 1;
      pointer-events: all;
    }
    .modal {
      background: linear-gradient(135deg, rgba(26,0,48,0.98), rgba(13,0,24,0.98));
      border: 1px solid rgba(212,175,55,0.25);
      max-width: 600px;
      width: 90%;
      padding: 3rem;
      position: relative;
      transform: translateY(20px) scale(0.95);
      transition: transform 0.3s;
    }
    .modal-overlay.active .modal {
      transform: translateY(0) scale(1);
    }
    .modal-close {
      position: absolute; top: 1rem; right: 1rem;
      width: 32px; height: 32px;
      border: 1px solid rgba(212,175,55,0.2);
      background: transparent;
      color: rgba(245,240,232,0.5);
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.3s;
    }
    .modal-close:hover { color: var(--gold); border-color: var(--gold); }
    .modal-tag {
      font-size: 0.7rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 0.5rem;
    }
    .modal-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1.8rem;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, var(--cream), var(--gold));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .modal-subtitle {
      font-family: 'Crimson Text', serif;
      font-style: italic;
      color: var(--gold);
      margin-bottom: 1.5rem;
    }
    .modal-desc {
      font-family: 'Crimson Text', serif;
      font-size: 1.05rem;
      line-height: 1.7;
      color: rgba(245,240,232,0.7);
      margin-bottom: 1.5rem;
    }
    .modal-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.5rem; }
    .modal-footer {
      display: flex; align-items: center; justify-content: space-between;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(212,175,55,0.1);
    }
    .modal-subs {
      font-family: 'Cinzel Decorative', serif;
      font-size: 0.9rem;
      color: var(--gold);
    }
    .modal-debut {
      font-size: 0.75rem;
      color: rgba(245,240,232,0.4);
      letter-spacing: 0.1em;
    }

    /* ===== TOAST ===== */
    .toast {
      position: fixed; bottom: 2rem; right: 2rem;
      background: rgba(26,0,48,0.95);
      border: 1px solid rgba(212,175,55,0.3);
      padding: 1rem 1.5rem;
      z-index: 99998;
      display: flex; align-items: center; gap: 0.8rem;
      transform: translateX(110%);
      transition: transform 0.4s ease;
      max-width: 300px;
    }
    .toast.show { transform: translateX(0); }
    .toast i { color: var(--gold); }
    .toast-msg { font-size: 0.85rem; color: rgba(245,240,232,0.85); }

    /* ===== MOBILE NAV ===== */
    .mobile-nav {
      position: fixed; inset: 0;
      background: rgba(13,0,24,0.98);
      backdrop-filter: blur(20px);
      z-index: 999;
      display: flex; align-items: center; justify-content: center;
      flex-direction: column; gap: 2rem;
      transform: translateX(100%);
      transition: transform 0.4s ease;
    }
    .mobile-nav.open { transform: translateX(0); }
    .mobile-nav a {
      font-family: 'Cinzel Decorative', serif;
      font-size: 1.5rem;
      color: rgba(245,240,232,0.8);
      text-decoration: none;
      letter-spacing: 0.1em;
      transition: color 0.3s;
    }
    .mobile-nav a:hover { color: var(--gold); }

    /* ===== ANIMATIONS ===== */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes rabbitFloat {
      0%, 100% { transform: translateY(0) rotate(-3deg); }
      50% { transform: translateY(-15px) rotate(3deg); }
    }
    @keyframes scrollPulse {
      0%, 100% { opacity: 1; transform: scaleY(1); }
      50% { opacity: 0.3; transform: scaleY(0.5); }
    }
    @keyframes marqueeScroll {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }
    @keyframes floatSym {
      0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
    }
    @keyframes livePulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
    @keyframes glitch {
      0%, 100% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); transform: translate(0); }
      20% { clip-path: polygon(0 10%, 100% 10%, 100% 60%, 0 60%); transform: translate(-3px, 3px); }
      40% { clip-path: polygon(0 40%, 100% 40%, 100% 80%, 0 80%); transform: translate(3px, -3px); }
      60% { clip-path: polygon(0 0, 100% 0, 100% 30%, 0 30%); transform: translate(3px, 3px); }
      80% { clip-path: polygon(0 70%, 100% 70%, 100% 100%, 0 100%); transform: translate(-3px, -3px); }
    }
    .glitch-text {
      position: relative;
    }
    .glitch-text::before, .glitch-text::after {
      content: attr(data-text);
      position: absolute;
      top: 0; left: 0;
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(2.5rem, 8vw, 6rem);
      font-weight: 900;
      width: 100%;
    }
    .glitch-text::before {
      color: var(--rose);
      animation: glitch 3s infinite;
      opacity: 0.5;
    }
    .glitch-text::after {
      color: var(--glitch-green);
      animation: glitch 3s infinite 0.1s;
      opacity: 0.3;
    }

    /* ===== SCROLL REVEAL ===== */
    .reveal {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.8s ease, transform 0.8s ease;
    }
    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .reveal-delay-1 { transition-delay: 0.1s; }
    .reveal-delay-2 { transition-delay: 0.2s; }
    .reveal-delay-3 { transition-delay: 0.3s; }
    .reveal-delay-4 { transition-delay: 0.4s; }

    /* ===== RESPONSIVE ===== */
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .menu-toggle { display: block; color: var(--gold); font-size: 1.2rem; cursor: pointer; border: none; background: none; }
      .lore-container { grid-template-columns: 1fr; }
      .lore-card { width: 260px; height: 340px; }
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .requirements { grid-template-columns: 1fr; }
      .hero-title { font-size: clamp(2rem, 10vw, 4rem); }
      .footer-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

<!-- Custom Cursor -->
<div class="cursor" id="cursor"></div>

<!-- Particles Canvas -->
<canvas id="particles-canvas"></canvas>

<!-- Mobile Nav -->
<div class="mobile-nav" id="mobileNav">
  <a href="#lore" onclick="closeMobile()">Lore</a>
  <a href="#talents" onclick="closeMobile()">Talents</a>
  <a href="#staff" onclick="closeMobile()">Staff</a>
  <a href="#wonderland" onclick="closeMobile()">Wonderland</a>
  <a href="#schedule" onclick="closeMobile()">Schedule</a>
  <a href="#auditions" onclick="closeMobile()">Audições</a>
  <a href="#merch" onclick="closeMobile()">Merch</a>
</div>

<!-- Navigation -->
<nav id="mainNav">
  <a href="#" class="nav-logo"><img src="/static/tcb-logo.png" alt="TCB" class="nav-logo-img" /> The Cursed Bunnies</a>
  <ul class="nav-links">
    <li><a href="#lore">Lore</a></li>
    <li><a href="#talents">Talents</a></li>
    <li><a href="#staff">Staff</a></li>
    <li><a href="#wonderland">Wonderland</a></li>
    <li><a href="#schedule">Schedule</a></li>
    <li><a href="#auditions">Audições</a></li>
    <li><a href="#merch">Merch</a></li>
    <li><a href="#auditions" class="nav-cta">Junte-se a nós</a></li>
  </ul>
  <button class="menu-toggle" id="menuToggle" aria-label="Menu">
    <i class="fas fa-bars"></i>
  </button>
</nav>

<!-- ===== HERO ===== -->
<section id="hero">
  <div class="hero-bg"></div>
  <div class="hero-grid"></div>

  <!-- Floating symbols -->
  <div class="floating-symbol" style="font-size:8rem;left:5%;animation-duration:12s;animation-delay:0s;">♠</div>
  <div class="floating-symbol" style="font-size:5rem;left:88%;animation-duration:15s;animation-delay:2s;">♣</div>
  <div class="floating-symbol" style="font-size:6rem;left:15%;animation-duration:18s;animation-delay:5s;">🃏</div>
  <div class="floating-symbol" style="font-size:4rem;left:75%;animation-duration:10s;animation-delay:8s;">♦</div>
  <div class="floating-symbol" style="font-size:9rem;left:50%;animation-duration:20s;animation-delay:3s;">🐰</div>
  <div class="floating-symbol" style="font-size:3rem;left:35%;animation-duration:14s;animation-delay:6s;">✦</div>
  <div class="floating-symbol" style="font-size:7rem;left:65%;animation-duration:16s;animation-delay:1s;">♥</div>

  <div class="hero-content">
    <p class="hero-eyebrow">✦ Agência VTuber • Est. 2024 ✦</p>

    <h1 class="hero-title glitch-text" data-text="CURSED BUNNIES">
      <span class="the">THE</span>
      <span class="cursed">CURSED</span>
      <span class="bunnies">BUNNIES</span>
    </h1>

    <div class="hero-divider">
      <span></span>
      <i class="fas fa-skull"></i>
      <span></span>
    </div>

    <p class="hero-subtitle">
      "Não siga o coelho branco — siga os amaldiçoados."<br/>
      Onde a loucura do Wonderland encontra o caos das telas.
    </p>

    <div class="hero-btns">
      <a href="#roster" class="btn-primary">
        <i class="fas fa-crown mr-2"></i> Conhecer o Elenco
      </a>
      <a href="#auditions" class="btn-secondary">
        <i class="fas fa-feather-alt mr-2"></i> Audições Abertas
      </a>
    </div>
  </div>

  <div class="hero-scroll">
    <div class="scroll-line"></div>
    <span>scroll</span>
  </div>
</section>

<!-- ===== MARQUEE ===== -->
<div class="marquee-section">
  <div class="marquee-track" id="marqueeTrack">
    <span class="marquee-item"><i class="fas fa-skull"></i> The Cursed Bunnies</span>
    <span class="marquee-item"><i class="fas fa-heart"></i> VTuber Agency</span>
    <span class="marquee-item"><i class="fas fa-star"></i> Gothic Wonderland</span>
    <span class="marquee-item"><i class="fas fa-moon"></i> Streaming Since 2024</span>
    <span class="marquee-item"><i class="fas fa-crow"></i> Curiouser & Curiouser</span>
    <span class="marquee-item"><i class="fas fa-gem"></i> We're All Mad Here</span>
    <span class="marquee-item"><i class="fas fa-skull"></i> The Cursed Bunnies</span>
    <span class="marquee-item"><i class="fas fa-heart"></i> VTuber Agency</span>
    <span class="marquee-item"><i class="fas fa-star"></i> Gothic Wonderland</span>
    <span class="marquee-item"><i class="fas fa-moon"></i> Streaming Since 2024</span>
    <span class="marquee-item"><i class="fas fa-crow"></i> Curiouser & Curiouser</span>
    <span class="marquee-item"><i class="fas fa-gem"></i> We're All Mad Here</span>
  </div>
</div>

<!-- ===== LORE ===== -->
<section id="lore">
  <div class="lore-container">
    <div class="lore-visual reveal">
      <div class="lore-card">
        <div class="lore-corner tl"></div>
        <div class="lore-corner tr"></div>
        <div class="lore-corner bl"></div>
        <div class="lore-corner br"></div>
        <div class="lore-card-inner">
          <div class="lore-rabbit">🐰</div>
          <div class="lore-card-title">TCB</div>
          <div class="lore-card-sub">Est. 2024 • Wonderland Division</div>
        </div>
      </div>
    </div>

    <div class="lore-text reveal reveal-delay-2">
      <div class="section-tag">✦ Nossa História</div>
      <h2>Bem-vindo ao<br/>Lado Amaldiçoado</h2>
      <p>
        Em algum lugar entre o fundo do buraco do coelho e o lado de lá do espelho, 
        nasceu The Cursed Bunnies — uma agência onde modelos virtuais não apenas 
        transmitem, mas <em>assombram</em> as telas.
      </p>
      <p>
        Fundada por aqueles que se perderam no Wonderland e decidiram ficar, nossa 
        agência abraça a escuridão, o teatral e o absolutamente peculiar. Aqui, a 
        loucura não é um bug — é o <strong>recurso principal</strong>.
      </p>
      <p>
        Cada membro carrega uma maldição única, uma estética inconfundível e o talento 
        de transformar qualquer stream em um espetáculo do outro mundo.
      </p>

      <div class="lore-stats">
        <div class="stat-card">
          <div class="stat-number">8</div>
          <div class="stat-label">Talents</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">1.2M</div>
          <div class="stat-label">Seguidores</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">500+</div>
          <div class="stat-label">Streams</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== TALENTS ===== -->
<section id="talents">
  <div class="section-header reveal">
    <span class="section-tag">✦ Nossos Talentos</span>
    <h2 class="section-title">Os Amaldiçoados</h2>
    <div class="section-line"><i class="fas fa-skull"></i></div>
    <p style="font-family:'Crimson Text',serif;font-style:italic;color:rgba(245,240,232,0.5);margin-top:1rem;font-size:1rem;">
      Cada um carregando uma maldição única. Clique para conhecer sua história.
    </p>
  </div>

  <!-- Tabs -->
  <div class="talents-tabs reveal">
    <button class="talents-tab active" onclick="switchTab('gen1', this)">✦ 1ª Geração</button>
    <button class="talents-tab" onclick="switchTab('gen2', this)">✦ 2ª Geração</button>
    <button class="talents-tab" onclick="switchTab('all', this)">✦ Todos</button>
  </div>

  <!-- GEN 1 -->
  <div class="talents-panel active" id="panel-gen1">
    <div class="roster-grid">

      <!-- ===== CARD DUPLO: JURAKOTO & JUJU ===== -->
      <div class="duo-card reveal" onclick="openModal('jurajuju')">
        <div class="card-foil"></div>
        <div class="duo-art">
          <!-- Imagem panorâmica dos dois -->
          <img src="/static/jurajuju-full.png" alt="Jurakoto & Juju"
            class="duo-profile-img"
            loading="eager"
          />
          <!-- Nomes em overlay no canto inferior -->
          <span style="position:absolute;bottom:0.9rem;left:1rem;z-index:6;font-family:'Josefin Sans',sans-serif;font-size:0.6rem;letter-spacing:0.18em;color:rgba(245,240,232,0.75);text-transform:uppercase;text-shadow:0 0 8px rgba(0,0,0,0.9);">Juju</span>
          <span style="position:absolute;bottom:0.9rem;right:1rem;z-index:6;font-family:'Josefin Sans',sans-serif;font-size:0.6rem;letter-spacing:0.18em;color:rgba(245,240,232,0.75);text-transform:uppercase;text-shadow:0 0 8px rgba(0,0,0,0.9);">Jurakoto</span>
          <!-- Badge Duo centralizado no topo -->
          <span class="duo-badge-duo" style="bottom:auto;top:0.8rem;">✦ Duo • Gen 1</span>
        </div>
        <!-- Informações -->
        <div class="duo-info">
          <div class="duo-title-row">
            <div class="duo-names">Jurakoto <span>&</span> Juju</div>
            <div class="vtuber-tags" style="margin:0;">
              <span class="tag">Duo</span>
              <span class="tag">Dark Sci-Fi</span>
              <span class="tag">Irmãs</span>
            </div>
          </div>
          <div class="duo-alias">"Os Experimentos do Além-Espelho"</div>
          <p class="duo-desc">
            Dois corpos. Uma maldição. Vítimas de experimentos que cruzaram os limites do que deveria existir —
            no Wonderland, finalmente encontraram um lugar onde ser amaldiçoado é ser livre.
          </p>
          <div class="duo-footer">
            <div class="vtuber-tags" style="margin:0;">
              <span class="tag">Gameplay</span>
              <span class="tag">Lore</span>
              <span class="tag">Colabs</span>
            </div>
            <div style="display:flex;gap:0.5rem;align-items:center;">
              <a href="https://www.tiktok.com/@jurakoto" target="_blank" class="social-btn" title="TikTok" onclick="event.stopPropagation()"><i class="fab fa-tiktok"></i></a>
            </div>
          </div>
        </div>
      </div>
      <!-- ===== FIM CARD DUPLO ===== -->
      <div class="vtuber-card reveal" onclick="openModal('mora')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(139,0,0,0.3),rgba(74,14,120,0.4));">
          <div class="vtuber-art-bg" style="background:radial-gradient(circle,rgba(139,0,0,0.2),transparent);"></div>
          <span class="vtuber-emoji">🐰</span>
          <span class="vtuber-badge badge-live">● Live</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Mora Nightshade</div>
          <div class="vtuber-alias">"A Rainha Sem Coração"</div>
          <div class="vtuber-tags"><span class="tag">RPG</span><span class="tag">Horror</span><span class="tag">ASMR</span></div>
          <div class="vtuber-social">
            <a href="#" class="social-btn"><i class="fab fa-youtube"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitch"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
          </div>
          <div class="vtuber-sub"><span class="sub-count">487K</span> assinantes</div>
        </div>
      </div>

      <div class="vtuber-card reveal reveal-delay-1" onclick="openModal('carver')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(100,0,80,0.4),rgba(50,0,90,0.5));">
          <div class="vtuber-art-bg" style="background:radial-gradient(circle,rgba(100,0,80,0.3),transparent);"></div>
          <span class="vtuber-emoji">🕷️</span>
          <span class="vtuber-badge badge-live">● Live</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Carver Grimwick</div>
          <div class="vtuber-alias">"O Escultor de Pesadelos"</div>
          <div class="vtuber-tags"><span class="tag">FPS</span><span class="tag">Chaotic</span><span class="tag">Músico</span></div>
          <div class="vtuber-social">
            <a href="#" class="social-btn"><i class="fab fa-youtube"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitch"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
          </div>
          <div class="vtuber-sub"><span class="sub-count">321K</span> assinantes</div>
        </div>
      </div>

      <div class="vtuber-card reveal reveal-delay-2" onclick="openModal('thorn')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(20,60,0,0.3),rgba(50,20,80,0.4));">
          <div class="vtuber-art-bg" style="background:radial-gradient(circle,rgba(20,80,0,0.2),transparent);"></div>
          <span class="vtuber-emoji">🌹</span>
          <span class="vtuber-badge badge-hiatus">◌ Hiatus</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Thorn Everbloom</div>
          <div class="vtuber-alias">"A Jardineira do Caos"</div>
          <div class="vtuber-tags"><span class="tag">Cozy</span><span class="tag">Nature</span><span class="tag">Art</span></div>
          <div class="vtuber-social">
            <a href="#" class="social-btn"><i class="fab fa-youtube"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitch"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
          </div>
          <div class="vtuber-sub"><span class="sub-count">89K</span> assinantes</div>
        </div>
      </div>
    </div>
  </div>

  <!-- GEN 2 -->
  <div class="talents-panel" id="panel-gen2">
    <div class="roster-grid">
      <div class="vtuber-card reveal" onclick="openModal('hex')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(74,14,120,0.4),rgba(30,0,60,0.5));">
          <div class="vtuber-art-bg" style="background:radial-gradient(circle,rgba(74,14,120,0.3),transparent);"></div>
          <span class="vtuber-emoji">🦇</span>
          <span class="vtuber-badge badge-new">★ New</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Hex Dollmaker</div>
          <div class="vtuber-alias">"A Costureira dos Sonhos"</div>
          <div class="vtuber-tags"><span class="tag">Criativo</span><span class="tag">Minecraft</span><span class="tag">Lore</span></div>
          <div class="vtuber-social">
            <a href="#" class="social-btn"><i class="fab fa-youtube"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitch"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
          </div>
          <div class="vtuber-sub"><span class="sub-count">203K</span> assinantes</div>
        </div>
      </div>

      <div class="vtuber-card reveal reveal-delay-1" onclick="openModal('sable')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(0,30,60,0.5),rgba(74,14,120,0.3));">
          <div class="vtuber-art-bg" style="background:radial-gradient(circle,rgba(0,50,100,0.2),transparent);"></div>
          <span class="vtuber-emoji">🌙</span>
          <span class="vtuber-badge badge-new">★ New</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Sable Lunaris</div>
          <div class="vtuber-alias">"A Cantora da Lua Negra"</div>
          <div class="vtuber-tags"><span class="tag">Karaokê</span><span class="tag">VN</span><span class="tag">Cute</span></div>
          <div class="vtuber-social">
            <a href="#" class="social-btn"><i class="fab fa-youtube"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitch"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
          </div>
          <div class="vtuber-sub"><span class="sub-count">156K</span> assinantes</div>
        </div>
      </div>

      <div class="vtuber-card reveal reveal-delay-2" onclick="openModal('vex')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(50,0,80,0.5),rgba(80,20,0,0.3));">
          <div class="vtuber-art-bg" style="background:radial-gradient(circle,rgba(80,0,120,0.2),transparent);"></div>
          <span class="vtuber-emoji">🎭</span>
          <span class="vtuber-badge badge-new">★ New</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Vex Mirrorborn</div>
          <div class="vtuber-alias">"O Ator do Lado Sombrio"</div>
          <div class="vtuber-tags"><span class="tag">Roleplay</span><span class="tag">Debate</span><span class="tag">IRL</span></div>
          <div class="vtuber-social">
            <a href="#" class="social-btn"><i class="fab fa-youtube"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitch"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
          </div>
          <div class="vtuber-sub"><span class="sub-count">71K</span> assinantes</div>
        </div>
      </div>

      <!-- TEASER -->
      <div class="vtuber-card reveal reveal-delay-3" style="cursor:default;">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(13,0,24,0.9),rgba(26,0,48,0.8));">
          <span style="font-size:5rem;opacity:0.1;">?</span>
          <span class="vtuber-badge badge-new" style="top:50%;right:50%;transform:translate(50%,-50%);">Em Breve</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name" style="color:rgba(245,240,232,0.15);">???</div>
          <div class="vtuber-alias" style="color:rgba(212,175,55,0.15);">"Identidade Redacted"</div>
          <div class="vtuber-sub" style="color:var(--gold);font-style:italic;">Debut em breve...</div>
        </div>
      </div>
    </div>
  </div>

  <!-- ALL -->
  <div class="talents-panel" id="panel-all">
    <div class="roster-grid">
      <!-- Card duo no painel todos -->
      <div class="duo-card reveal" onclick="openModal('jurajuju')">
        <div class="card-foil"></div>
        <div class="duo-art">
          <img src="/static/jurajuju-full.png" alt="Jurakoto & Juju" class="duo-profile-img" loading="eager" />
          <span style="position:absolute;bottom:0.9rem;left:1rem;z-index:6;font-family:'Josefin Sans',sans-serif;font-size:0.6rem;letter-spacing:0.18em;color:rgba(245,240,232,0.75);text-transform:uppercase;text-shadow:0 0 8px rgba(0,0,0,0.9);">Juju</span>
          <span style="position:absolute;bottom:0.9rem;right:1rem;z-index:6;font-family:'Josefin Sans',sans-serif;font-size:0.6rem;letter-spacing:0.18em;color:rgba(245,240,232,0.75);text-transform:uppercase;text-shadow:0 0 8px rgba(0,0,0,0.9);">Jurakoto</span>
          <span class="duo-badge-duo" style="bottom:auto;top:0.8rem;">✦ Duo • Gen 1</span>
        </div>
        <div class="duo-info">
          <div class="duo-title-row">
            <div class="duo-names">Jurakoto <span>&</span> Juju</div>
            <div class="vtuber-tags" style="margin:0;"><span class="tag">Gen 1</span><span class="tag">Duo</span><span class="tag">Dark Sci-Fi</span></div>
          </div>
          <div class="duo-alias">"Os Experimentos do Além-Espelho"</div>
        </div>
      </div>
            <div class="vtuber-card reveal" onclick="openModal('mora')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(139,0,0,0.3),rgba(74,14,120,0.4));">
          <span class="vtuber-emoji">🐰</span><span class="vtuber-badge badge-live">● Live</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Mora Nightshade</div>
          <div class="vtuber-alias">"A Rainha Sem Coração"</div>
          <div class="vtuber-tags"><span class="tag">Gen 1</span><span class="tag">RPG</span><span class="tag">Horror</span></div>
          <div class="vtuber-sub"><span class="sub-count">487K</span> assinantes</div>
        </div>
      </div>
      <div class="vtuber-card reveal reveal-delay-1" onclick="openModal('carver')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(100,0,80,0.4),rgba(50,0,90,0.5));">
          <span class="vtuber-emoji">🕷️</span><span class="vtuber-badge badge-live">● Live</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Carver Grimwick</div>
          <div class="vtuber-alias">"O Escultor de Pesadelos"</div>
          <div class="vtuber-tags"><span class="tag">Gen 1</span><span class="tag">FPS</span><span class="tag">Músico</span></div>
          <div class="vtuber-sub"><span class="sub-count">321K</span> assinantes</div>
        </div>
      </div>
      <div class="vtuber-card reveal reveal-delay-2" onclick="openModal('thorn')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(20,60,0,0.3),rgba(50,20,80,0.4));">
          <span class="vtuber-emoji">🌹</span><span class="vtuber-badge badge-hiatus">◌ Hiatus</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Thorn Everbloom</div>
          <div class="vtuber-alias">"A Jardineira do Caos"</div>
          <div class="vtuber-tags"><span class="tag">Gen 1</span><span class="tag">Art</span><span class="tag">Cozy</span></div>
          <div class="vtuber-sub"><span class="sub-count">89K</span> assinantes</div>
        </div>
      </div>
      <div class="vtuber-card reveal reveal-delay-3" onclick="openModal('hex')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(74,14,120,0.4),rgba(30,0,60,0.5));">
          <span class="vtuber-emoji">🦇</span><span class="vtuber-badge badge-new">★ New</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Hex Dollmaker</div>
          <div class="vtuber-alias">"A Costureira dos Sonhos"</div>
          <div class="vtuber-tags"><span class="tag">Gen 2</span><span class="tag">Criativo</span><span class="tag">Lore</span></div>
          <div class="vtuber-sub"><span class="sub-count">203K</span> assinantes</div>
        </div>
      </div>
      <div class="vtuber-card reveal reveal-delay-1" onclick="openModal('sable')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(0,30,60,0.5),rgba(74,14,120,0.3));">
          <span class="vtuber-emoji">🌙</span><span class="vtuber-badge badge-new">★ New</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Sable Lunaris</div>
          <div class="vtuber-alias">"A Cantora da Lua Negra"</div>
          <div class="vtuber-tags"><span class="tag">Gen 2</span><span class="tag">Karaokê</span><span class="tag">VN</span></div>
          <div class="vtuber-sub"><span class="sub-count">156K</span> assinantes</div>
        </div>
      </div>
      <div class="vtuber-card reveal reveal-delay-2" onclick="openModal('vex')">
        <div class="card-foil"></div>
        <div class="card-border"></div>
        <div class="vtuber-art" style="background:linear-gradient(135deg,rgba(50,0,80,0.5),rgba(80,20,0,0.3));">
          <span class="vtuber-emoji">🎭</span><span class="vtuber-badge badge-new">★ New</span>
        </div>
        <div class="vtuber-info">
          <div class="vtuber-name">Vex Mirrorborn</div>
          <div class="vtuber-alias">"O Ator do Lado Sombrio"</div>
          <div class="vtuber-tags"><span class="tag">Gen 2</span><span class="tag">Roleplay</span><span class="tag">Debate</span></div>
          <div class="vtuber-sub"><span class="sub-count">71K</span> assinantes</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== STAFF ===== -->
<section id="staff">
  <div class="section-header reveal">
    <span class="section-tag">✦ Por Trás do Espelho</span>
    <h2 class="section-title">A Corte Oculta</h2>
    <div class="section-line"><i class="fas fa-crown"></i></div>
  </div>

  <div class="staff-intro reveal">
    <p>
      Por trás de cada stream, cada debut e cada momento mágico existe uma equipe que vive
      no lado mais sombrio do Wonderland — trabalhando nas sombras para que a magia nunca pare.
      Conheça os arquitetos do caos.
    </p>
  </div>

  <!-- OWNERS -->
  <div class="staff-owners">
    <div class="staff-owners-title reveal">
      <i class="fas fa-crown" style="color:var(--gold);"></i>
      Fundação &amp; Liderança
    </div>
    <div class="owners-grid">

      <!-- VIRØ-KXY -->
      <div class="owner-card reveal">
        <div class="owner-avatar" style="background:linear-gradient(135deg,rgba(139,0,0,0.5),rgba(20,20,20,0.8));font-size:2.8rem;letter-spacing:-4px;">
          🤖🩸
          <span class="owner-crown">♛</span>
        </div>
        <div class="owner-body">
          <div class="owner-role"><span class="owner-role-dot"></span>Fundadora &amp; CEO</div>
          <div class="owner-name" style="font-size:1.15rem;letter-spacing:0.05em;">VIRØ-KXY</div>
          <div class="owner-handle">@virokzynha</div>
          <p class="owner-desc">
            Não entrou no Wonderland — ela o <em>compilou</em>. VIRØ-KXY é o sistema operacional da TCB: parte código, parte sangue, inteiramente imparável. Enquanto o mundo dorme, ela está debugando a realidade e reescrevendo as regras do jogo VTuber com uma frieza que faz flores murcharem e timelines tremerem.
            Criadora da maldição. Arquiteta do caos. A razão de tudo isso existir.
          </p>
          <div class="owner-skills">
            <span class="skill-tag">Fundadora</span>
            <span class="skill-tag">Estratégia</span>
            <span class="skill-tag">Visão Criativa</span>
            <span class="skill-tag">VTuber</span>
            <span class="skill-tag">Talent Care</span>
          </div>
          <div class="owner-socials">
            <a href="https://www.tiktok.com/@virokzynha" target="_blank" class="social-btn" title="TikTok"><i class="fab fa-tiktok"></i></a>
            <a href="https://www.twitch.tv/viroxynha" target="_blank" class="social-btn" title="Twitch"><i class="fab fa-twitch"></i></a>
          </div>
        </div>
      </div>

      <!-- DUQUESA -->
      <div class="owner-card reveal reveal-delay-2">
        <div class="owner-avatar" style="background:linear-gradient(135deg,rgba(74,14,120,0.5),rgba(20,20,20,0.8));">
          🐱
          <span class="owner-crown">♛</span>
        </div>
        <div class="owner-body">
          <div class="owner-role"><span class="owner-role-dot"></span>Co-Fundadora &amp; Duquesa</div>
          <div class="owner-name">Duquesa</div>
          <div class="owner-handle">VTuber • Comissões Abertas</div>
          <p class="owner-desc">
            Chegou ao Wonderland de mansinho — como todo gato faz. A Duquesa não precisa de barulho para ocupar espaço: sua presença é a elegância silenciosa que equilibra o caos da agência. VTuber com alma de artista, ela vive entre comissões, sonhos e o fio invisível que mantém tudo costurado.
            Quando a TCB precisa de coração, é ela quem aparece.
          </p>
          <div class="owner-skills">
            <span class="skill-tag">Co-Fundadora</span>
            <span class="skill-tag">VTuber</span>
            <span class="skill-tag">Arte</span>
            <span class="skill-tag">Comissões</span>
            <span class="skill-tag">Criativa</span>
          </div>
          <div class="owner-socials">
            <span style="font-size:0.7rem;color:rgba(245,240,232,0.3);letter-spacing:0.1em;font-style:italic;">redes em breve ✦</span>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- TEAM -->
  <div class="staff-team">

    <!-- ADM Geral -->
    <div class="team-dept reveal">
      <div class="dept-title">
        <span class="dept-icon"><i class="fas fa-briefcase"></i></span>
        Administração Geral
      </div>
      <div class="team-row">

        <!-- HUZK -->
        <div class="staff-card" style="border-color:rgba(212,175,55,0.15);padding:1.8rem;">
          <div class="staff-avatar-sm" style="width:58px;height:58px;font-size:2rem;">🐺</div>
          <div class="staff-info">
            <div class="staff-name" style="font-size:0.9rem;">Huzk</div>
            <div class="staff-role-tag">ADM Geral • VTuber / PNGtuber • Designer</div>
            <div style="display:flex;gap:0.5rem;margin-top:0.6rem;flex-wrap:wrap;">
              <a href="https://x.com/eohuzk" target="_blank" class="social-btn" style="width:26px;height:26px;font-size:0.7rem;" title="Twitter/X"><i class="fab fa-twitter"></i></a>
              <a href="https://www.youtube.com/@eohuskytv" target="_blank" class="social-btn" style="width:26px;height:26px;font-size:0.7rem;" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="https://www.tiktok.com/@eohuzk" target="_blank" class="social-btn" style="width:26px;height:26px;font-size:0.7rem;" title="TikTok"><i class="fab fa-tiktok"></i></a>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Staff Geral -->
    <div class="team-dept reveal">
      <div class="dept-title">
        <span class="dept-icon"><i class="fas fa-users"></i></span>
        Staff
      </div>
      <div class="team-row">

        <!-- FIVEZIN -->
        <div class="staff-card" style="border-color:rgba(212,175,55,0.15);padding:1.8rem;">
          <div class="staff-avatar-sm" style="width:58px;height:58px;font-size:2rem;">🎮</div>
          <div class="staff-info">
            <div class="staff-name" style="font-size:0.9rem;">Fivezin</div>
            <div class="staff-role-tag">Staff Geral</div>
            <div style="display:flex;gap:0.5rem;margin-top:0.6rem;">
              <a href="https://www.youtube.com/@Fiveziin" target="_blank" class="social-btn" style="width:26px;height:26px;font-size:0.7rem;" title="YouTube"><i class="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>

        <!-- SLOT ABERTO -->
        <div class="staff-card" style="border-color:rgba(212,175,55,0.06);opacity:0.5;">
          <div class="staff-avatar-sm" style="width:58px;height:58px;font-size:1.5rem;opacity:0.3;">?</div>
          <div class="staff-info">
            <div class="staff-name" style="color:rgba(245,240,232,0.2);">Vaga Aberta</div>
            <div class="staff-role-tag" style="color:rgba(245,240,232,0.15);">Staff Geral</div>
            <div class="staff-status status-away" style="margin-top:0.5rem;"><span class="status-dot"></span>Em breve</div>
          </div>
        </div>

        <div class="staff-card" style="border-color:rgba(212,175,55,0.06);opacity:0.5;">
          <div class="staff-avatar-sm" style="width:58px;height:58px;font-size:1.5rem;opacity:0.3;">?</div>
          <div class="staff-info">
            <div class="staff-name" style="color:rgba(245,240,232,0.2);">Vaga Aberta</div>
            <div class="staff-role-tag" style="color:rgba(245,240,232,0.15);">Staff Geral</div>
            <div class="staff-status status-away" style="margin-top:0.5rem;"><span class="status-dot"></span>Em breve</div>
          </div>
        </div>

      </div>
    </div>

  </div>

  <!-- Join Staff CTA -->
  <div class="reveal" style="text-align:center;margin-top:4rem;">
    <div style="
      display:inline-block;
      padding:2.5rem 3rem;
      border:1px solid rgba(212,175,55,0.15);
      background:linear-gradient(135deg,rgba(26,0,48,0.5),rgba(13,0,24,0.8));
      max-width:550px;
      width:100%;
    ">
      <span style="font-size:2rem;">🐇</span>
      <h3 style="font-family:'Cinzel Decorative',serif;font-size:1.1rem;color:var(--gold);margin:0.8rem 0 0.5rem;">Quer trabalhar no Wonderland?</h3>
      <p style="font-family:'Crimson Text',serif;font-style:italic;color:rgba(245,240,232,0.55);font-size:0.95rem;margin-bottom:1.5rem;line-height:1.6;">
        Sempre buscamos pessoas apaixonadas por VTubers e cultura digital para compor nossa equipe de bastidores.
      </p>
      <a href="mailto:staff@tcbagency.com" class="btn-secondary" style="font-size:0.75rem;padding:0.7rem 2rem;">
        <i class="fas fa-envelope"></i> &nbsp;staff@tcbagency.com
      </a>
    </div>
  </div>
</section>

<!-- ===== WONDERLAND PILLS ===== -->
<div class="marquee-section" style="background: linear-gradient(90deg, rgba(74,14,120,0.8), rgba(139,0,0,0.8), rgba(74,14,120,0.8));">
  <div class="marquee-track" style="animation-direction: reverse;">
    <span class="marquee-item"><i class="fas fa-magic"></i> Somos todos loucos aqui</span>
    <span class="marquee-item"><i class="fas fa-rabbit"></i> Siga o coelho</span>
    <span class="marquee-item"><i class="fas fa-clock"></i> Estamos sempre atrasados</span>
    <span class="marquee-item"><i class="fas fa-chess-queen"></i> Off with their heads</span>
    <span class="marquee-item"><i class="fas fa-hat-wizard"></i> Chá das 5 no abismo</span>
    <span class="marquee-item"><i class="fas fa-eye"></i> Curiouser and curiouser</span>
    <span class="marquee-item"><i class="fas fa-magic"></i> Somos todos loucos aqui</span>
    <span class="marquee-item"><i class="fas fa-rabbit"></i> Siga o coelho</span>
    <span class="marquee-item"><i class="fas fa-clock"></i> Estamos sempre atrasados</span>
    <span class="marquee-item"><i class="fas fa-chess-queen"></i> Off with their heads</span>
    <span class="marquee-item"><i class="fas fa-hat-wizard"></i> Chá das 5 no abismo</span>
    <span class="marquee-item"><i class="fas fa-eye"></i> Curiouser and curiouser</span>
  </div>
</div>

<!-- ===== WONDERLAND ===== -->
<section id="wonderland">
  <div class="wonderland-content">
    <div class="section-header reveal">
      <span class="section-tag">✦ O Que Fazemos</span>
      <h2 class="section-title">O Wonderland das TCBs</h2>
      <div class="section-line"><i class="fas fa-heart"></i></div>
    </div>

    <div class="wonderland-cards">
      <div class="wonder-card reveal reveal-delay-1">
        <span class="wonder-icon">🎭</span>
        <h3 class="wonder-title">Lore Profundo</h3>
        <p class="wonder-desc">Cada membro tem sua própria história dentro do universo maldito das TCBs. Um Wonderland cheio de segredos esperando para ser descoberto.</p>
      </div>
      <div class="wonder-card reveal reveal-delay-2">
        <span class="wonder-icon">🎸</span>
        <h3 class="wonder-title">Conteúdo Original</h3>
        <p class="wonder-desc">Músicas autorais, covers góticos e produções exclusivas que combinam horror estético com entretenimento de alto nível.</p>
      </div>
      <div class="wonder-card reveal reveal-delay-3">
        <span class="wonder-icon">🌹</span>
        <h3 class="wonder-title">Eventos Especiais</h3>
        <p class="wonder-desc">Colabs temáticas, eventos de halloween, aniversários de debut e streamathons que sacudem as telas do Wonderland.</p>
      </div>
      <div class="wonder-card reveal reveal-delay-4">
        <span class="wonder-icon">🎪</span>
        <h3 class="wonder-title">Comunidade Maldita</h3>
        <p class="wonder-desc">O Coelho Bura — nossa comunidade Discord onde os fãs mais dedicados mergulham ainda mais fundo na loucura das TCBs.</p>
      </div>
      <div class="wonder-card reveal reveal-delay-1">
        <span class="wonder-icon">💀</span>
        <h3 class="wonder-title">Merch Exclusiva</h3>
        <p class="wonder-desc">Coleções limitadas de roupas, acessórios e itens de colecionador desenhados com a estética única de cada talent.</p>
      </div>
      <div class="wonder-card reveal reveal-delay-2">
        <span class="wonder-icon">🃏</span>
        <h3 class="wonder-title">Fan Interaction</h3>
        <p class="wonder-desc">Votos de lore, cartas de fan, membership exclusivo e acesso a conteúdos secretos para os Cursed Bunnies mais fiéis.</p>
      </div>
    </div>
  </div>
</section>

<!-- ===== SCHEDULE ===== -->
<section id="schedule">
  <div class="schedule-content">
    <div class="section-header reveal">
      <span class="section-tag">✦ Esta Semana</span>
      <h2 class="section-title">Schedule do Caos</h2>
      <div class="section-line"><i class="fas fa-clock"></i></div>
    </div>

    <div class="reveal">
      <table class="schedule-table">
        <tbody>
          <tr class="schedule-row">
            <td class="sch-day">Segunda</td>
            <td class="sch-time">20:00</td>
            <td>
              <div class="sch-streamer">
                <div class="sch-avatar">🐰</div>
                <span class="sch-name">Mora Nightshade</span>
              </div>
            </td>
            <td class="sch-content">Resident Evil 4 – "Cara, os aldeões são eu no Monday"</td>
            <td class="sch-platform"><span class="platform-badge platform-yt"><i class="fab fa-youtube"></i> YouTube</span></td>
          </tr>
          <tr class="schedule-row">
            <td class="sch-day">Terça</td>
            <td class="sch-time">21:00</td>
            <td>
              <div class="sch-streamer">
                <div class="sch-avatar">🦇</div>
                <span class="sch-name">Hex Dollmaker</span>
              </div>
            </td>
            <td class="sch-content">Minecraft Cursed Build – Construindo a mansão das bonecas</td>
            <td class="sch-platform"><span class="platform-badge platform-tw"><i class="fab fa-twitch"></i> Twitch</span></td>
          </tr>
          <tr class="schedule-row">
            <td class="sch-day">Quarta</td>
            <td class="sch-time">19:00</td>
            <td>
              <div class="sch-streamer">
                <div class="sch-avatar">🌙</div>
                <span class="sch-name">Sable Lunaris</span>
              </div>
            </td>
            <td class="sch-content">Karaokê Dark Pop – "Cantando músicas que minha mãe reprovaria"</td>
            <td class="sch-platform"><span class="platform-badge platform-yt"><i class="fab fa-youtube"></i> YouTube</span></td>
          </tr>
          <tr class="schedule-row">
            <td class="sch-day">Quinta</td>
            <td class="sch-time">22:00</td>
            <td>
              <div class="sch-streamer">
                <div class="sch-avatar">🕷️</div>
                <span class="sch-name">Carver Grimwick</span>
              </div>
            </td>
            <td class="sch-content">VALORANT Ranked – Caos total, vitória improvável</td>
            <td class="sch-platform"><span class="platform-badge platform-kick"><i class="fas fa-gamepad"></i> Kick</span></td>
          </tr>
          <tr class="schedule-row">
            <td class="sch-day">Sexta</td>
            <td class="sch-time">20:00</td>
            <td>
              <div class="sch-streamer">
                <div class="sch-avatar">🐰</div>
                <span class="sch-name">Mora Nightshade</span>
              </div>
            </td>
            <td class="sch-content">COLAB – Sable & Mora: Noite de Horror Assistido</td>
            <td class="sch-platform"><span class="platform-badge platform-yt"><i class="fab fa-youtube"></i> YouTube</span></td>
          </tr>
          <tr class="schedule-row">
            <td class="sch-day">Sábado</td>
            <td class="sch-time">18:00</td>
            <td>
              <div class="sch-streamer">
                <div class="sch-avatar">🦇</div>
                <span class="sch-name">Hex Dollmaker</span>
              </div>
            </td>
            <td class="sch-content">Art Stream – Redesenhando modelos dos seguidores</td>
            <td class="sch-platform"><span class="platform-badge platform-tw"><i class="fab fa-twitch"></i> Twitch</span></td>
          </tr>
          <tr class="schedule-row">
            <td class="sch-day">Domingo</td>
            <td class="sch-time">15:00</td>
            <td>
              <div class="sch-streamer" style="gap:0.3rem;">
                <div class="sch-avatar">🐰</div>
                <div class="sch-avatar">🦇</div>
                <div class="sch-avatar">🕷️</div>
                <span class="sch-name">TCB All-Stars</span>
              </div>
            </td>
            <td class="sch-content">Cursed Sunday – Evento semanal completo com toda a agência</td>
            <td class="sch-platform"><span class="platform-badge platform-yt"><i class="fab fa-youtube"></i> YouTube</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<!-- ===== AUDITIONS ===== -->
<section id="auditions">
  <div class="auditions-content">
    <div class="section-header reveal">
      <span class="section-tag">✦ Oportunidade Única</span>
      <h2 class="section-title">Audições Abertas</h2>
      <div class="section-line"><i class="fas fa-feather-alt"></i></div>
    </div>

    <p class="audition-subtitle reveal">
      "Sentiu a maldição te chamar? O Wonderland precisa de mais coelhos perdidos."<br/>
      A próxima geração das Cursed Bunnies pode ser você.
    </p>

    <div class="requirements reveal">
      <div class="req-item">
        <i class="fas fa-check-circle"></i>
        <div class="req-text"><strong>Modelo VTuber</strong> próprio ou capacidade de criar um dentro da estética TCB</div>
      </div>
      <div class="req-item">
        <i class="fas fa-check-circle"></i>
        <div class="req-text"><strong>Disponibilidade</strong> mínima de 3 streams por semana</div>
      </div>
      <div class="req-item">
        <i class="fas fa-check-circle"></i>
        <div class="req-text"><strong>Setup de streaming</strong> funcional (PC + Headset + conexão estável)</div>
      </div>
      <div class="req-item">
        <i class="fas fa-check-circle"></i>
        <div class="req-text"><strong>Afinidade</strong> com a estética gótica, dark fantasy ou Wonderland</div>
      </div>
      <div class="req-item">
        <i class="fas fa-check-circle"></i>
        <div class="req-text"><strong>18+ anos</strong> de idade obrigatório</div>
      </div>
      <div class="req-item">
        <i class="fas fa-check-circle"></i>
        <div class="req-text"><strong>Idiomas:</strong> Português nativo, inglês é um diferencial</div>
      </div>
    </div>

    <div class="auditions-cta reveal">
      <div>
        <p class="countdown-label">Inscrições encerram em</p>
        <div class="countdown">
          <div class="countdown-unit">
            <span class="countdown-num" id="cd-days">12</span>
            <div class="countdown-unit-label">Dias</div>
          </div>
          <div class="countdown-unit">
            <span class="countdown-num" id="cd-hours">07</span>
            <div class="countdown-unit-label">Horas</div>
          </div>
          <div class="countdown-unit">
            <span class="countdown-num" id="cd-mins">43</span>
            <div class="countdown-unit-label">Min</div>
          </div>
          <div class="countdown-unit">
            <span class="countdown-num" id="cd-secs">22</span>
            <div class="countdown-unit-label">Seg</div>
          </div>
        </div>
      </div>
      <button class="btn-primary" onclick="openAuditionModal()" style="font-size:0.9rem;padding:1rem 3rem;">
        <i class="fas fa-scroll"></i> &nbsp;Enviar Candidatura
      </button>
      <p style="font-size:0.75rem;color:rgba(245,240,232,0.35);letter-spacing:0.1em;">
        * Apenas candidaturas sérias serão consideradas. O Wonderland não tem espaço para coelhos tímidos.
      </p>
    </div>
  </div>
</section>

<!-- ===== MERCH ===== -->
<section id="merch">
  <div style="max-width:1100px;margin:0 auto;">
    <div class="section-header reveal">
      <span class="section-tag">✦ Loja Maldita</span>
      <h2 class="section-title">TCB Merch</h2>
      <div class="section-line"><i class="fas fa-gem"></i></div>
      <p style="font-family:'Crimson Text',serif;font-style:italic;color:rgba(245,240,232,0.5);margin-top:1rem;font-size:1rem;">
        Carregue um pedaço do Wonderland com você. Frete para todo Brasil.
      </p>
    </div>

    <div class="merch-grid">
      <div class="merch-card reveal" onclick="addToCart('Hoodie Mora Nightshade')">
        <div class="merch-img">
          🐰
          <div class="merch-sold-out">Sold Out</div>
        </div>
        <div class="merch-details">
          <div class="merch-name">Hoodie Mora Nightshade</div>
          <div class="merch-type">Vestuário • Edição Limitada</div>
          <div class="merch-price-row">
            <span class="merch-price">R$ 189,90</span>
            <button class="merch-btn">Add</button>
          </div>
        </div>
      </div>

      <div class="merch-card reveal reveal-delay-1 sold-out">
        <div class="merch-img">
          🦇
          <div class="merch-sold-out">Sold Out</div>
        </div>
        <div class="merch-details">
          <div class="merch-name">Plushie Hex Dollmaker</div>
          <div class="merch-type">Colecionável • Serie 1</div>
          <div class="merch-price-row">
            <span class="merch-price">R$ 249,00</span>
            <button class="merch-btn" disabled>Esgotado</button>
          </div>
        </div>
      </div>

      <div class="merch-card reveal reveal-delay-2" onclick="addToCart('Poster Set TCB')">
        <div class="merch-img">
          🃏
          <div class="merch-sold-out">Sold Out</div>
        </div>
        <div class="merch-details">
          <div class="merch-name">Poster Set TCB</div>
          <div class="merch-type">Arte • Pack com 5</div>
          <div class="merch-price-row">
            <span class="merch-price">R$ 79,90</span>
            <button class="merch-btn">Add</button>
          </div>
        </div>
      </div>

      <div class="merch-card reveal reveal-delay-3" onclick="addToCart('Keychain Set Bunnies')">
        <div class="merch-img">
          🌙
          <div class="merch-sold-out">Sold Out</div>
        </div>
        <div class="merch-details">
          <div class="merch-name">Keychain Set Bunnies</div>
          <div class="merch-type">Acessório • Pack com 6</div>
          <div class="merch-price-row">
            <span class="merch-price">R$ 59,90</span>
            <button class="merch-btn">Add</button>
          </div>
        </div>
      </div>

      <div class="merch-card reveal reveal-delay-1" onclick="addToCart('Camiseta Carver Grimwick')">
        <div class="merch-img">
          🕷️
          <div class="merch-sold-out">Sold Out</div>
        </div>
        <div class="merch-details">
          <div class="merch-name">Camiseta Carver Grimwick</div>
          <div class="merch-type">Vestuário • Impressão Gótica</div>
          <div class="merch-price-row">
            <span class="merch-price">R$ 139,90</span>
            <button class="merch-btn">Add</button>
          </div>
        </div>
      </div>

      <div class="merch-card reveal reveal-delay-2" onclick="addToCart('TCB Official Tarot Deck')">
        <div class="merch-img">
          🌹
          <div class="merch-sold-out">Sold Out</div>
        </div>
        <div class="merch-details">
          <div class="merch-name">TCB Official Tarot Deck</div>
          <div class="merch-type">Colecionável • 78 cartas</div>
          <div class="merch-price-row">
            <span class="merch-price">R$ 299,00</span>
            <button class="merch-btn">Add</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== NEWSLETTER ===== -->
<section id="newsletter">
  <div class="newsletter-content reveal">
    <h2 class="newsletter-title">📬 Assine o Correio do Abismo</h2>
    <p class="newsletter-sub">
      Receba novidades malditas, anúncios de debut e drops exclusivos diretamente no seu email — 
      prometemos não enviar cartas da Rainha de Copas.
    </p>
    <form class="newsletter-form" onsubmit="submitNewsletter(event)">
      <input type="email" class="newsletter-input" placeholder="seu@email.com" required />
      <button type="submit" class="newsletter-submit">Assinar ✦</button>
    </form>
    <p class="newsletter-note">✦ Sem spam. Apenas magia negra e anúncios importantes. ✦</p>
  </div>
</section>

<!-- ===== FOOTER ===== -->
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <span class="footer-logo">✦ The Cursed Bunnies</span>
      <p>
        A agência VTuber mais amaldiçoada do Wonderland. Onde a loucura é uma 
        virtude e o caos é nossa especialidade. Fundada pelos perdidos do outro lado do espelho.
      </p>
      <div class="footer-socials">
        <a href="#" class="footer-social-btn" title="YouTube"><i class="fab fa-youtube"></i></a>
        <a href="#" class="footer-social-btn" title="Twitch"><i class="fab fa-twitch"></i></a>
        <a href="#" class="footer-social-btn" title="Twitter"><i class="fab fa-twitter"></i></a>
        <a href="#" class="footer-social-btn" title="Discord"><i class="fab fa-discord"></i></a>
        <a href="#" class="footer-social-btn" title="TikTok"><i class="fab fa-tiktok"></i></a>
        <a href="#" class="footer-social-btn" title="Instagram"><i class="fab fa-instagram"></i></a>
      </div>
    </div>

    <div class="footer-col">
      <h4>Agência</h4>
      <ul>
        <li><a href="#lore">Sobre nós</a></li>
        <li><a href="#talents">Nossos Talents</a></li>
        <li><a href="#staff">Equipe Staff</a></li>
        <li><a href="#auditions">Audições</a></li>
        <li><a href="#merch">Merch Store</a></li>
        <li><a href="#">Parcerias</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>Comunidade</h4>
      <ul>
        <li><a href="#">Discord – O Coelho Bura</a></li>
        <li><a href="#">Fan Art Gallery</a></li>
        <li><a href="#">TCB Wiki</a></li>
        <li><a href="#">Fanfic Archive</a></li>
        <li><a href="#">Membership</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>Suporte</h4>
      <ul>
        <li><a href="#">Press Kit</a></li>
        <li><a href="#">Business Contact</a></li>
        <li><a href="#">Termos de Uso</a></li>
        <li><a href="#">Privacidade</a></li>
        <li><a href="#">FAQ</a></li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <p>© 2024 The Cursed Bunnies Agency. Feito com <span>♥</span> e maldições.</p>
    <p style="font-family:'UnifrakturMaguntia',cursive;font-size:1rem;opacity:0.3;">We're All Mad Here</p>
  </div>
</footer>

<!-- ===== VTUBER MODAL ===== -->
<div class="modal-overlay" id="vtuberModal" onclick="closeModal(event)">
  <div class="modal" id="modalContent">
    <button class="modal-close" onclick="closeModalDirect()"><i class="fas fa-times"></i></button>
    <div id="modalBody"></div>
  </div>
</div>

<!-- ===== AUDITION MODAL ===== -->
<div class="modal-overlay" id="auditionModal" onclick="closeAuditionModal(event)">
  <div class="modal" style="max-width:500px;">
    <button class="modal-close" onclick="document.getElementById('auditionModal').classList.remove('active')">
      <i class="fas fa-times"></i>
    </button>
    <div class="modal-tag">✦ Candidatura</div>
    <h2 class="modal-title">Entre no Wonderland</h2>
    <p class="modal-desc" style="font-size:0.95rem;margin-bottom:1.5rem;">
      Preencha o formulário abaixo. Nossa equipe entrará em contato em até 7 dias úteis com a decisão do Chapeleiro Louco... digo, do nosso comitê de seleção.
    </p>
    <form onsubmit="submitAudition(event)" style="display:flex;flex-direction:column;gap:1rem;">
      <input type="text" placeholder="Nome / Nome de VTuber" required
        style="padding:0.8rem 1rem;background:rgba(13,0,24,0.8);border:1px solid rgba(212,175,55,0.2);color:var(--cream);font-family:'Josefin Sans',sans-serif;font-size:0.85rem;outline:none;">
      <input type="email" placeholder="Email de contato" required
        style="padding:0.8rem 1rem;background:rgba(13,0,24,0.8);border:1px solid rgba(212,175,55,0.2);color:var(--cream);font-family:'Josefin Sans',sans-serif;font-size:0.85rem;outline:none;">
      <input type="url" placeholder="Link do portfólio / canal (opcional)"
        style="padding:0.8rem 1rem;background:rgba(13,0,24,0.8);border:1px solid rgba(212,175,55,0.2);color:var(--cream);font-family:'Josefin Sans',sans-serif;font-size:0.85rem;outline:none;">
      <textarea placeholder="Fale sobre você, sua personagem e por que quer ser uma Cursed Bunny..." rows="4" required
        style="padding:0.8rem 1rem;background:rgba(13,0,24,0.8);border:1px solid rgba(212,175,55,0.2);color:var(--cream);font-family:'Josefin Sans',sans-serif;font-size:0.85rem;outline:none;resize:vertical;"></textarea>
      <button type="submit" class="btn-primary" style="margin-top:0.5rem;">
        <i class="fas fa-paper-plane"></i> &nbsp;Enviar ao Wonderland
      </button>
    </form>
  </div>
</div>

<!-- ===== TOAST ===== -->
<div class="toast" id="toast">
  <i class="fas fa-skull"></i>
  <span class="toast-msg" id="toastMsg"></span>
</div>

<!-- ===== SCRIPTS ===== -->
<script>
// ===== TALENTS TABS =====
function switchTab(gen, btn) {
  document.querySelectorAll('.talents-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.talents-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('panel-' + gen).classList.add('active');
  // Re-trigger reveal for newly shown cards
  setTimeout(() => {
    document.querySelectorAll('#panel-' + gen + ' .reveal').forEach(el => {
      el.classList.add('visible');
    });
  }, 50);
}

// ===== CURSOR =====
const cursor = document.getElementById('cursor');
let mouseX = 0, mouseY = 0, curX = 0, curY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  curX += (mouseX - curX) * 0.15;
  curY += (mouseY - curY) * 0.15;
  // ponta do ás aponta para cima-direita: offset leve pra hotspot ficar na ponta
  cursor.style.left = (curX - 4) + 'px';
  cursor.style.top = (curY - 4) + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .vtuber-card, .merch-card, .wonder-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// ===== NAV SCROLL =====
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE NAV =====
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
let mobileOpen = false;

menuToggle.addEventListener('click', () => {
  mobileOpen = !mobileOpen;
  mobileNav.classList.toggle('open', mobileOpen);
  menuToggle.innerHTML = mobileOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

function closeMobile() {
  mobileOpen = false;
  mobileNav.classList.remove('open');
  menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
}

// ===== PARTICLES =====
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = -Math.random() * 0.5 - 0.1;
    this.opacity = Math.random() * 0.6 + 0.1;
    this.color = Math.random() > 0.6 ? '#d4af37' : Math.random() > 0.5 ? '#9b1b6e' : '#8b0000';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.y < -10) this.reset();
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== VTUBER DATA =====
const vtubers = {
  mora: {
    emoji: '🐰', name: 'Mora Nightshade', alias: '"A Rainha Sem Coração"',
    tags: ['RPG', 'Horror', 'ASMR', 'Dark Fantasy', 'Survival Horror'],
    desc: 'Mora surgiu das profundezas do Jardim das Rosas Negras, carregando consigo uma maldição que faz flores murcharem ao seu toque — e ela acha isso absolutamente hilário. Como líder de fato das TCBs, sua presença nos streams é magnética: uma mistura única de terror genuíno, humor autodepreciativo e ASMR que literalmente faz a audiência tremer de formas diferentes.',
    subs: '487K', debut: 'Janeiro 2024', color: '#8b0000'
  },
  hex: {
    emoji: '🦇', name: 'Hex Dollmaker', alias: '"A Costureira dos Sonhos"',
    tags: ['Criativo', 'Minecraft', 'Lore', 'Art Streams', 'Cozy Horror'],
    desc: 'Hex chegou ao Wonderland costurando pedaços de sonhos roubados em bonecas de pano. Sua habilidade de transformar qualquer jogo em uma narrativa elaborada de lore é lendária entre os fãs. Seus Minecraft streams são mais próximos de peças de teatro gótico do que de sessões de sobrevivência.',
    subs: '203K', debut: 'Agosto 2024', color: '#4a0e78'
  },
  carver: {
    emoji: '🕷️', name: 'Carver Grimwick', alias: '"O Escultor de Pesadelos"',
    tags: ['FPS', 'Caótico', 'Músico', 'Competitive', 'Comedy'],
    desc: 'Ninguém sabe ao certo como Carver chegou ao Wonderland — ele certamente não lembra. O que se sabe é que suas sessões de FPS são o caos mais entretido da internet, e que sua voz grave e seu humor absurdo conquistaram uma base de fãs devotamente caótica. Produtor musical nas horas vagas.',
    subs: '321K', debut: 'Março 2024', color: '#640050'
  },
  sable: {
    emoji: '🌙', name: 'Sable Lunaris', alias: '"A Cantora da Lua Negra"',
    tags: ['Karaokê', 'Visual Novel', 'Cute', 'Cottagecore Dark', 'Story'],
    desc: 'Sable desceu ao Wonderland seguindo uma melodia que só ela pode ouvir. A mais recente adição às TCBs rapidamente se tornou o coração emocional da agência: suas streams de visual novel fazem a audiência chorar, e seus karaokês fazem a mesma audiência bater palmas. Uma dualidade encantadora.',
    subs: '156K', debut: 'Outubro 2024', color: '#001e3c'
  },
  thorn: {
    emoji: '🌹', name: 'Thorn Everbloom', alias: '"A Jardineira do Caos"',
    tags: ['Cozy', 'Nature', 'Art', 'ASMR Botânico', 'Tranquilo'],
    desc: 'Thorn cultiva rosas negras e ervas que não deveriam existir em seu jardim além do espelho. Atualmente em hiatus para curar uma "maldição sazonal" (ela diz que está bem, prometeu voltar na primavera do Wonderland). Suas streams cozy são um oásis de calma dentro do caos usual das TCBs.',
    subs: '89K', debut: 'Maio 2024', color: '#143c00'
  },
  vex: {
    emoji: '🎭', name: 'Vex Mirrorborn', alias: '"O Ator do Lado Sombrio"',
    tags: ['Roleplay', 'Debate', 'IRL', 'Psicologia', 'Dark Comedy'],
    desc: 'Vex emergiu do espelho como um reflexo distorcido — igual ao original, mas com todos os defeitos exagerados e uma risada que faz a audiência pensar se está rindo com ele ou sendo caçoada. Seus streams de roleplay e debates filosóficos constroem uma atmosfera única onde horror psicológico encontra humor negro.',
    subs: '71K', debut: 'Novembro 2024', color: '#320050'
  },
  jurajuju: {
    emoji: '🧬', name: 'Jurakoto & Juju', alias: '"Os Experimentos do Além-Espelho"',
    tags: ['Duo', 'Dark Sci-Fi', 'Irmãs', 'Lore Profundo', 'Gameplay', 'Colabs'],
    desc: 'Dois corpos. Uma maldição compartilhada. Jurakoto e Juju não chegaram ao Wonderland — elas foram <em>trazidas</em>. Duas irmãs arrancadas do mundo real por experimentos científicos que cruzaram os limites do que jamais deveria existir. O laboratório as modificou, tentou separá-las, tentou apagar o que as tornava humanas — falhou em tudo. O vínculo entre elas não é de sangue apenas: é de frequência, de sobrevivência, de algo que os cientistas não tinham nome pra classificar. No Wonderland, finalmente encontraram um lugar onde ser um experimento é ser uma lenda. Juntas, são imprevisíveis. Separadas? Mais perigosas ainda.',
    subs: '–', debut: 'Gen 1 • TCB', color: '#4a0e78',
    isDuo: true
  }
};

// ===== MODAL =====
function openModal(id) {
  const v = vtubers[id];
  if (!v) return;

  // Modal especial para DUO
  if (v.isDuo) {
    document.getElementById('modalBody').innerHTML = \`
      <div class="modal-tag" style="font-size:0.65rem;letter-spacing:0.25em;">✦ THE CURSED BUNNIES • GEN 1 • DUO</div>
      
      <div style="
        display:grid;grid-template-columns:1fr 1fr;gap:0;
        margin:1rem 0;
        border:1px solid rgba(155,27,110,0.4);
        overflow:hidden;border-radius:4px;
        position:relative;min-height:250px;
      ">
        <div style="
          position:absolute;top:0;bottom:0;left:50%;
          width:1px;
          background:linear-gradient(to bottom,transparent,rgba(212,175,55,0.8) 30%,rgba(155,27,110,0.9) 70%,transparent);
          z-index:5;
        "></div>
        <div style="
          position:absolute;top:0.7rem;left:50%;transform:translateX(-50%);
          background:rgba(15,0,30,0.9);border:1px solid rgba(212,175,55,0.5);
          padding:0.2rem 0.8rem;font-family:'Josefin Sans',sans-serif;
          font-size:0.55rem;letter-spacing:0.25em;color:var(--gold);
          white-space:nowrap;z-index:6;backdrop-filter:blur(4px);
        ">✦ IRMÃS ✦</div>
        
        <div style="position:relative;background:linear-gradient(135deg,rgba(155,27,110,0.4),rgba(50,0,80,0.6));display:flex;align-items:flex-end;justify-content:center;overflow:hidden;">
          <img src="/static/juju.png" alt="Juju"
            style="width:100%;height:250px;object-fit:contain;object-position:bottom center;filter:drop-shadow(0 0 22px rgba(200,50,150,0.75)) brightness(1.05);" />
          <div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(to top,rgba(15,0,30,0.9) 0%,transparent 60%);padding:0.5rem 0.8rem;font-family:'Cinzel Decorative',serif;font-size:0.75rem;color:var(--cream);letter-spacing:0.08em;">Juju</div>
        </div>
        
        <div style="position:relative;background:linear-gradient(135deg,rgba(40,0,70,0.6),rgba(100,20,180,0.35));display:flex;align-items:flex-end;justify-content:center;overflow:hidden;">
          <img src="/static/jurakoto.png" alt="Jurakoto"
            style="width:100%;height:250px;object-fit:contain;object-position:bottom center;filter:drop-shadow(0 0 22px rgba(120,30,200,0.75)) brightness(1.02);" />
          <div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(to top,rgba(15,0,30,0.9) 0%,transparent 60%);padding:0.5rem 0.8rem;text-align:right;font-family:'Cinzel Decorative',serif;font-size:0.75rem;color:var(--cream);letter-spacing:0.08em;">Jurakoto</div>
        </div>
      </div>

      <h2 class="modal-title" style="font-size:1.5rem;">\${v.name}</h2>
      <p class="modal-subtitle" style="font-size:1rem;">\${v.alias}</p>
      
      <div style="display:inline-flex;flex-wrap:wrap;gap:0.8rem;background:rgba(74,14,120,0.2);border:1px solid rgba(155,27,110,0.25);padding:0.4rem 1rem;margin-bottom:1rem;font-family:'Josefin Sans',sans-serif;font-size:0.65rem;letter-spacing:0.12em;color:rgba(245,240,232,0.5);">
        <span>🧬 Experimento #001</span>
        <span>♦ Origem: Desconhecida</span>
        <span>⚠ Perigo: Máximo</span>
      </div>
      
      <p class="modal-desc" style="font-size:0.95rem;">\${v.desc}</p>
      <div class="modal-tags">\${v.tags.map(t => \`<span class="tag">\${t}</span>\`).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.8rem;margin-bottom:1.5rem;align-items:center;">
        <a href="https://www.tiktok.com/@jurakoto" target="_blank" class="social-btn" style="width:auto;padding:0.4rem 1rem;gap:0.4rem;"><i class="fab fa-tiktok"></i> TikTok</a>
        <span style="font-family:'Josefin Sans',sans-serif;font-size:0.65rem;letter-spacing:0.1em;color:rgba(245,240,232,0.35);">mesmo dono • 2 personagens</span>
      </div>
      <div class="modal-footer">
        <div class="modal-subs" style="font-size:0.8rem;color:var(--gold);">✦ Mesmo streamer • 2 VTubers</div>
        <div class="modal-debut">\${v.debut}</div>
      </div>
    \`;
  } else {
    document.getElementById('modalBody').innerHTML = \`
      <div class="modal-tag">✦ The Cursed Bunnies</div>
      <div style="font-size:3.5rem;margin:0.5rem 0;filter:drop-shadow(0 0 20px rgba(155,27,110,0.6));">\${v.emoji}</div>
      <h2 class="modal-title">\${v.name}</h2>
      <p class="modal-subtitle">\${v.alias}</p>
      <p class="modal-desc">\${v.desc}</p>
      <div class="modal-tags">\${v.tags.map(t => \`<span class="tag">\${t}</span>\`).join('')}</div>
      <div style="display:flex;gap:0.8rem;margin-bottom:1.5rem;">
        <a href="#" class="social-btn" style="width:auto;padding:0.4rem 1rem;gap:0.4rem;"><i class="fab fa-youtube"></i> YouTube</a>
        <a href="#" class="social-btn" style="width:auto;padding:0.4rem 1rem;gap:0.4rem;"><i class="fab fa-twitch"></i> Twitch</a>
        <a href="#" class="social-btn" style="width:auto;padding:0.4rem 1rem;gap:0.4rem;"><i class="fab fa-twitter"></i> Twitter</a>
      </div>
      <div class="modal-footer">
        <div class="modal-subs">\${v.subs} Inscritos</div>
        <div class="modal-debut">Debut: \${v.debut}</div>
      </div>
    \`;
  }

  document.getElementById('vtuberModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e.target === document.getElementById('vtuberModal')) closeModalDirect();
}
function closeModalDirect() {
  document.getElementById('vtuberModal').classList.remove('active');
  document.body.style.overflow = '';
}

// ===== AUDITION MODAL =====
function openAuditionModal() {
  document.getElementById('auditionModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeAuditionModal(e) {
  if (e.target === document.getElementById('auditionModal')) {
    document.getElementById('auditionModal').classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== NEWSLETTER =====
function submitNewsletter(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Bem-vindo ao Correio do Abismo! 🐰');
}

// ===== AUDITION SUBMIT =====
function submitAudition(e) {
  e.preventDefault();
  document.getElementById('auditionModal').classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => showToast('Candidatura enviada ao Wonderland! ✦'), 400);
}

// ===== MERCH =====
function addToCart(item) {
  showToast(\`\${item} adicionado ao carrinho! 🛒\`);
}

// ===== COUNTDOWN =====
const deadline = new Date();
deadline.setDate(deadline.getDate() + 12);
deadline.setHours(deadline.getHours() + 7);
deadline.setMinutes(deadline.getMinutes() + 43);

function updateCountdown() {
  const now = new Date();
  const diff = deadline - now;
  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-mins').textContent = '00';
    document.getElementById('cd-secs').textContent = '00';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-days').textContent = String(d).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== GLITCH EFFECT ON HOVER =====
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  let glitchInterval;
  heroTitle.addEventListener('mouseenter', () => {
    glitchInterval = setInterval(() => {
      heroTitle.style.transform = \`translateX(\${(Math.random()-0.5)*4}px)\`;
      setTimeout(() => heroTitle.style.transform = '', 50);
    }, 100);
  });
  heroTitle.addEventListener('mouseleave', () => {
    clearInterval(glitchInterval);
    heroTitle.style.transform = '';
  });
}

// ===== 3D CARD TILT (Mythos-style) =====
(function() {
  const MAX_TILT = 18;       // graus máximos de inclinação
  const SCALE_ON  = 1.06;    // zoom no hover
  const SCALE_OFF = 1.0;

  function applyTilt(card, e) {
    const rect  = card.getBoundingClientRect();
    const cx    = rect.left + rect.width  / 2;
    const cy    = rect.top  + rect.height / 2;
    const dx    = (e.clientX - cx) / (rect.width  / 2);  // -1 … +1
    const dy    = (e.clientY - cy) / (rect.height / 2);  // -1 … +1

    const rotY  =  dx * MAX_TILT;   // eixo Y → vira esquerda/direita
    const rotX  = -dy * MAX_TILT;   // eixo X → vira cima/baixo

    card.style.transform =
      \`perspective(900px) rotateX(\${rotX}deg) rotateY(\${rotY}deg) scale(\${SCALE_ON})\`;

    // Brilho holográfico segue o mouse (via variáveis CSS)
    const foil = card.querySelector('.card-foil');
    if (foil) {
      const px = ((dx + 1) / 2 * 100).toFixed(1);   // 0–100%
      const py = ((dy + 1) / 2 * 100).toFixed(1);
      foil.style.setProperty('--mx', px + '%');
      foil.style.setProperty('--my', py + '%');
      foil.style.opacity = '1';
    }

    // Sombra dinâmica: segue a direção do tilt
    const sx = (-dx * 20).toFixed(1);
    const sy = (-dy * 20).toFixed(1);
    card.style.boxShadow =
      \`\${sx}px \${sy}px 40px rgba(155,27,110,0.55),
       \${sx}px \${sy}px 80px rgba(0,0,0,0.6),
       0 0 30px rgba(212,175,55,0.2)\`;
  }

  function resetTilt(card) {
    card.style.transform   = \`perspective(900px) rotateX(0deg) rotateY(0deg) scale(\${SCALE_OFF})\`;
    card.style.boxShadow   = '';
    card.style.transition  = 'transform 0.5s ease, box-shadow 0.5s ease';
    const foil = card.querySelector('.card-foil');
    if (foil) foil.style.opacity = '0';
  }

  function attachTilt(card) {
    card.style.transition = 'transform 0.08s linear, box-shadow 0.08s linear';

    card.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.08s linear, box-shadow 0.08s linear';
    });

    card.addEventListener('mousemove', function(e) {
      applyTilt(this, e);
    });

    card.addEventListener('mouseleave', function() {
      resetTilt(this);
    });
  }

  // Aplicar em todos os cards de vtuber e no duo
  document.querySelectorAll('.vtuber-card, .duo-card').forEach(attachTilt);

  // Re-aplicar quando tabs mudam (cards ficam ocultos/visíveis)
  document.querySelectorAll('.talents-tab').forEach(btn => {
    btn.addEventListener('click', function() {
      setTimeout(() => {
        document.querySelectorAll('.vtuber-card, .duo-card').forEach(card => {
          if (!card._tiltAttached) {
            attachTilt(card);
            card._tiltAttached = true;
          }
        });
      }, 100);
    });
  });
})();

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current 
      ? 'var(--gold)' : '';
  });
});
</script>

</body>
</html>`)
})

// =============================================
// PÁGINA /TALENTS — Cartas de Baralho Góticas
// =============================================
app.get('/talents', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Talents — The Cursed Bunnies</title>
  <meta name="description" content="Os talentos amaldiçoados do Wonderland, em forma de cartas do destino."/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=UnifrakturMaguntia&family=Josefin+Sans:wght@300;400;600&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
<style>
/* ── RESET & VARS ── */
*, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
html { scroll-behavior:smooth; }
:root {
  --blood:   #8b0000; --rose:   #c0392b; --magenta:#9b1b6e;
  --violet:  #4a0e78; --deep:   #1a0030; --midnight:#0d0018;
  --gold:    #d4af37; --gold2:  #f0d060; --silver: #a8a9ad;
  --cream:   #f5f0e8;
  --card-w:  200px;   --card-h: 320px;
}
body {
  font-family:'Josefin Sans',sans-serif;
  background:var(--midnight); color:var(--cream);
  overflow-x:hidden; min-height:100vh;
}
* { cursor:none !important; }
#cur {
  width:22px;height:22px;position:fixed;top:0;left:0;
  pointer-events:none;z-index:99999;
  filter:drop-shadow(0 0 6px rgba(212,175,55,.9));
  transition:width .2s,height .2s,filter .2s;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120'%3E%3Cpath d='M50 8C50 8 10 48 10 68C10 85 28 96 45 90C41 102 32 108 32 108L68 108C68 108 59 102 55 90C72 96 90 85 90 68C90 48 50 8 50 8Z' fill='%23d4af37'/%3E%3C/svg%3E");
  background-size:contain;background-repeat:no-repeat;background-position:center;
  transform:rotate(135deg);
}
#cur.h{width:30px;height:30px;filter:drop-shadow(0 0 18px rgba(212,175,55,1)) drop-shadow(0 0 8px rgba(155,27,110,.9));}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:var(--midnight)}::-webkit-scrollbar-thumb{background:var(--magenta);border-radius:3px}
body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:9999;opacity:.3;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");}

/* ── NAV ── */
.nav{position:fixed;top:0;left:0;right:0;z-index:1000;padding:.85rem 2rem;
  display:flex;align-items:center;justify-content:space-between;
  background:rgba(13,0,24,.96);border-bottom:1px solid rgba(212,175,55,.18);backdrop-filter:blur(10px);}
.nav-logo{font-family:'Cinzel Decorative',serif;font-weight:900;font-size:.95rem;
  text-decoration:none;display:flex;align-items:center;gap:.5rem;
  background:linear-gradient(135deg,var(--gold),var(--rose),var(--magenta));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.nav-logo img{width:26px;height:26px;object-fit:contain;mix-blend-mode:screen;filter:brightness(1.6) drop-shadow(0 0 5px rgba(155,27,110,.7));}
.nav-links{display:flex;align-items:center;gap:1.6rem;list-style:none;}
.nav-links a{color:rgba(245,240,232,.6);text-decoration:none;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;transition:color .25s;}
.nav-links a:hover,.nav-links a.active{color:var(--gold);}
.nav-back{display:flex;align-items:center;gap:.4rem;color:rgba(245,240,232,.45);text-decoration:none;
  font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;
  border:1px solid rgba(212,175,55,.18);padding:.3rem .75rem;transition:all .25s;}
.nav-back:hover{color:var(--gold);border-color:rgba(212,175,55,.55);}
@media(max-width:700px){.nav-links{display:none;}.nav-back span{display:none;}}

/* ── HERO ── */
.hero{padding:7.5rem 2rem 3rem;text-align:center;position:relative;overflow:hidden;}
.hero::before{content:'';position:absolute;inset:0;
  background:radial-gradient(ellipse 70% 55% at 50% 0%,rgba(74,14,120,.5),transparent 70%);pointer-events:none;}
.hero-sup{font-family:'Josefin Sans',sans-serif;font-size:.6rem;letter-spacing:.38em;
  text-transform:uppercase;color:var(--gold);display:flex;align-items:center;justify-content:center;gap:.7rem;margin-bottom:.9rem;}
.hero-sup::before,.hero-sup::after{content:'';flex:1;max-width:55px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.5));}
.hero-sup::after{transform:scaleX(-1);}
.hero-title{font-family:'Cinzel Decorative',serif;font-size:clamp(2rem,5.5vw,4rem);
  font-weight:900;line-height:1.1;margin-bottom:1rem;}
.hero-title .g{background:linear-gradient(135deg,var(--gold),var(--rose),var(--magenta));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.hero-sub{font-family:'Crimson Text',serif;font-style:italic;
  font-size:clamp(.95rem,2.3vw,1.18rem);color:rgba(245,240,232,.55);
  max-width:480px;margin:0 auto 2rem;line-height:1.7;}
.divider{display:flex;align-items:center;justify-content:center;gap:.55rem;
  margin:0 auto 2.5rem;max-width:240px;}
.divider-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.4));}
.divider-line:last-child{transform:scaleX(-1);}
.divider i{color:rgba(212,175,55,.5);font-size:.58rem;}

/* ── FILTER TABS ── */
.tabs{display:flex;align-items:center;justify-content:center;gap:.7rem;flex-wrap:wrap;margin-bottom:1.5rem;}
.tab{font-family:'Josefin Sans',sans-serif;font-size:.6rem;letter-spacing:.18em;
  text-transform:uppercase;padding:.5rem 1.3rem;border:1px solid rgba(212,175,55,.22);
  background:transparent;color:rgba(245,240,232,.45);transition:all .3s;position:relative;overflow:hidden;}
.tab::before{content:'';position:absolute;inset:0;
  background:linear-gradient(135deg,rgba(155,27,110,.12),rgba(74,14,120,.12));opacity:0;transition:opacity .3s;}
.tab:hover::before,.tab.active::before{opacity:1;}
.tab:hover,.tab.active{color:var(--gold);border-color:rgba(212,175,55,.55);}
.tab.active{box-shadow:0 0 22px rgba(212,175,55,.15),inset 0 -2px 0 var(--gold);}

/* ── CARDS STAGE ── */
.stage{
  max-width:1380px;margin:0 auto;
  padding:1rem 2rem 5rem;
}
/* Grid de cartas */
.deck{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(var(--card-w),1fr));
  gap:2.2rem 1.6rem;
  justify-items:center;
}
@media(max-width:640px){
  :root{--card-w:155px;--card-h:248px;}
  .deck{gap:1.4rem .9rem;}
}
@media(max-width:400px){
  :root{--card-w:140px;--card-h:224px;}
  .deck{gap:1rem .7rem;}
}

/* ── GERAÇÃO LABEL ── */
.gen-sep{
  grid-column:1/-1;
  display:flex;align-items:center;gap:.9rem;
  font-family:'Josefin Sans',sans-serif;font-size:.58rem;letter-spacing:.32em;
  text-transform:uppercase;color:rgba(212,175,55,.45);
  margin-top:.5rem;margin-bottom:-.6rem;
}
.gen-sep::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(212,175,55,.2),transparent);}

/* ── CARTA WRAPPER ── */
.card-wrap{
  width:var(--card-w);height:var(--card-h);
  perspective:900px;
  will-change:transform;
}
/* scene — recebe o tilt */
.card-scene{
  width:100%;height:100%;
  position:relative;
  transform-style:preserve-3d;
  transition:transform .55s ease,box-shadow .55s ease;
}
/* frente e verso */
.card-face{
  position:absolute;inset:0;
  border-radius:12px;overflow:hidden;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;
}
.card-back{transform:rotateY(180deg);}
/* flip ao hover */
.card-wrap:hover .card-scene{transform:rotateY(180deg) scale(1.06);}

/* ── VERSO DA CARTA (padrão TCB) ── */
.card-back{
  background:linear-gradient(160deg,var(--deep),var(--midnight));
  border:2px solid rgba(212,175,55,.35);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:.7rem;
  position:relative;overflow:hidden;
}
.card-back::before{
  content:'';position:absolute;inset:8px;
  border:1px solid rgba(212,175,55,.18);border-radius:7px;pointer-events:none;
}
/* padrão losango */
.card-back::after{
  content:'';position:absolute;inset:0;opacity:.06;
  background-image:
    repeating-linear-gradient(45deg,rgba(212,175,55,.6) 0,rgba(212,175,55,.6) 1px,transparent 0,transparent 50%),
    repeating-linear-gradient(-45deg,rgba(212,175,55,.6) 0,rgba(212,175,55,.6) 1px,transparent 0,transparent 50%);
  background-size:22px 22px;
}
.back-logo{
  width:56px;height:56px;object-fit:contain;
  mix-blend-mode:screen;filter:brightness(2) drop-shadow(0 0 10px rgba(212,175,55,.6));
  position:relative;z-index:2;
}
.back-title{
  font-family:'UnifrakturMaguntia',cursive;
  font-size:clamp(.95rem,3vw,1.1rem);
  color:var(--gold);letter-spacing:.06em;
  position:relative;z-index:2;text-align:center;line-height:1.3;
}
.back-sub{
  font-family:'Josefin Sans',sans-serif;font-size:.5rem;letter-spacing:.28em;
  text-transform:uppercase;color:rgba(212,175,55,.4);
  position:relative;z-index:2;
}
/* cantos dourados no verso */
.back-corner{position:absolute;width:18px;height:18px;z-index:3;}
.back-corner.tl{top:14px;left:14px;border-top:2px solid rgba(212,175,55,.55);border-left:2px solid rgba(212,175,55,.55);}
.back-corner.tr{top:14px;right:14px;border-top:2px solid rgba(212,175,55,.55);border-right:2px solid rgba(212,175,55,.55);}
.back-corner.bl{bottom:14px;left:14px;border-bottom:2px solid rgba(212,175,55,.55);border-left:2px solid rgba(212,175,55,.55);}
.back-corner.br{bottom:14px;right:14px;border-bottom:2px solid rgba(212,175,55,.55);border-right:2px solid rgba(212,175,55,.55);}

/* ── FRENTE DA CARTA ── */
.card-front{
  background:var(--midnight);
  border:2px solid rgba(212,175,55,.28);
  display:flex;flex-direction:column;
  position:relative;overflow:hidden;
}
/* borda interna */
.card-front::before{
  content:'';position:absolute;inset:6px;
  border:1px solid rgba(212,175,55,.14);border-radius:7px;
  z-index:6;pointer-events:none;
}
/* cantos da frente */
.front-tl,.front-tr,.front-bl,.front-br{
  position:absolute;width:14px;height:14px;z-index:7;pointer-events:none;
}
.front-tl{top:10px;left:10px;border-top:2px solid rgba(212,175,55,.5);border-left:2px solid rgba(212,175,55,.5);}
.front-tr{top:10px;right:10px;border-top:2px solid rgba(212,175,55,.5);border-right:2px solid rgba(212,175,55,.5);}
.front-bl{bottom:10px;left:10px;border-bottom:2px solid rgba(212,175,55,.5);border-left:2px solid rgba(212,175,55,.5);}
.front-br{bottom:10px;right:10px;border-bottom:2px solid rgba(212,175,55,.5);border-right:2px solid rgba(212,175,55,.5);}

/* Naipe no canto (topo e fundo invertido) */
.suit{
  position:absolute;top:14px;left:14px;
  display:flex;flex-direction:column;align-items:center;
  z-index:8;line-height:1;gap:1px;
}
.suit-b{bottom:14px;right:14px;top:auto;left:auto;transform:rotate(180deg);}
.suit-symbol{font-size:clamp(.85rem,3vw,1rem);filter:drop-shadow(0 0 4px rgba(212,175,55,.4));}
.suit-rank{font-family:'Cinzel Decorative',serif;font-size:clamp(.58rem,2vw,.7rem);color:var(--gold);letter-spacing:0;}

/* Arte central */
.card-art{
  flex:1;position:relative;overflow:hidden;
  display:flex;align-items:flex-end;justify-content:center;
  min-height:0;
}
.card-art-bg{position:absolute;inset:0;z-index:0;transition:transform .5s;}
.card-art-emoji{
  font-size:clamp(4.5rem,22vw,6.8rem);
  position:relative;z-index:2;
  margin-bottom:clamp(1.5rem,5vw,2rem);
  filter:drop-shadow(0 0 20px rgba(155,27,110,.7));
  transition:transform .45s,filter .45s;
  line-height:1;
}
/* gradiente sobre arte */
.card-art::after{
  content:'';position:absolute;inset:0;z-index:3;pointer-events:none;
  background:linear-gradient(to bottom,rgba(8,0,18,.05) 0%,transparent 25%,rgba(8,0,18,.55) 68%,rgba(8,0,18,.98) 100%);
}

/* Badge status */
.card-badge{
  position:absolute;top:12px;right:12px;z-index:9;
  font-family:'Josefin Sans',sans-serif;font-size:.44rem;letter-spacing:.18em;
  text-transform:uppercase;padding:.18rem .46rem;
  border:1px solid;backdrop-filter:blur(5px);
}
.bl{color:#ff4848;border-color:#ff4848;background:rgba(255,72,72,.1);animation:lp 1.5s ease-in-out infinite;}
.bn{color:var(--gold);border-color:rgba(212,175,55,.55);background:rgba(212,175,55,.08);}
.bh{color:var(--silver);border-color:rgba(168,169,173,.4);background:rgba(168,169,173,.07);}
.bd{color:#c070e0;border-color:rgba(192,112,224,.5);background:rgba(192,112,224,.1);}
@keyframes lp{0%,100%{box-shadow:0 0 0 0 rgba(255,72,72,0);}50%{box-shadow:0 0 0 4px rgba(255,72,72,.22);}}

/* Info na base */
.card-info{
  padding:.6rem .75rem .65rem;
  background:rgba(8,0,18,.97);
  position:relative;z-index:5;
  border-top:1px solid rgba(212,175,55,.12);
}
.card-name{
  font-family:'Cinzel Decorative',serif;
  font-size:clamp(.6rem,1.8vw,.75rem);
  color:var(--cream);line-height:1.2;margin-bottom:.08rem;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
.card-alias{
  font-family:'Crimson Text',serif;font-style:italic;
  color:var(--gold);font-size:clamp(.6rem,1.7vw,.7rem);opacity:.8;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
/* subs */
.card-subs{
  font-family:'Josefin Sans',sans-serif;font-size:.48rem;
  color:rgba(245,240,232,.22);margin-top:.32rem;letter-spacing:.1em;
}
.card-subs span{color:var(--gold);font-weight:600;}

/* Ícones sociais na base */
.card-socials{
  display:flex;gap:.3rem;margin-top:.4rem;
  flex-wrap:wrap;
}
.cs{
  width:22px;height:22px;
  border:1px solid rgba(212,175,55,.2);
  display:flex;align-items:center;justify-content:center;
  color:rgba(245,240,232,.45);text-decoration:none;
  font-size:.6rem;background:rgba(8,0,18,.7);
  transition:all .22s;
}
.cs:hover{border-color:var(--gold);color:var(--gold);background:rgba(212,175,55,.12);transform:scale(1.14);}

/* foil holográfico */
.card-foil{
  position:absolute;inset:0;z-index:5;border-radius:12px;
  opacity:0;pointer-events:none;transition:opacity .2s;
  background:
    radial-gradient(ellipse 70% 70% at var(--mx,50%) var(--my,50%),
      rgba(255,255,255,.1) 0%,rgba(212,175,55,.16) 16%,
      rgba(200,50,180,.13) 36%,rgba(74,14,120,.08) 58%,transparent 78%),
    linear-gradient(135deg,rgba(212,175,55,.03) 0%,rgba(155,27,110,.05) 50%,rgba(212,175,55,.03) 100%);
  mix-blend-mode:screen;
}

/* ── CARTA DUO ── */
.duo-wrap{grid-column:span 2;}
@media(max-width:480px){.duo-wrap{grid-column:span 2;}}
.duo-scene{
  width:100%;height:calc(var(--card-h) * .72);
  position:relative;transform-style:preserve-3d;
  transition:transform .55s ease,box-shadow .55s ease;
}
.duo-wrap:hover .duo-scene{transform:scale(1.04);}
.duo-face{
  position:absolute;inset:0;border-radius:12px;overflow:hidden;
  border:2px solid rgba(212,175,55,.28);
  background:var(--midnight);
  display:grid;grid-template-columns:1fr 1fr;
}
.duo-half{position:relative;overflow:hidden;display:flex;align-items:flex-end;justify-content:center;}
.duo-half:first-child{background:linear-gradient(135deg,rgba(155,27,110,.3),rgba(50,0,80,.5));}
.duo-half:last-child{background:linear-gradient(135deg,rgba(74,14,120,.4),rgba(26,0,48,.6));}
.duo-half img{width:100%;height:calc(var(--card-h)*.64);object-fit:contain;object-position:bottom center;
  filter:drop-shadow(0 0 18px rgba(155,27,110,.5));transition:transform .45s,filter .45s;}
.duo-wrap:hover .duo-half img{transform:scale(1.05) translateY(-5px);filter:drop-shadow(0 0 28px rgba(155,27,110,.8)) brightness(1.05);}
.duo-half::after{content:'';position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(to bottom,transparent 50%,rgba(8,0,18,.7) 100%);z-index:2;}
/* linha central */
.duo-divider{
  position:absolute;top:0;bottom:0;left:50%;width:1px;z-index:5;
  background:linear-gradient(to bottom,transparent 5%,rgba(212,175,55,.65) 30%,rgba(155,27,110,.8) 70%,transparent 95%);
}
.duo-center-badge{
  position:absolute;top:.7rem;left:50%;transform:translateX(-50%);z-index:6;
  background:rgba(13,0,26,.92);border:1px solid rgba(212,175,55,.45);
  padding:.18rem .75rem;font-family:'Josefin Sans',sans-serif;
  font-size:.48rem;letter-spacing:.25em;color:var(--gold);
  white-space:nowrap;backdrop-filter:blur(4px);
}
.duo-name-overlay{
  position:absolute;bottom:0;left:0;right:0;z-index:4;
  display:flex;justify-content:space-between;align-items:flex-end;
  padding:.4rem .8rem .5rem;
  background:linear-gradient(to top,rgba(8,0,18,.92) 0%,transparent 100%);
}
.duo-char-name{font-family:'Josefin Sans',sans-serif;font-size:.52rem;
  letter-spacing:.18em;text-transform:uppercase;color:rgba(245,240,232,.65);}
/* duo info bar */
.duo-info{
  padding:.55rem .85rem .6rem;
  background:rgba(8,0,18,.97);border-top:1px solid rgba(212,175,55,.12);
  border-radius:0 0 12px 12px;
}
.duo-info .d-name{font-family:'Cinzel Decorative',serif;font-size:clamp(.7rem,2vw,.85rem);
  color:var(--cream);margin-bottom:.08rem;}
.duo-info .d-name span{color:var(--gold);}
.duo-info .d-alias{font-family:'Crimson Text',serif;font-style:italic;
  color:var(--gold);font-size:.7rem;opacity:.8;}
.duo-info .d-soc{display:flex;gap:.28rem;margin-top:.4rem;}

/* ── REVEAL ── */
.reveal{opacity:0;transform:translateY(22px) scale(.97);transition:opacity .55s ease,transform .55s ease;}
.reveal.visible{opacity:1;transform:none;}

/* ── MODAL ── */
.modal-ov{
  position:fixed;inset:0;z-index:10000;
  background:rgba(4,0,10,.9);backdrop-filter:blur(14px) saturate(1.4);
  display:flex;align-items:center;justify-content:center;padding:1rem;
  opacity:0;pointer-events:none;transition:opacity .35s;
}
.modal-ov.open{opacity:1;pointer-events:all;}
.modal-box{
  position:relative;width:100%;max-width:820px;
  background:linear-gradient(160deg,rgba(16,0,32,.99),rgba(7,0,16,.99));
  border:1px solid rgba(212,175,55,.22);border-radius:8px;
  max-height:90vh;overflow-y:auto;
  transform:translateY(28px) scale(.96);
  transition:transform .38s cubic-bezier(.22,1,.36,1);
  scrollbar-width:thin;scrollbar-color:var(--magenta) transparent;
}
.modal-ov.open .modal-box{transform:none;}
.modal-box::-webkit-scrollbar{width:4px;}
.modal-box::-webkit-scrollbar-thumb{background:var(--magenta);}
.modal-close{
  position:absolute;top:1rem;right:1rem;z-index:20;
  width:32px;height:32px;border:1px solid rgba(212,175,55,.28);
  background:rgba(8,0,18,.8);color:rgba(245,240,232,.65);
  display:flex;align-items:center;justify-content:center;
  font-size:.8rem;transition:all .25s;backdrop-filter:blur(4px);
}
.modal-close:hover{border-color:var(--gold);color:var(--gold);background:rgba(212,175,55,.1);}

/* hero do modal */
.m-hero{
  position:relative;width:100%;min-height:280px;
  display:flex;align-items:flex-end;overflow:hidden;
}
.m-hero-bg{position:absolute;inset:0;z-index:0;display:flex;align-items:center;justify-content:center;}
.m-hero-emoji{font-size:clamp(6rem,18vw,10rem);filter:drop-shadow(0 0 40px rgba(155,27,110,.75));opacity:.8;line-height:1;}
.m-hero-duo{position:absolute;inset:0;z-index:1;display:grid;grid-template-columns:1fr 1fr;}
.m-hero-duo > div{display:flex;align-items:flex-end;justify-content:center;overflow:hidden;position:relative;}
.m-hero-duo > div:first-child{background:linear-gradient(135deg,rgba(155,27,110,.35),rgba(50,0,80,.55));}
.m-hero-duo > div:last-child{background:linear-gradient(135deg,rgba(74,14,120,.45),rgba(26,0,48,.65));}
.m-hero-duo > div img{width:100%;height:290px;object-fit:contain;object-position:bottom center;}
.m-hero::after{content:'';position:absolute;inset:0;z-index:5;pointer-events:none;
  background:linear-gradient(to top,rgba(8,0,18,.98) 0%,rgba(8,0,18,.35) 50%,transparent 100%);}
.m-hero-ov{position:relative;z-index:6;padding:1.8rem 2rem 1.4rem;width:100%;}
.m-gen{font-family:'Josefin Sans',sans-serif;font-size:.55rem;letter-spacing:.3em;text-transform:uppercase;
  color:var(--gold);display:flex;align-items:center;gap:.5rem;margin-bottom:.6rem;}
.m-gen::before{content:'✦';color:rgba(212,175,55,.4);}
.m-name{font-family:'Cinzel Decorative',serif;font-size:clamp(1.3rem,4vw,2.1rem);
  font-weight:900;color:var(--cream);line-height:1.1;margin-bottom:.35rem;}
.m-alias{font-family:'Crimson Text',serif;font-style:italic;
  color:var(--gold);font-size:clamp(.95rem,2.5vw,1.15rem);opacity:.88;}

/* corpo do modal */
.m-body{padding:1.4rem 2rem 2rem;}
.m-row{display:grid;grid-template-columns:1fr auto;gap:1.4rem;align-items:start;margin-bottom:1.4rem;}
@media(max-width:520px){.m-row{grid-template-columns:1fr;}}
.m-desc{font-family:'Crimson Text',serif;font-size:1rem;line-height:1.75;color:rgba(245,240,232,.78);}
.m-stats{display:flex;flex-direction:column;gap:.65rem;min-width:120px;}
.m-stat{text-align:center;padding:.65rem .85rem;border:1px solid rgba(212,175,55,.14);background:rgba(212,175,55,.04);}
.m-stat-n{font-family:'Cinzel Decorative',serif;font-size:1rem;color:var(--gold);display:block;}
.m-stat-l{font-size:.5rem;letter-spacing:.15em;text-transform:uppercase;color:rgba(245,240,232,.3);margin-top:.18rem;}
.m-sep{height:1px;margin:1.1rem 0;background:linear-gradient(90deg,transparent,rgba(212,175,55,.22),transparent);}
.m-tags{display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:1.4rem;}
.m-tag{font-size:.52rem;letter-spacing:.1em;text-transform:uppercase;padding:.18rem .55rem;
  border:1px solid rgba(155,27,110,.35);color:rgba(245,240,232,.5);background:rgba(155,27,110,.07);transition:all .2s;}
.m-tag:hover{border-color:var(--gold);color:var(--gold);background:rgba(212,175,55,.07);}
.m-socials{display:flex;gap:.7rem;flex-wrap:wrap;padding-top:1.1rem;border-top:1px solid rgba(212,175,55,.1);}
.m-s{display:flex;align-items:center;gap:.45rem;padding:.55rem 1.1rem;
  border:1px solid rgba(212,175,55,.22);color:rgba(245,240,232,.65);text-decoration:none;
  font-family:'Josefin Sans',sans-serif;font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;
  background:rgba(8,0,18,.7);transition:all .25s;}
.m-s:hover{border-color:var(--gold);color:var(--gold);background:rgba(212,175,55,.08);}
.m-s i{font-size:.82rem;}

/* ── FOOTER ── */
.foot{text-align:center;padding:1.8rem;border-top:1px solid rgba(212,175,55,.1);
  font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;color:rgba(245,240,232,.22);}
.foot a{color:rgba(212,175,55,.35);text-decoration:none;}
.foot a:hover{color:var(--gold);}

/* particles canvas */
#ptcv{position:fixed;inset:0;pointer-events:none;z-index:0;}
</style>
</head>
<body>
<canvas id="ptcv"></canvas>
<div id="cur"></div>

<!-- NAV -->
<nav class="nav">
  <a href="/" class="nav-logo">
    <img src="/static/tcb-logo.png" alt="TCB"/>
    The Cursed Bunnies
  </a>
  <ul class="nav-links">
    <li><a href="/">Início</a></li>
    <li><a href="/#roster">Roster</a></li>
    <li><a href="/talents" class="active">Talents</a></li>
    <li><a href="/#auditions">Audições</a></li>
  </ul>
  <a href="/" class="nav-back"><i class="fas fa-arrow-left"></i><span>&nbsp;Voltar</span></a>
</nav>

<!-- HERO -->
<header class="hero">
  <p class="hero-sup">✦ The Cursed Bunnies ✦</p>
  <h1 class="hero-title"><span class="g">Cartas do Destino</span></h1>
  <p class="hero-sub">Cada talento é uma carta única no baralho do Wonderland.<br/>Passe o mouse para revelar o segredo de cada uma.</p>
  <div class="divider">
    <div class="divider-line"></div>
    <i class="fas fa-skull"></i>
    <i class="fas fa-spade" style="color:rgba(212,175,55,.3);font-size:.5rem;"></i>
    <i class="fas fa-skull"></i>
    <div class="divider-line"></div>
  </div>
  <div class="tabs">
    <button class="tab active" data-f="all">Todas</button>
    <button class="tab" data-f="gen1">1ª Geração</button>
    <button class="tab" data-f="gen2">2ª Geração</button>
    <button class="tab" data-f="live">● Live</button>
    <button class="tab" data-f="duo">Duo</button>
  </div>
</header>

<!-- DECK -->
<main class="stage">
  <div class="deck" id="deck">

    <!-- ── GEN 1 ── -->
    <div class="gen-sep reveal" data-g="gen1">✦ Primeira Geração</div>

    <!-- JURAKOTO & JUJU — Duo -->
    <div class="duo-wrap reveal" data-g="gen1" data-f="gen1 duo" id="cjurajuju">
      <div class="duo-scene" id="ds-jurajuju">
        <div class="duo-face">
          <div class="duo-half">
            <img src="/static/juju.png" alt="Juju"/>
          </div>
          <div class="duo-half">
            <img src="/static/jurakoto.png" alt="Jurakoto"/>
          </div>
          <div class="duo-divider"></div>
          <div class="duo-center-badge">✦ Duo • Gen 1</div>
          <div class="duo-name-overlay">
            <span class="duo-char-name">Juju</span>
            <span class="duo-char-name">Jurakoto</span>
          </div>
        </div>
      </div>
      <div class="duo-info">
        <div class="d-name">Jurakoto <span>&amp;</span> Juju</div>
        <div class="d-alias">"Os Experimentos do Além-Espelho"</div>
        <div class="d-soc">
          <a href="https://www.tiktok.com/@jurakoto" target="_blank" class="cs" title="TikTok" onclick="event.stopPropagation()"><i class="fab fa-tiktok"></i></a>
        </div>
      </div>
    </div>

    <!-- MORA NIGHTSHADE -->
    <div class="card-wrap reveal" data-g="gen1" data-f="gen1 live" id="cmora">
      <div class="card-scene" id="cs-mora">
        <div class="card-face card-front">
          <div class="front-tl"></div><div class="front-tr"></div>
          <div class="front-bl"></div><div class="front-br"></div>
          <div class="card-foil"></div>
          <div class="suit"><span class="suit-symbol" style="color:#c0392b;">♥</span><span class="suit-rank">Q</span></div>
          <div class="suit suit-b"><span class="suit-symbol" style="color:#c0392b;">♥</span><span class="suit-rank">Q</span></div>
          <span class="card-badge bl">● Live</span>
          <div class="card-art">
            <div class="card-art-bg" style="background:radial-gradient(circle at 50% 30%,rgba(139,0,0,.38),rgba(74,14,120,.55));"></div>
            <span class="card-art-emoji">🐰</span>
          </div>
          <div class="card-info">
            <div class="card-name">Mora Nightshade</div>
            <div class="card-alias">"A Rainha Sem Coração"</div>
            <div class="card-subs"><span>487K</span> seguidores</div>
            <div class="card-socials">
              <a href="#" class="cs" onclick="event.stopPropagation()" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitch"><i class="fab fa-twitch"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="TikTok"><i class="fab fa-tiktok"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitter"><i class="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <div class="back-corner tl"></div><div class="back-corner tr"></div>
          <div class="back-corner bl"></div><div class="back-corner br"></div>
          <img src="/static/tcb-logo.png" class="back-logo" alt="TCB"/>
          <div class="back-title">The Cursed<br/>Bunnies</div>
          <div class="back-sub">Wonderland Agency</div>
        </div>
      </div>
    </div>

    <!-- CARVER GRIMWICK -->
    <div class="card-wrap reveal" data-g="gen1" data-f="gen1 live" id="ccarver">
      <div class="card-scene" id="cs-carver">
        <div class="card-face card-front">
          <div class="front-tl"></div><div class="front-tr"></div>
          <div class="front-bl"></div><div class="front-br"></div>
          <div class="card-foil"></div>
          <div class="suit"><span class="suit-symbol" style="color:#a8a9ad;">♠</span><span class="suit-rank">K</span></div>
          <div class="suit suit-b"><span class="suit-symbol" style="color:#a8a9ad;">♠</span><span class="suit-rank">K</span></div>
          <span class="card-badge bl">● Live</span>
          <div class="card-art">
            <div class="card-art-bg" style="background:radial-gradient(circle at 50% 30%,rgba(100,0,80,.4),rgba(26,0,48,.65));"></div>
            <span class="card-art-emoji">🕷️</span>
          </div>
          <div class="card-info">
            <div class="card-name">Carver Grimwick</div>
            <div class="card-alias">"O Escultor de Pesadelos"</div>
            <div class="card-subs"><span>321K</span> seguidores</div>
            <div class="card-socials">
              <a href="#" class="cs" onclick="event.stopPropagation()" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitch"><i class="fab fa-twitch"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="TikTok"><i class="fab fa-tiktok"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitter"><i class="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <div class="back-corner tl"></div><div class="back-corner tr"></div>
          <div class="back-corner bl"></div><div class="back-corner br"></div>
          <img src="/static/tcb-logo.png" class="back-logo" alt="TCB"/>
          <div class="back-title">The Cursed<br/>Bunnies</div>
          <div class="back-sub">Wonderland Agency</div>
        </div>
      </div>
    </div>

    <!-- THORN EVERBLOOM -->
    <div class="card-wrap reveal" data-g="gen1" data-f="gen1" id="cthorn">
      <div class="card-scene" id="cs-thorn">
        <div class="card-face card-front">
          <div class="front-tl"></div><div class="front-tr"></div>
          <div class="front-bl"></div><div class="front-br"></div>
          <div class="card-foil"></div>
          <div class="suit"><span class="suit-symbol" style="color:#c0392b;">♦</span><span class="suit-rank">J</span></div>
          <div class="suit suit-b"><span class="suit-symbol" style="color:#c0392b;">♦</span><span class="suit-rank">J</span></div>
          <span class="card-badge bh">Hiatus</span>
          <div class="card-art">
            <div class="card-art-bg" style="background:radial-gradient(circle at 50% 30%,rgba(20,60,0,.45),rgba(26,0,48,.6));"></div>
            <span class="card-art-emoji">🌹</span>
          </div>
          <div class="card-info">
            <div class="card-name">Thorn Everbloom</div>
            <div class="card-alias">"A Jardineira do Caos"</div>
            <div class="card-subs"><span>89K</span> seguidores</div>
            <div class="card-socials">
              <a href="#" class="cs" onclick="event.stopPropagation()" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="TikTok"><i class="fab fa-tiktok"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitter"><i class="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <div class="back-corner tl"></div><div class="back-corner tr"></div>
          <div class="back-corner bl"></div><div class="back-corner br"></div>
          <img src="/static/tcb-logo.png" class="back-logo" alt="TCB"/>
          <div class="back-title">The Cursed<br/>Bunnies</div>
          <div class="back-sub">Wonderland Agency</div>
        </div>
      </div>
    </div>

    <!-- ── GEN 2 ── -->
    <div class="gen-sep reveal" data-g="gen2">✦ Segunda Geração</div>

    <!-- HEX DOLLMAKER -->
    <div class="card-wrap reveal" data-g="gen2" data-f="gen2 live" id="chex">
      <div class="card-scene" id="cs-hex">
        <div class="card-face card-front">
          <div class="front-tl"></div><div class="front-tr"></div>
          <div class="front-bl"></div><div class="front-br"></div>
          <div class="card-foil"></div>
          <div class="suit"><span class="suit-symbol" style="color:#a8a9ad;">♣</span><span class="suit-rank">A</span></div>
          <div class="suit suit-b"><span class="suit-symbol" style="color:#a8a9ad;">♣</span><span class="suit-rank">A</span></div>
          <span class="card-badge bn">New</span>
          <div class="card-art">
            <div class="card-art-bg" style="background:radial-gradient(circle at 50% 30%,rgba(74,14,120,.45),rgba(13,0,24,.7));"></div>
            <span class="card-art-emoji">🦇</span>
          </div>
          <div class="card-info">
            <div class="card-name">Hex Dollmaker</div>
            <div class="card-alias">"A Costureira dos Sonhos"</div>
            <div class="card-subs"><span>203K</span> seguidores</div>
            <div class="card-socials">
              <a href="#" class="cs" onclick="event.stopPropagation()" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitch"><i class="fab fa-twitch"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="TikTok"><i class="fab fa-tiktok"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitter"><i class="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <div class="back-corner tl"></div><div class="back-corner tr"></div>
          <div class="back-corner bl"></div><div class="back-corner br"></div>
          <img src="/static/tcb-logo.png" class="back-logo" alt="TCB"/>
          <div class="back-title">The Cursed<br/>Bunnies</div>
          <div class="back-sub">Wonderland Agency</div>
        </div>
      </div>
    </div>

    <!-- SABLE LUNARIS -->
    <div class="card-wrap reveal" data-g="gen2" data-f="gen2 live" id="csable">
      <div class="card-scene" id="cs-sable">
        <div class="card-face card-front">
          <div class="front-tl"></div><div class="front-tr"></div>
          <div class="front-bl"></div><div class="front-br"></div>
          <div class="card-foil"></div>
          <div class="suit"><span class="suit-symbol" style="color:#9b1b6e;">♥</span><span class="suit-rank">Q</span></div>
          <div class="suit suit-b"><span class="suit-symbol" style="color:#9b1b6e;">♥</span><span class="suit-rank">Q</span></div>
          <span class="card-badge bn">New</span>
          <div class="card-art">
            <div class="card-art-bg" style="background:radial-gradient(circle at 50% 30%,rgba(0,30,60,.45),rgba(26,0,48,.6));"></div>
            <span class="card-art-emoji">🌙</span>
          </div>
          <div class="card-info">
            <div class="card-name">Sable Lunaris</div>
            <div class="card-alias">"A Cantora da Lua Negra"</div>
            <div class="card-subs"><span>156K</span> seguidores</div>
            <div class="card-socials">
              <a href="#" class="cs" onclick="event.stopPropagation()" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="TikTok"><i class="fab fa-tiktok"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitter"><i class="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <div class="back-corner tl"></div><div class="back-corner tr"></div>
          <div class="back-corner bl"></div><div class="back-corner br"></div>
          <img src="/static/tcb-logo.png" class="back-logo" alt="TCB"/>
          <div class="back-title">The Cursed<br/>Bunnies</div>
          <div class="back-sub">Wonderland Agency</div>
        </div>
      </div>
    </div>

    <!-- VEX MIRRORBORN -->
    <div class="card-wrap reveal" data-g="gen2" data-f="gen2 live" id="cvex">
      <div class="card-scene" id="cs-vex">
        <div class="card-face card-front">
          <div class="front-tl"></div><div class="front-tr"></div>
          <div class="front-bl"></div><div class="front-br"></div>
          <div class="card-foil"></div>
          <div class="suit"><span class="suit-symbol" style="color:#4a0e78;">♠</span><span class="suit-rank">K</span></div>
          <div class="suit suit-b"><span class="suit-symbol" style="color:#4a0e78;">♠</span><span class="suit-rank">K</span></div>
          <span class="card-badge bn">New</span>
          <div class="card-art">
            <div class="card-art-bg" style="background:radial-gradient(circle at 50% 30%,rgba(50,0,80,.5),rgba(13,0,24,.75));"></div>
            <span class="card-art-emoji">🎭</span>
          </div>
          <div class="card-info">
            <div class="card-name">Vex Mirrorborn</div>
            <div class="card-alias">"O Ator do Lado Sombrio"</div>
            <div class="card-subs"><span>71K</span> seguidores</div>
            <div class="card-socials">
              <a href="#" class="cs" onclick="event.stopPropagation()" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="TikTok"><i class="fab fa-tiktok"></i></a>
              <a href="#" class="cs" onclick="event.stopPropagation()" title="Twitter"><i class="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <div class="back-corner tl"></div><div class="back-corner tr"></div>
          <div class="back-corner bl"></div><div class="back-corner br"></div>
          <img src="/static/tcb-logo.png" class="back-logo" alt="TCB"/>
          <div class="back-title">The Cursed<br/>Bunnies</div>
          <div class="back-sub">Wonderland Agency</div>
        </div>
      </div>
    </div>

  </div><!-- /deck -->
</main>

<!-- MODAL -->
<div class="modal-ov" id="mdOv" onclick="closeMd(event)">
  <div class="modal-box" id="mdBox">
    <button class="modal-close" onclick="closeMdDirect()"><i class="fas fa-times"></i></button>
    <div id="mdContent"></div>
  </div>
</div>

<!-- FOOTER -->
<footer class="foot">
  <p>© 2024 The Cursed Bunnies Agency &nbsp;·&nbsp; <a href="/">Início</a> &nbsp;·&nbsp; <a href="/#auditions">Audições</a></p>
  <p style="margin-top:.35rem;font-family:'UnifrakturMaguntia',cursive;font-size:.8rem;opacity:.2;">We're All Mad Here</p>
</footer>

<script>
/* CURSOR */
const cur = document.getElementById('cur');
let mx=0,my=0,cx=0,cy=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
(function ac(){cx+=(mx-cx)*.15;cy+=(my-cy)*.15;cur.style.left=(cx-4)+'px';cur.style.top=(cy-4)+'px';requestAnimationFrame(ac);})();
document.querySelectorAll('a,button,.card-wrap,.duo-wrap').forEach(el=>{
  el.addEventListener('mouseenter',()=>cur.classList.add('h'));
  el.addEventListener('mouseleave',()=>cur.classList.remove('h'));
});

/* PARTICLES */
(function(){
  const cv=document.getElementById('ptcv'),c=cv.getContext('2d');
  function r(){cv.width=innerWidth;cv.height=innerHeight;}r();addEventListener('resize',r);
  const ps=Array.from({length:80},()=>({
    x:Math.random()*innerWidth,y:Math.random()*innerHeight,
    sz:Math.random()*1.6+.3,sx:(Math.random()-.5)*.28,sy:-(Math.random()*.4+.08),
    op:Math.random()*.5+.05,
    col:Math.random()>.55?'#d4af37':Math.random()>.5?'#9b1b6e':'#8b0000'
  }));
  function draw(){
    c.clearRect(0,0,cv.width,cv.height);
    ps.forEach(p=>{
      p.x+=p.sx;p.y+=p.sy;
      if(p.y<-5){p.y=cv.height+5;p.x=Math.random()*cv.width;}
      c.save();c.globalAlpha=p.op;c.fillStyle=p.col;
      c.beginPath();c.arc(p.x,p.y,p.sz,0,Math.PI*2);c.fill();c.restore();
    });
    requestAnimationFrame(draw);
  }draw();
})();

/* REVEAL */
const rObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>rObs.observe(el));

/* FILTER TABS */
const tabs=document.querySelectorAll('.tab');
const allItems=document.querySelectorAll('.card-wrap,.duo-wrap,.gen-sep');
tabs.forEach(tab=>{
  tab.addEventListener('click',function(){
    tabs.forEach(t=>t.classList.remove('active'));
    this.classList.add('active');
    const f=this.dataset.f;
    allItems.forEach(item=>{
      if(item.classList.contains('gen-sep')){
        const g=item.dataset.g;
        const hasVis=f==='all'||document.querySelector(\`.card-wrap[data-f*="\${f}"][data-g="\${g}"],.duo-wrap[data-f*="\${f}"][data-g="\${g}"]\`);
        item.style.display=(f==='all'||f===g||hasVis)?'':'none';
        return;
      }
      const fi=item.dataset.f||'';
      const show=f==='all'||fi.includes(f);
      item.style.display=show?'':'none';
      if(show){item.classList.remove('visible');setTimeout(()=>item.classList.add('visible'),80);}
    });
  });
});

/* 3D TILT (frente da carta) */
(function(){
  const MAX=14,SC=1.06;
  function tilt(wrap,e){
    const scene=wrap.querySelector('.card-scene,.duo-scene');
    if(!scene)return;
    const r=wrap.getBoundingClientRect();
    const dx=(e.clientX-r.left-r.width/2)/(r.width/2);
    const dy=(e.clientY-r.top-r.height/2)/(r.height/2);
    // apenas tilt leve sem flip no tilt
    const foil=wrap.querySelector('.card-foil');
    if(foil){
      const px=((dx+1)/2*100).toFixed(1);
      const py=((dy+1)/2*100).toFixed(1);
      foil.style.setProperty('--mx',px+'%');
      foil.style.setProperty('--my',py+'%');
      foil.style.opacity='1';
    }
    wrap.style.boxShadow=\`\${-dx*16}px \${-dy*16}px 40px rgba(155,27,110,.45),\${-dx*16}px \${-dy*16}px 70px rgba(0,0,0,.5),0 0 22px rgba(212,175,55,.15)\`;
  }
  function reset(wrap){
    wrap.style.boxShadow='';
    const foil=wrap.querySelector('.card-foil');
    if(foil)foil.style.opacity='0';
  }
  document.querySelectorAll('.card-wrap,.duo-wrap').forEach(wrap=>{
    wrap.addEventListener('mousemove',e=>tilt(wrap,e));
    wrap.addEventListener('mouseleave',()=>reset(wrap));
  });
})();

/* TALENT DATA */
const td={
  jurajuju:{
    name:'Jurakoto & Juju',alias:'"Os Experimentos do Além-Espelho"',
    emoji:'🧬',gen:'Gen 1 • TCB',subs:'–',isDuo:true,
    tags:['Duo','Dark Sci-Fi','Irmãs','Lore Profundo','Gameplay','Colabs'],
    desc:'Dois corpos. Uma maldição compartilhada. Jurakoto e Juju não chegaram ao Wonderland — elas foram <em>trazidas</em>. Duas irmãs arrancadas do mundo real por experimentos científicos que cruzaram os limites do que jamais deveria existir. O laboratório as modificou, tentou separá-las, tentou apagar o que as tornava humanas — falhou em tudo. O vínculo entre elas não é de sangue apenas: é de frequência, de sobrevivência, de algo que os cientistas não tinham nome pra classificar. No Wonderland, finalmente encontraram um lugar onde ser um experimento é ser uma lenda.',
    social:[{icon:'fab fa-tiktok',label:'TikTok',url:'https://www.tiktok.com/@jurakoto'}],
    color:'#4a0e78',suit:'⚗',rank:'∞'
  },
  mora:{
    name:'Mora Nightshade',alias:'"A Rainha Sem Coração"',
    emoji:'🐰',gen:'Gen 1 • TCB',subs:'487K',status:'live',
    tags:['RPG','Horror','ASMR','Dark Fantasy','Survival Horror'],
    desc:'Mora surgiu das profundezas do Jardim das Rosas Negras, carregando consigo uma maldição que faz flores murcharem ao seu toque — e ela acha isso absolutamente hilário. Como líder de fato das TCBs, sua presença nos streams é magnética: uma mistura única de terror genuíno, humor autodepreciativo e ASMR que literalmente faz a audiência tremer de formas diferentes.',
    social:[
      {icon:'fab fa-youtube',label:'YouTube',url:'#'},
      {icon:'fab fa-twitch',label:'Twitch',url:'#'},
      {icon:'fab fa-tiktok',label:'TikTok',url:'#'},
      {icon:'fab fa-twitter',label:'Twitter',url:'#'}
    ],
    color:'#8b0000',suit:'♥',rank:'Q'
  },
  carver:{
    name:'Carver Grimwick',alias:'"O Escultor de Pesadelos"',
    emoji:'🕷️',gen:'Gen 1 • TCB',subs:'321K',status:'live',
    tags:['FPS','Caótico','Músico','Competitive','Comedy'],
    desc:'Ninguém sabe ao certo como Carver chegou ao Wonderland — ele certamente não lembra. O que se sabe é que suas sessões de FPS são o caos mais entretido da internet, e que sua voz grave e seu humor absurdo conquistaram uma base de fãs devotamente caótica. Produtor musical nas horas vagas.',
    social:[
      {icon:'fab fa-youtube',label:'YouTube',url:'#'},
      {icon:'fab fa-twitch',label:'Twitch',url:'#'},
      {icon:'fab fa-tiktok',label:'TikTok',url:'#'},
      {icon:'fab fa-twitter',label:'Twitter',url:'#'}
    ],
    color:'#640050',suit:'♠',rank:'K'
  },
  thorn:{
    name:'Thorn Everbloom',alias:'"A Jardineira do Caos"',
    emoji:'🌹',gen:'Gen 1 • TCB',subs:'89K',status:'hiatus',
    tags:['Cozy','Nature','Art','ASMR Botânico','Tranquilo'],
    desc:'Thorn cultiva rosas negras e ervas que não deveriam existir em seu jardim além do espelho. Atualmente em hiatus para curar uma "maldição sazonal" (ela diz que está bem, prometeu voltar na primavera do Wonderland). Suas streams cozy são um oásis de calma dentro do caos usual das TCBs.',
    social:[
      {icon:'fab fa-youtube',label:'YouTube',url:'#'},
      {icon:'fab fa-tiktok',label:'TikTok',url:'#'},
      {icon:'fab fa-twitter',label:'Twitter',url:'#'}
    ],
    color:'#143c00',suit:'♦',rank:'J'
  },
  hex:{
    name:'Hex Dollmaker',alias:'"A Costureira dos Sonhos"',
    emoji:'🦇',gen:'Gen 2 • TCB',subs:'203K',status:'new',
    tags:['Criativo','Minecraft','Lore','Art Streams','Cozy Horror'],
    desc:'Hex chegou ao Wonderland costurando pedaços de sonhos roubados em bonecas de pano. Sua habilidade de transformar qualquer jogo em uma narrativa elaborada de lore é lendária entre os fãs. Seus Minecraft streams são mais próximos de peças de teatro gótico do que de sessões de sobrevivência.',
    social:[
      {icon:'fab fa-youtube',label:'YouTube',url:'#'},
      {icon:'fab fa-twitch',label:'Twitch',url:'#'},
      {icon:'fab fa-tiktok',label:'TikTok',url:'#'},
      {icon:'fab fa-twitter',label:'Twitter',url:'#'}
    ],
    color:'#4a0e78',suit:'♣',rank:'A'
  },
  sable:{
    name:'Sable Lunaris',alias:'"A Cantora da Lua Negra"',
    emoji:'🌙',gen:'Gen 2 • TCB',subs:'156K',status:'new',
    tags:['Karaokê','Visual Novel','Cute','Cottagecore Dark','Story'],
    desc:'Sable desceu ao Wonderland seguindo uma melodia que só ela pode ouvir. A mais recente adição às TCBs rapidamente se tornou o coração emocional da agência: suas streams de visual novel fazem a audiência chorar, e seus karaokês fazem a mesma audiência bater palmas. Uma dualidade encantadora.',
    social:[
      {icon:'fab fa-youtube',label:'YouTube',url:'#'},
      {icon:'fab fa-tiktok',label:'TikTok',url:'#'},
      {icon:'fab fa-twitter',label:'Twitter',url:'#'}
    ],
    color:'#001e3c',suit:'♥',rank:'Q'
  },
  vex:{
    name:'Vex Mirrorborn',alias:'"O Ator do Lado Sombrio"',
    emoji:'🎭',gen:'Gen 2 • TCB',subs:'71K',status:'new',
    tags:['Roleplay','Debate','IRL','Psicologia','Dark Comedy'],
    desc:'Vex emergiu do espelho como um reflexo distorcido — igual ao original, mas com todos os defeitos exagerados e uma risada que faz a audiência pensar se está rindo com ele ou sendo caçoada. Seus streams de roleplay e debates filosóficos constroem uma atmosfera única onde horror psicológico encontra humor negro.',
    social:[
      {icon:'fab fa-youtube',label:'YouTube',url:'#'},
      {icon:'fab fa-tiktok',label:'TikTok',url:'#'},
      {icon:'fab fa-twitter',label:'Twitter',url:'#'}
    ],
    color:'#320050',suit:'♠',rank:'K'
  }
};

/* CLICK → MODAL */
document.querySelectorAll('.card-wrap,.duo-wrap').forEach(wrap=>{
  wrap.addEventListener('click',()=>{
    const id=wrap.id.replace('c','');
    openMd(id);
  });
});

function openMd(id){
  const t=td[id]; if(!t)return;
  const sm={live:'● Live',new:'New',hiatus:'Hiatus'};
  const sc={live:'#ff4848',new:'#d4af37',hiatus:'#a8a9ad'};
  const s=t.status||'';
  const heroH=t.isDuo
    ?\`<div class="m-hero-duo">
        <div><img src="/static/juju.png" alt="Juju"/>
          <div style="position:absolute;bottom:.5rem;left:.5rem;font-family:'Josefin Sans',sans-serif;font-size:.5rem;letter-spacing:.2em;color:rgba(245,240,232,.75);text-transform:uppercase;">Juju</div>
        </div>
        <div><img src="/static/jurakoto.png" alt="Jurakoto"/>
          <div style="position:absolute;bottom:.5rem;right:.5rem;font-family:'Josefin Sans',sans-serif;font-size:.5rem;letter-spacing:.2em;color:rgba(245,240,232,.75);text-transform:uppercase;">Jurakoto</div>
        </div>
       </div>\`
    :\`<div class="m-hero-bg" style="background:radial-gradient(ellipse 90% 90% at 50% 30%,\${t.color}55,transparent);">
        <span class="m-hero-emoji">\${t.emoji}</span>
       </div>\`;
  const socials=t.social.map(s=>\`<a href="\${s.url}" target="_blank" class="m-s"><i class="\${s.icon}"></i> \${s.label}</a>\`).join('');
  const tags=t.tags.map(tg=>\`<span class="m-tag">\${tg}</span>\`).join('');
  document.getElementById('mdContent').innerHTML=\`
    <div class="m-hero" style="min-height:250px;">
      \${heroH}
      <div class="m-hero-ov">
        <div class="m-gen">\${t.gen}\${s?\` <span style="color:\${sc[s]||'var(--gold)'};border:1px solid;padding:.1rem .45rem;font-size:.5rem;">\${sm[s]||s}</span>\`:''}
          \${t.suit?\` <span style="font-size:1.1rem;opacity:.7;">\${t.suit}</span>\`:''} \${t.rank?\`<span style="font-family:'Cinzel Decorative',serif;font-size:.75rem;opacity:.6;">\${t.rank}</span>\`:''}
        </div>
        <div class="m-name">\${t.name}</div>
        <div class="m-alias">\${t.alias}</div>
      </div>
    </div>
    <div class="m-body">
      <div class="m-row">
        <p class="m-desc">\${t.desc}</p>
        \${!t.isDuo?\`<div class="m-stats">
          <div class="m-stat"><span class="m-stat-n">\${t.subs}</span><div class="m-stat-l">Seguidores</div></div>
          <div class="m-stat"><span class="m-stat-n">\${t.gen.split('•')[0].trim()}</span><div class="m-stat-l">Geração</div></div>
          <div class="m-stat"><span class="m-stat-n" style="font-size:1.4rem;">\${t.suit}</span><div class="m-stat-l">Naipe</div></div>
        </div>\`:''}
      </div>
      <div class="m-sep"></div>
      <div class="m-tags">\${tags}</div>
      <div class="m-socials">\${socials}</div>
    </div>
  \`;
  document.getElementById('mdOv').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeMd(e){if(e.target===document.getElementById('mdOv'))closeMdDirect();}
function closeMdDirect(){document.getElementById('mdOv').classList.remove('open');document.body.style.overflow='';}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMdDirect();});

/* NAV SCROLL */
window.addEventListener('scroll',()=>{
  document.querySelector('.nav').style.background=window.scrollY>40?'rgba(13,0,24,.99)':'rgba(13,0,24,.96)';
});
</script>
</body>
</html>`)
})


export default app
