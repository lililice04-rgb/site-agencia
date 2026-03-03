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
    /* ===== OWNER TAROT CARDS (Fundação & Liderança) ===== */
    .owners-grid {
      display: flex;
      gap: 3rem;
      justify-content: center;
      flex-wrap: wrap;
      padding: 0 1rem 1rem;
    }

    /* Reusa .th-scene / .th-card / .th-front / .th-back do bloco de talents */
    /* Apenas override de tamanho para as owner cards (um pouco maiores) */
    .owner-th-scene {
      width: 300px; height: 450px;
      perspective: 1200px;
      cursor: pointer;
      transition: transform .3s;
      flex-shrink: 0;
    }
    .owner-th-scene:hover { transform: translateY(-12px) scale(1.03); }
    @media (max-width: 700px) {
      .owners-grid { gap: 1.5rem; }
      .owner-th-scene { width: 240px; height: 360px; }
    }
    @media (max-width: 520px) {
      .owner-th-scene { width: 200px; height: 300px; }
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
      Cada carta revela uma alma amaldiçoada. Clique para desvelar os segredos.
    </p>
  </div>

  <!-- Tabs -->
  <div class="talents-tabs reveal">
    <button class="talents-tab active" onclick="switchTab('gen1', this)">✦ 1ª Geração</button>
    <button class="talents-tab" onclick="switchTab('gen2', this)">✦ 2ª Geração</button>
    <button class="talents-tab" onclick="switchTab('all', this)">✦ Todos</button>
  </div>

  <style>
    /* ===== TAROT CARDS NA HOME ===== */
    .tarot-grid-home {
      display: grid;
      grid-template-columns: repeat(4, 280px);
      gap: 2.5rem;
      justify-content: center;
      padding: 0 2rem 3rem;
    }
    @media (max-width: 1300px) {
      .tarot-grid-home { grid-template-columns: repeat(3, 260px); gap: 2rem; }
    }
    @media (max-width: 900px) {
      .tarot-grid-home { grid-template-columns: repeat(2, 240px); gap: 1.5rem; }
    }
    @media (max-width: 560px) {
      .tarot-grid-home { grid-template-columns: repeat(2, 165px); gap: 1rem; }
    }
    @media (max-width: 380px) {
      .tarot-grid-home { grid-template-columns: repeat(1, 280px); gap: 1.25rem; }
    }

    .th-scene {
      width: 280px; height: 420px;
      perspective: 1200px;
      cursor: pointer;
      transition: transform .3s;
    }
    .th-scene:hover { transform: translateY(-10px) scale(1.03); }
    @media (max-width: 1300px) { .th-scene { width: 260px; height: 390px; } }
    @media (max-width: 900px)  { .th-scene { width: 240px; height: 360px; } }
    @media (max-width: 560px)  { .th-scene { width: 165px; height: 248px; } }
    @media (max-width: 380px)  { .th-scene { width: 280px; height: 420px; } }

    .th-card {
      width: 100%; height: 100%;
      position: relative;
      transform-style: preserve-3d;
      transition: transform .85s cubic-bezier(.4,.2,.2,1);
    }
    .th-card.flipped { transform: rotateY(180deg); }

    .th-front, .th-back {
      position: absolute; inset: 0;
      border-radius: 10px;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      overflow: hidden;
    }

    /* FRENTE */
    .th-front {
      border: 2px solid #111;
      background: #08000e;
    }
    .th-art {
      position: absolute; inset: 0;
      background-size: cover;
      background-position: center top;
    }
    .th-grad {
      position: absolute; bottom: 0; left: 0; right: 0;
      height: 48%;
      background: linear-gradient(to top, rgba(0,0,0,.97) 0%, rgba(0,0,0,.65) 60%, transparent 100%);
      z-index: 2;
    }
    .th-frame {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 3;
    }
    .th-numeral {
      position: absolute; top: 10px; left: 50%; transform: translateX(-50%);
      z-index: 4;
      font-family: 'Cinzel', serif;
      font-size: .75rem; letter-spacing: 3px;
      color: #d4af37;
      text-shadow: 0 0 8px rgba(212,175,55,.6);
      background: rgba(0,0,0,.6);
      padding: .2rem .65rem;
      white-space: nowrap;
    }
    .th-name-wrap {
      position: absolute; bottom: 0; left: 0; right: 0;
      z-index: 4; text-align: center;
      padding: 0 .6rem 12px;
    }
    .th-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(.7rem, 2vw, .9rem);
      color: #f0d060;
      letter-spacing: 1px;
      text-shadow: 0 0 10px rgba(212,175,55,.5);
      line-height: 1.3;
    }
    .th-alias {
      font-family: 'Crimson Text', serif;
      font-size: clamp(.6rem, 1.6vw, .78rem);
      color: rgba(245,238,216,.6);
      font-style: italic;
    }
    .th-status {
      display: inline-block;
      font-family: 'Cinzel', serif;
      font-size: .55rem; letter-spacing: 2px;
      padding: .18rem .55rem; margin-top: 5px;
      border-radius: 2px; text-transform: uppercase;
    }
    .th-live   { background: #7f0000; color: #ff6060; border: 1px solid #ff4040; }
    .th-new    { background: #5a4000; color: #d4af37; border: 1px solid #8b6914; }
    .th-hiato  { background: #2a2a2a; color: #888;    border: 1px solid #555;    }
    .th-offline{ background: #1a1a1a; color: #666;    border: 1px solid #444;    }

    @keyframes livePulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255,60,60,0); opacity: 1; }
      50%       { box-shadow: 0 0 8px 2px rgba(255,60,60,0.5); opacity: .85; }
    }

    /* Foil shine */
    .th-front::after {
      content: '';
      position: absolute; inset: 0; z-index: 5; pointer-events: none;
      background: radial-gradient(circle 100px at var(--mx,50%) var(--my,50%),
        rgba(255,255,255,.08) 0%, rgba(212,175,55,.05) 40%, transparent 70%);
      mix-blend-mode: screen; opacity: 0;
      transition: opacity .3s; border-radius: 10px;
    }
    .th-scene:hover .th-front::after { opacity: 1; }

    /* VERSO */
    .th-back {
      transform: rotateY(180deg);
      background: #0d0015;
      border: 2px solid #8b6914;
      display: flex; flex-direction: column; align-items: center;
      padding: 1.1rem .9rem 1rem; gap: .6rem;
    }
    .th-back-top {
      width: 100%; text-align: center;
      color: #8b6914; font-size: .65rem; letter-spacing: 3px;
      font-family: 'Cinzel', serif;
      border-bottom: 1px solid rgba(212,175,55,.2);
      padding-bottom: .5rem;
    }
    .th-back-photo {
      width: 76px; height: 76px; border-radius: 50%;
      border: 2px solid #8b6914;
      background-size: cover; background-position: center top;
      background-color: #1a0028; flex-shrink: 0;
      box-shadow: 0 0 20px rgba(212,175,55,.25);
    }
    .th-back-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(.7rem, 1.8vw, .85rem);
      color: #f0d060; text-align: center; line-height: 1.3;
    }
    .th-back-alias {
      font-family: 'Crimson Text', serif;
      font-size: clamp(.6rem, 1.5vw, .75rem);
      color: rgba(245,238,216,.5); font-style: italic; text-align: center;
    }
    .th-back-div {
      width: 80%; height: 1px;
      background: linear-gradient(to right, transparent, rgba(212,175,55,.4), transparent);
      flex-shrink: 0;
    }
    .th-back-bio {
      font-family: 'Crimson Text', serif;
      font-size: clamp(.65rem, 1.6vw, .8rem);
      color: rgba(245,238,216,.75); text-align: center;
      line-height: 1.55; font-style: italic; flex: 1;
      overflow: hidden;
      display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical;
    }
    .th-back-tags {
      display: flex; flex-wrap: wrap; gap: .3rem; justify-content: center;
    }
    .th-back-tag {
      font-family: 'Cinzel', serif; font-size: .52rem; letter-spacing: 1px;
      padding: .15rem .45rem;
      border: 1px solid rgba(212,175,55,.25);
      color: rgba(212,175,55,.7); border-radius: 2px; text-transform: uppercase;
    }
    .th-back-socials {
      display: flex; gap: .7rem; justify-content: center;
    }
    .th-soc {
      display: flex; align-items: center; justify-content: center;
      width: 30px; height: 30px; border-radius: 50%;
      border: 1px solid rgba(212,175,55,.3);
      color: rgba(245,238,216,.6);
      text-decoration: none; font-size: .8rem;
      transition: all .25s; background: rgba(0,0,0,.3);
    }
    .th-soc:hover { border-color: #d4af37; color: #d4af37; box-shadow: 0 0 10px rgba(212,175,55,.35); }
    .th-soc.yt:hover { border-color: #f00; color: #f00; box-shadow: 0 0 10px rgba(255,0,0,.35); }
    .th-soc.tw:hover { border-color: #9146ff; color: #9146ff; }
    .th-soc.tt:hover { border-color: #fe2c55; color: #fe2c55; }
    .th-back-debut {
      font-family: 'Cinzel', serif; font-size: .55rem; letter-spacing: 2px;
      color: rgba(212,175,55,.5); text-align: center;
    }
    .th-back-bot {
      width: 100%; text-align: center;
      color: #8b6914; font-size: .65rem; letter-spacing: 3px;
      font-family: 'Cinzel', serif;
      border-top: 1px solid rgba(212,175,55,.2);
      padding-top: .5rem;
    }
  </style>

  <!-- GEN 1 -->
  <div class="talents-panel active" id="panel-gen1">
    <div class="tarot-grid-home">

      <!-- JURAKOTO & JUJU -->
      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="jurakoto-juju">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/jurakoto-juju.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hg-duo" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="50%" stop-color="#9060c0"/><stop offset="50%" stop-color="#d04040"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="url(#hg-duo)" stroke-width="1.5" stroke-opacity=".8"/>
              <rect x="8" y="8" width="204" height="314" rx="6" fill="none" stroke="url(#hg-duo)" stroke-width=".4" stroke-opacity=".3"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#9060c0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#d04040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#9060c0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#d04040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#d4af37" fill-opacity=".6"/>
              <path d="M106 327 L110 320 L114 327" fill="#d4af37" fill-opacity=".6"/>
            </svg>
            <div class="th-numeral">✦ VII ✦</div>
            <div class="th-name-wrap">
              <div class="th-name">Jurakoto & Juju</div>
              <div class="th-alias">The Mad Scientists</div>
              <span class="th-status th-live" data-badge>● Live</span>
            </div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — VII — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/jurakoto-juju.jpg')"></div>
            <div class="th-back-name">Jurakoto & Juju</div>
            <div class="th-back-alias">The Mad Scientists</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Duo de cientistas loucos cujos experimentos cruzam ciência e magia. Vítimas do Além-Espelho que encontraram liberdade no Wonderland.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">Duo</span>
              <span class="th-back-tag">Dark Sci-Fi</span>
              <span class="th-back-tag">Gen 1</span>
            </div>
            <div class="th-back-socials">
              <a href="https://www.tiktok.com/@jurakoto" target="_blank" onclick="event.stopPropagation()" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut">Debut: 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <!-- MORA NIGHTSHADE -->
      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="mora-nightshade">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/mora-nightshade.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".7"/>
              <rect x="8" y="8" width="204" height="314" rx="6" fill="none" stroke="#d4af37" stroke-width=".4" stroke-opacity=".3"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M14 14 L22 14 L14 22 Z" fill="#d4af37" fill-opacity=".3"/>
              <path d="M206 14 L198 14 L206 22 Z" fill="#d4af37" fill-opacity=".3"/>
              <path d="M14 316 L22 316 L14 308 Z" fill="#d4af37" fill-opacity=".3"/>
              <path d="M206 316 L198 316 L206 308 Z" fill="#d4af37" fill-opacity=".3"/>
              <path d="M106 3 L110 10 L114 3" fill="#d4af37" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#d4af37" fill-opacity=".5"/>
              <path d="M3 110 L9 110 M3 118 L7 118 M3 126 L9 126" stroke="#d4af37" stroke-width=".5" stroke-opacity=".3"/>
              <path d="M217 110 L211 110 M217 118 L213 118 M217 126 L211 126" stroke="#d4af37" stroke-width=".5" stroke-opacity=".3"/>
            </svg>
            <div class="th-numeral">✦ I ✦</div>
            <div class="th-name-wrap">
              <div class="th-name">Mora Nightshade</div>
              <div class="th-alias">The Withered Rose</div>
              <span class="th-status" data-badge>● Live</span>
            </div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — I — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/mora-nightshade.jpg')"></div>
            <div class="th-back-name">Mora Nightshade</div>
            <div class="th-back-alias">The Withered Rose</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Criatura das sombras que floresce entre rosas mortas. Sua voz carrega o peso de histórias que ninguém deveria conhecer.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">RPG</span><span class="th-back-tag">Horror</span><span class="th-back-tag">ASMR</span>
            </div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
              <a href="#" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="th-back-debut">487K assinantes · Debut 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <!-- CARVER GRIMWICK -->
      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="carver-grimwick">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/carver-grimwick.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".7"/>
              <rect x="8" y="8" width="204" height="314" rx="6" fill="none" stroke="#e06ad0" stroke-width=".4" stroke-opacity=".3"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M14 14 L22 14 L14 22 Z" fill="#e06ad0" fill-opacity=".3"/>
              <path d="M206 14 L198 14 L206 22 Z" fill="#e06ad0" fill-opacity=".3"/>
              <path d="M14 316 L22 316 L14 308 Z" fill="#e06ad0" fill-opacity=".3"/>
              <path d="M206 316 L198 316 L206 308 Z" fill="#e06ad0" fill-opacity=".3"/>
              <path d="M106 3 L110 10 L114 3" fill="#e06ad0" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#e06ad0" fill-opacity=".5"/>
              <path d="M14 24 L24 14 M206 24 L196 14" stroke="#e06ad0" stroke-width=".5" stroke-opacity=".25"/>
            </svg>
            <div class="th-numeral">✦ III ✦</div>
            <div class="th-name-wrap">
              <div class="th-name">Carver Grimwick</div>
              <div class="th-alias">The Chaos Spider</div>
              <span class="th-status" data-badge>● Live</span>
            </div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — III — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/carver-grimwick.jpg')"></div>
            <div class="th-back-name">Carver Grimwick</div>
            <div class="th-back-alias">The Chaos Spider</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Tecelão do caos que tece teias invisíveis com suas palavras. O que parece desordem é sempre parte de um plano mais obscuro.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">FPS</span><span class="th-back-tag">Chaotic</span><span class="th-back-tag">Músico</span>
            </div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
              <a href="#" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="th-back-debut">321K assinantes · Debut 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <!-- THORN EVERBLOOM -->
      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="thorn-everbloom">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/thorn-everbloom.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".7"/>
              <rect x="8" y="8" width="204" height="314" rx="6" fill="none" stroke="#70c040" stroke-width=".4" stroke-opacity=".3"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M14 14 L22 14 L14 22 Z" fill="#70c040" fill-opacity=".3"/>
              <path d="M206 14 L198 14 L206 22 Z" fill="#70c040" fill-opacity=".3"/>
              <path d="M14 316 L22 316 L14 308 Z" fill="#70c040" fill-opacity=".3"/>
              <path d="M206 316 L198 316 L206 308 Z" fill="#70c040" fill-opacity=".3"/>
              <path d="M106 3 L110 10 L114 3" fill="#70c040" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#70c040" fill-opacity=".5"/>
              <path d="M3 80 Q10 70 10 60 Q10 50 18 42" fill="none" stroke="#70c040" stroke-width=".6" stroke-opacity=".25"/>
              <path d="M217 80 Q210 70 210 60 Q210 50 202 42" fill="none" stroke="#70c040" stroke-width=".6" stroke-opacity=".25"/>
            </svg>
            <div class="th-numeral">✦ V ✦</div>
            <div class="th-name-wrap">
              <div class="th-name">Thorn Everbloom</div>
              <div class="th-alias">The Garden Witch</div>
              <span class="th-status th-hiato" data-badge data-fixed>◌ Hiatus</span>
            </div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — V — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/thorn-everbloom.jpg')"></div>
            <div class="th-back-name">Thorn Everbloom</div>
            <div class="th-back-alias">The Garden Witch</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Guardiã de um jardim que nunca para de crescer. Cada espinho carrega um veneno com memórias alheias.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">Cozy</span><span class="th-back-tag">Nature</span><span class="th-back-tag">Art</span>
            </div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
              <a href="#" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="th-back-debut">89K assinantes · Debut 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- GEN 2 -->
  <div class="talents-panel" id="panel-gen2">
    <div class="tarot-grid-home">

      <!-- HEX DOLLMAKER -->
      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="hex-dollmaker">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/hex-dollmaker.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".7"/>
              <rect x="8" y="8" width="204" height="314" rx="6" fill="none" stroke="#bf7fff" stroke-width=".4" stroke-opacity=".3"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M14 14 L22 14 L14 22 Z" fill="#bf7fff" fill-opacity=".3"/>
              <path d="M206 14 L198 14 L206 22 Z" fill="#bf7fff" fill-opacity=".3"/>
              <path d="M14 316 L22 316 L14 308 Z" fill="#bf7fff" fill-opacity=".3"/>
              <path d="M206 316 L198 316 L206 308 Z" fill="#bf7fff" fill-opacity=".3"/>
              <path d="M106 3 L110 10 L114 3" fill="#bf7fff" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#bf7fff" fill-opacity=".5"/>
              <path d="M11 11 L22 11 M11 11 L11 22 M11 11 L21 21" stroke="#bf7fff" stroke-width=".5" stroke-opacity=".3"/>
              <path d="M209 11 L198 11 M209 11 L209 22 M209 11 L199 21" stroke="#bf7fff" stroke-width=".5" stroke-opacity=".3"/>
            </svg>
            <div class="th-numeral">✦ II ✦</div>
            <div class="th-name-wrap">
              <div class="th-name">Hex Dollmaker</div>
              <div class="th-alias">The Dream Thief</div>
              <span class="th-status th-new" data-badge>★ New</span>
            </div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — II — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/hex-dollmaker.jpg')"></div>
            <div class="th-back-name">Hex Dollmaker</div>
            <div class="th-back-alias">The Dream Thief</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Artesã de bonecas que rouba sonhos. Cada peça guarda um fragmento da alma de quem passou por suas mãos.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">Criativo</span><span class="th-back-tag">Minecraft</span><span class="th-back-tag">Lore</span>
            </div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
              <a href="#" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="th-back-debut">203K assinantes · Debut 2025</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <!-- SABLE LUNARIS -->
      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="sable-lunaris">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/sable-lunaris.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".7"/>
              <rect x="8" y="8" width="204" height="314" rx="6" fill="none" stroke="#80b0ff" stroke-width=".4" stroke-opacity=".3"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M14 14 L22 14 L14 22 Z" fill="#80b0ff" fill-opacity=".3"/>
              <path d="M206 14 L198 14 L206 22 Z" fill="#80b0ff" fill-opacity=".3"/>
              <path d="M14 316 L22 316 L14 308 Z" fill="#80b0ff" fill-opacity=".3"/>
              <path d="M206 316 L198 316 L206 308 Z" fill="#80b0ff" fill-opacity=".3"/>
              <path d="M106 3 L110 10 L114 3" fill="#80b0ff" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#80b0ff" fill-opacity=".5"/>
              <circle cx="110" cy="7" r="1.2" fill="#80b0ff" fill-opacity=".4"/>
              <path d="M11 11 Q17 17 11 23" fill="none" stroke="#80b0ff" stroke-width=".7" stroke-opacity=".3"/>
              <path d="M209 11 Q203 17 209 23" fill="none" stroke="#80b0ff" stroke-width=".7" stroke-opacity=".3"/>
            </svg>
            <div class="th-numeral">✦ IV ✦</div>
            <div class="th-name-wrap">
              <div class="th-name">Sable Lunaris</div>
              <div class="th-alias">The Moon Singer</div>
              <span class="th-status th-new" data-badge>★ New</span>
            </div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — IV — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/sable-lunaris.jpg')"></div>
            <div class="th-back-name">Sable Lunaris</div>
            <div class="th-back-alias">The Moon Singer</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Sua voz chega da lua e carrega a melancolia das marés. Canta para as almas perdidas sob a luz do luar.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">Karaokê</span><span class="th-back-tag">VN</span><span class="th-back-tag">ASMR</span>
            </div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
              <a href="#" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="th-back-debut">156K assinantes · Debut 2023</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <!-- VEX MIRRORBORN -->
      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="vex-mirrorborn">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/vex-mirrorborn.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".7"/>
              <rect x="8" y="8" width="204" height="314" rx="6" fill="none" stroke="#c090ff" stroke-width=".4" stroke-opacity=".3"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M14 14 L22 14 L14 22 Z" fill="#c090ff" fill-opacity=".3"/>
              <path d="M206 14 L198 14 L206 22 Z" fill="#c090ff" fill-opacity=".3"/>
              <path d="M14 316 L22 316 L14 308 Z" fill="#c090ff" fill-opacity=".3"/>
              <path d="M206 316 L198 316 L206 308 Z" fill="#c090ff" fill-opacity=".3"/>
              <path d="M106 3 L110 10 L114 3" fill="#c090ff" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#c090ff" fill-opacity=".5"/>
              <path d="M110 3 L94 16 M110 3 L122 14 M110 3 L126 24" stroke="#c090ff" stroke-width=".4" stroke-opacity=".2"/>
            </svg>
            <div class="th-numeral">✦ VI ✦</div>
            <div class="th-name-wrap">
              <div class="th-name">Vex Mirrorborn</div>
              <div class="th-alias">The Silver Stage</div>
              <span class="th-status th-new" data-badge>★ New</span>
            </div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — VI — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/vex-mirrorborn.jpg')"></div>
            <div class="th-back-name">Vex Mirrorborn</div>
            <div class="th-back-alias">The Silver Stage</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Nascido de um espelho partido, existe em múltiplos reflexos. Cada performance revela uma faceta diferente.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">Roleplay</span><span class="th-back-tag">Debate</span><span class="th-back-tag">IRL</span>
            </div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
              <a href="#" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="th-back-debut">71K assinantes · Debut 2025</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <!-- TEASER -->
      <div class="th-scene reveal" style="cursor:default;pointer-events:none;">
        <div class="th-card">
          <div class="th-front" style="background:#080010;border-color:#2a0040;">
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;">
              <span style="font-size:3.5rem;opacity:.07;color:#fff;">?</span>
              <span style="font-family:'Cinzel',serif;font-size:.55rem;letter-spacing:3px;color:rgba(212,175,55,.4);">EM BREVE</span>
            </div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#2a0040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#2a0040" stroke-width="1.5" stroke-opacity=".4"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#2a0040" stroke-width="1.5" stroke-opacity=".4"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#2a0040" stroke-width="1.5" stroke-opacity=".4"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#2a0040" stroke-width="1.5" stroke-opacity=".4"/>
            </svg>
            <div class="th-name-wrap">
              <div class="th-name" style="color:rgba(212,175,55,.2);">???</div>
              <div class="th-alias" style="color:rgba(212,175,55,.15);">Identidade Redacted</div>
              <span class="th-status th-new" data-badge style="opacity:.4;">Debut em breve</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- TODOS -->
  <div class="talents-panel" id="panel-all">
    <div class="tarot-grid-home">

      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="jurakoto-juju">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/jurakoto-juju.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs><linearGradient id="hg-duo2" x1="0" y1="0" x2="1" y2="0"><stop offset="50%" stop-color="#9060c0"/><stop offset="50%" stop-color="#d04040"/></linearGradient></defs>
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="url(#hg-duo2)" stroke-width="1.5" stroke-opacity=".8"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#9060c0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#d04040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#9060c0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#d04040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#d4af37" fill-opacity=".6"/>
              <path d="M106 327 L110 320 L114 327" fill="#d4af37" fill-opacity=".6"/>
            </svg>
            <div class="th-numeral">✦ VII ✦</div>
            <div class="th-name-wrap"><div class="th-name">Jurakoto & Juju</div><div class="th-alias">Gen 1 · Duo</div></div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — VII — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/jurakoto-juju.jpg')"></div>
            <div class="th-back-name">Jurakoto & Juju</div>
            <div class="th-back-alias">The Mad Scientists</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Duo de cientistas loucos — vítimas do Além-Espelho que encontraram liberdade no Wonderland.</div>
            <div class="th-back-tags"><span class="th-back-tag">Gen 1</span><span class="th-back-tag">Duo</span></div>
            <div class="th-back-socials">
              <a href="https://www.tiktok.com/@jurakoto" target="_blank" onclick="event.stopPropagation()" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
            </div>
            <div class="th-back-debut">Debut 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="mora-nightshade">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/mora-nightshade.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".7"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#d4af37" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#d4af37" fill-opacity=".5"/>
            </svg>
            <div class="th-numeral">✦ I ✦</div>
            <div class="th-name-wrap"><div class="th-name">Mora Nightshade</div><div class="th-alias">Gen 1 · Horror</div><span class="th-status th-live" data-badge>● Live</span></div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — I — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/mora-nightshade.jpg')"></div>
            <div class="th-back-name">Mora Nightshade</div>
            <div class="th-back-alias">The Withered Rose</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Floresce entre rosas mortas. Voz que carrega o peso de histórias que ninguém deveria conhecer.</div>
            <div class="th-back-tags"><span class="th-back-tag">Gen 1</span><span class="th-back-tag">RPG</span><span class="th-back-tag">Horror</span></div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut">487K · Debut 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="carver-grimwick">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/carver-grimwick.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".7"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#e06ad0" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#e06ad0" fill-opacity=".5"/>
            </svg>
            <div class="th-numeral">✦ III ✦</div>
            <div class="th-name-wrap"><div class="th-name">Carver Grimwick</div><div class="th-alias">Gen 1 · Chaos</div><span class="th-status th-live" data-badge>● Live</span></div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — III — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/carver-grimwick.jpg')"></div>
            <div class="th-back-name">Carver Grimwick</div>
            <div class="th-back-alias">The Chaos Spider</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Tecelão do caos — o que parece desordem é sempre parte de um plano mais obscuro.</div>
            <div class="th-back-tags"><span class="th-back-tag">Gen 1</span><span class="th-back-tag">FPS</span><span class="th-back-tag">Músico</span></div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut">321K · Debut 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="thorn-everbloom">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/thorn-everbloom.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".7"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#70c040" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#70c040" fill-opacity=".5"/>
            </svg>
            <div class="th-numeral">✦ V ✦</div>
            <div class="th-name-wrap"><div class="th-name">Thorn Everbloom</div><div class="th-alias">Gen 1 · Nature</div><span class="th-status th-hiato">◌ Hiatus</span></div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — V — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/thorn-everbloom.jpg')"></div>
            <div class="th-back-name">Thorn Everbloom</div>
            <div class="th-back-alias">The Garden Witch</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Guardiã de um jardim que nunca para de crescer — cada espinho guarda um segredo.</div>
            <div class="th-back-tags"><span class="th-back-tag">Gen 1</span><span class="th-back-tag">Cozy</span><span class="th-back-tag">Art</span></div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut">89K · Debut 2024</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="hex-dollmaker">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/hex-dollmaker.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".7"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#bf7fff" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#bf7fff" fill-opacity=".5"/>
            </svg>
            <div class="th-numeral">✦ II ✦</div>
            <div class="th-name-wrap"><div class="th-name">Hex Dollmaker</div><div class="th-alias">Gen 2 · Gothic</div><span class="th-status th-new" data-badge>★ New</span></div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — II — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/hex-dollmaker.jpg')"></div>
            <div class="th-back-name">Hex Dollmaker</div>
            <div class="th-back-alias">The Dream Thief</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Artesã de bonecas que rouba sonhos — cada peça guarda um fragmento de alma.</div>
            <div class="th-back-tags"><span class="th-back-tag">Gen 2</span><span class="th-back-tag">Criativo</span></div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut">203K · Debut 2025</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="sable-lunaris">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/sable-lunaris.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".7"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#80b0ff" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#80b0ff" fill-opacity=".5"/>
            </svg>
            <div class="th-numeral">✦ IV ✦</div>
            <div class="th-name-wrap"><div class="th-name">Sable Lunaris</div><div class="th-alias">Gen 2 · Music</div><span class="th-status th-new" data-badge>★ New</span></div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — IV — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/sable-lunaris.jpg')"></div>
            <div class="th-back-name">Sable Lunaris</div>
            <div class="th-back-alias">The Moon Singer</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Voz que chega da lua — canta para as almas perdidas sob a luz do luar.</div>
            <div class="th-back-tags"><span class="th-back-tag">Gen 2</span><span class="th-back-tag">Karaokê</span></div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut">156K · Debut 2023</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <div class="th-scene reveal" onclick="flipTH(this)" data-slug="vex-mirrorborn">
        <div class="th-card">
          <div class="th-front">
            <div class="th-art" style="background-image:url('/static/talents/vex-mirrorborn.jpg')"></div>
            <div class="th-grad"></div>
            <svg class="th-frame" viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <rect x="3" y="3" width="214" height="324" rx="8" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".7"/>
              <path d="M3 32 Q3 3 32 3" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 32 Q217 3 188 3" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M3 298 Q3 327 32 327" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M217 298 Q217 327 188 327" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
              <path d="M106 3 L110 10 L114 3" fill="#c090ff" fill-opacity=".5"/>
              <path d="M106 327 L110 320 L114 327" fill="#c090ff" fill-opacity=".5"/>
            </svg>
            <div class="th-numeral">✦ VI ✦</div>
            <div class="th-name-wrap"><div class="th-name">Vex Mirrorborn</div><div class="th-alias">Gen 2 · Theater</div><span class="th-status th-new" data-badge>★ New</span></div>
          </div>
          <div class="th-back">
            <div class="th-back-top">✦ — VI — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/vex-mirrorborn.jpg')"></div>
            <div class="th-back-name">Vex Mirrorborn</div>
            <div class="th-back-alias">The Silver Stage</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Nascido de um espelho partido — cada performance revela uma faceta diferente.</div>
            <div class="th-back-tags"><span class="th-back-tag">Gen 2</span><span class="th-back-tag">Roleplay</span></div>
            <div class="th-back-socials">
              <a href="#" class="th-soc yt"><i class="fab fa-youtube"></i></a>
              <a href="#" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut">71K · Debut 2025</div>
            <div class="th-back-bot">✦ — TCB — ✦</div>
          </div>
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

      <!-- VIRØ-KXY — THE JOKER -->
      <div class="owner-th-scene reveal" onclick="flipTH(this)" data-slug="virokxy">
        <div class="th-card">
          <!-- FRENTE -->
          <div class="th-front" style="border:2px solid #d4af37;">
            <div class="th-art" style="background-image:url('/static/talents/virokxy-joker.jpg')"></div>
            <div class="th-grad"></div>
            <!-- Borda SVG tripla dourada (especial owner) -->
            <svg class="th-frame" viewBox="0 0 260 390" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="joker-g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#d4af37"/><stop offset="50%" stop-color="#8b0000"/><stop offset="100%" stop-color="#d4af37"/>
                </linearGradient>
              </defs>
              <!-- tripla borda -->
              <rect x="3"  y="3"  width="254" height="384" rx="8"  fill="none" stroke="url(#joker-g)" stroke-width="2"   stroke-opacity=".9"/>
              <rect x="8"  y="8"  width="244" height="374" rx="6"  fill="none" stroke="#d4af37"        stroke-width=".6"  stroke-opacity=".45"/>
              <rect x="13" y="13" width="234" height="364" rx="4"  fill="none" stroke="#d4af37"        stroke-width=".3"  stroke-opacity=".2"/>
              <!-- ornamentos cantos -->
              <path d="M3 40 Q3 3 40 3"   fill="none" stroke="#d4af37" stroke-width="1.8" stroke-opacity=".7"/>
              <path d="M257 40 Q257 3 220 3"   fill="none" stroke="#d4af37" stroke-width="1.8" stroke-opacity=".7"/>
              <path d="M3 350 Q3 387 40 387"   fill="none" stroke="#d4af37" stroke-width="1.8" stroke-opacity=".7"/>
              <path d="M257 350 Q257 387 220 387" fill="none" stroke="#d4af37" stroke-width="1.8" stroke-opacity=".7"/>
              <!-- símbolo do joker topo/base -->
              <text x="130" y="22" text-anchor="middle" font-family="serif" font-size="12" fill="#d4af37" fill-opacity=".8">★</text>
              <text x="130" y="382" text-anchor="middle" font-family="serif" font-size="12" fill="#d4af37" fill-opacity=".8">★</text>
              <!-- naipes nos cantos -->
              <text x="18"  y="34"  font-family="serif" font-size="9" fill="#d4af37" fill-opacity=".6">♠</text>
              <text x="236" y="34"  font-family="serif" font-size="9" fill="#d4af37" fill-opacity=".6">♦</text>
              <text x="18"  y="374" font-family="serif" font-size="9" fill="#d4af37" fill-opacity=".6">♣</text>
              <text x="236" y="374" font-family="serif" font-size="9" fill="#d4af37" fill-opacity=".6">♥</text>
            </svg>
            <div class="th-numeral" style="font-size:.65rem;">✦ THE JOKER ✦</div>
            <div class="th-name-wrap">
              <div class="th-name" style="font-size:.72rem;">VIRØ-KXY</div>
              <div class="th-alias">Fundadora &amp; CEO</div>
              <span class="th-status th-live" data-badge>● CEO</span>
            </div>
          </div>
          <!-- VERSO -->
          <div class="th-back" style="border:2px solid #d4af37;background:linear-gradient(160deg,#0d0005,#1a0000,#0d000e);">
            <div class="th-back-top" style="color:#d4af37;font-size:.55rem;">✦ — THE JOKER — ✦</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/virokxy-joker.jpg');border-color:#d4af37;width:86px;height:86px;box-shadow:0 0 24px rgba(212,175,55,.45);"></div>
            <div class="th-back-name" style="font-size:.85rem;color:#f0d060;">VIRØ-KXY</div>
            <div class="th-back-alias" style="color:rgba(212,175,55,.6);">Fundadora &amp; CEO</div>
            <div class="th-back-div"></div>
            <div class="th-back-bio">Não entrou no Wonderland — ela o <em>compilou</em>. VIRØ-KXY é o sistema operacional da TCB: parte código, parte sangue, inteiramente imparável. Criadora da maldição. Arquiteta do caos.</div>
            <div class="th-back-tags">
              <span class="th-back-tag">Fundadora</span>
              <span class="th-back-tag">CEO</span>
              <span class="th-back-tag">VTuber</span>
              <span class="th-back-tag">The Joker</span>
            </div>
            <div class="th-back-socials">
              <a href="https://www.tiktok.com/@virokzynha" target="_blank" onclick="event.stopPropagation()" class="th-soc tt"><i class="fab fa-tiktok"></i></a>
              <a href="https://www.twitch.tv/viroxynha" target="_blank" onclick="event.stopPropagation()" class="th-soc tw"><i class="fab fa-twitch"></i></a>
            </div>
            <div class="th-back-debut" style="color:rgba(212,175,55,.6);">Fundadora • TCB</div>
            <div class="th-back-bot" style="color:#d4af37;">✦ — TCB — ✦</div>
          </div>
        </div>
      </div>

      <!-- DUQUESA — THE LOVERS -->
      <div class="owner-th-scene reveal reveal-delay-2" onclick="flipTH(this)" data-slug="duquesa">
        <div class="th-card">
          <!-- FRENTE -->
          <div class="th-front" style="border:2px solid #9b1b6e;">
            <div class="th-art" style="background-image:url('/static/talents/duquesa-lovers.jpg')"></div>
            <div class="th-grad" style="background:linear-gradient(to top,rgba(30,0,50,.97) 0%,rgba(30,0,50,.6) 60%,transparent 100%);"></div>
            <!-- Borda SVG corações violeta (especial owner) -->
            <svg class="th-frame" viewBox="0 0 260 390" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lovers-g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c084fc"/><stop offset="50%" stop-color="#9b1b6e"/><stop offset="100%" stop-color="#c084fc"/>
                </linearGradient>
              </defs>
              <rect x="3"  y="3"  width="254" height="384" rx="8" fill="none" stroke="url(#lovers-g)" stroke-width="2"  stroke-opacity=".9"/>
              <rect x="8"  y="8"  width="244" height="374" rx="6" fill="none" stroke="#c084fc"         stroke-width=".5" stroke-opacity=".35"/>
              <!-- cantos curvos -->
              <path d="M3 40 Q3 3 40 3"   fill="none" stroke="#c084fc" stroke-width="1.8" stroke-opacity=".65"/>
              <path d="M257 40 Q257 3 220 3"   fill="none" stroke="#c084fc" stroke-width="1.8" stroke-opacity=".65"/>
              <path d="M3 350 Q3 387 40 387"   fill="none" stroke="#c084fc" stroke-width="1.8" stroke-opacity=".65"/>
              <path d="M257 350 Q257 387 220 387" fill="none" stroke="#c084fc" stroke-width="1.8" stroke-opacity=".65"/>
              <!-- corações topo/base -->
              <text x="130" y="23" text-anchor="middle" font-family="serif" font-size="13" fill="#c084fc" fill-opacity=".85">♥</text>
              <text x="130" y="383" text-anchor="middle" font-family="serif" font-size="13" fill="#c084fc" fill-opacity=".85">♥</text>
              <!-- corações cantos -->
              <text x="17"  y="34"  font-family="serif" font-size="9" fill="#c084fc" fill-opacity=".55">♥</text>
              <text x="235" y="34"  font-family="serif" font-size="9" fill="#c084fc" fill-opacity=".55">♥</text>
              <text x="17"  y="375" font-family="serif" font-size="9" fill="#c084fc" fill-opacity=".55">♥</text>
              <text x="235" y="375" font-family="serif" font-size="9" fill="#c084fc" fill-opacity=".55">♥</text>
            </svg>
            <div class="th-numeral" style="font-size:.65rem;color:#c084fc;text-shadow:0 0 8px rgba(192,132,252,.6);">♥ THE LOVERS ♥</div>
            <div class="th-name-wrap">
              <div class="th-name" style="font-size:.72rem;color:#e9d5ff;text-shadow:0 0 10px rgba(192,132,252,.5);">DUQUESA</div>
              <div class="th-alias" style="color:rgba(233,213,255,.5);">Co-Fundadora</div>
              <span class="th-status th-new" data-badge style="background:#3b0764;color:#c084fc;border-color:#7c3aed;">● COO</span>
            </div>
          </div>
          <!-- VERSO -->
          <div class="th-back" style="border:2px solid #9b1b6e;background:linear-gradient(160deg,#0d0015,#1a0030,#0d0015);">
            <div class="th-back-top" style="color:#c084fc;font-size:.55rem;">♥ — THE LOVERS — ♥</div>
            <div class="th-back-photo" style="background-image:url('/static/talents/duquesa-lovers.jpg');border-color:#9b1b6e;width:86px;height:86px;box-shadow:0 0 24px rgba(155,27,110,.45);"></div>
            <div class="th-back-name" style="font-size:.85rem;color:#e9d5ff;">DUQUESA</div>
            <div class="th-back-alias" style="color:rgba(192,132,252,.6);">Co-Fundadora &amp; COO</div>
            <div class="th-back-div" style="background:linear-gradient(to right,transparent,rgba(192,132,252,.4),transparent);"></div>
            <div class="th-back-bio">Chegou ao Wonderland de mansinho — como todo gato faz. A presença elegante que equilibra o caos da agência. VTuber com alma de artista, o coração da TCB.</div>
            <div class="th-back-tags">
              <span class="th-back-tag" style="border-color:rgba(192,132,252,.3);color:rgba(192,132,252,.7);">Co-Fundadora</span>
              <span class="th-back-tag" style="border-color:rgba(192,132,252,.3);color:rgba(192,132,252,.7);">VTuber</span>
              <span class="th-back-tag" style="border-color:rgba(192,132,252,.3);color:rgba(192,132,252,.7);">Arte</span>
              <span class="th-back-tag" style="border-color:rgba(192,132,252,.3);color:rgba(192,132,252,.7);">The Lovers</span>
            </div>
            <div class="th-back-socials">
              <span style="font-size:.5rem;color:rgba(192,132,252,.4);font-style:italic;font-family:'Crimson Text',serif;">redes em breve ✦</span>
            </div>
            <div class="th-back-debut" style="color:rgba(192,132,252,.5);">Co-Fundadora • TCB</div>
            <div class="th-back-bot" style="color:#9b1b6e;">♥ — TCB — ♥</div>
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

// ===== LIVE STATUS — atualiza badges em tempo real =====
(function initLiveStatus() {
  // Classes e textos para cada estado
  const STATE = {
    live:   { cls: 'th-live',  text: '● Ao Vivo' },
    offline:{ cls: 'th-new',   text: '◌ Offline'  },
    hiatus: { cls: 'th-hiato', text: '◌ Hiatus'   },
  }

  // Slugs que são fixos (não verificar API)
  const FIXED_SLUGS = new Set(['thorn-everbloom', 'em-breve', 'virokxy', 'duquesa'])

  function applyStatus(slug, isLive) {
    // Atualiza TODOS os cards com esse slug (repete em Gen1/Gen2/Todos)
    document.querySelectorAll('[data-slug="' + slug + '"]').forEach(scene => {
      const badge = scene.querySelector('[data-badge]')
      if (!badge || badge.hasAttribute('data-fixed')) return

      const s = isLive ? STATE.live : STATE.offline
      badge.className = 'th-status ' + s.cls
      badge.textContent = s.text

      // Pulsa quando ao vivo
      if (isLive) {
        badge.style.animation = 'livePulse 1.8s ease-in-out infinite'
      } else {
        badge.style.animation = ''
      }
    })
  }

  async function fetchLiveStatus() {
    try {
      const res = await fetch('/api/live-status')
      if (!res.ok) return
      const json = await res.json()
      if (!json.live) return

      for (const [slug, isLive] of Object.entries(json.live)) {
        if (FIXED_SLUGS.has(slug)) continue
        applyStatus(slug, isLive)
      }
    } catch (e) {
      // silencioso — badges ficam no estado padrão do HTML
    }
  }

  // Executa na carga e refresca a cada 60s
  fetchLiveStatus()
  setInterval(fetchLiveStatus, 60_000)
})()

// ===== FLIP TH (tarot cards na home) =====
function flipTH(scene) {
  const card = scene.querySelector('.th-card');
  if (!card) return;
  card.classList.toggle('flipped');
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
// API /api/live-status — verifica quem está ao vivo
// Twitch: Client Credentials OAuth (sem login de usuário)
// TikTok: scraping server-side (sem CORS)
// =============================================

// Mapa de canais configurados: slug → { twitch?, tiktok? }
const CHANNELS: Record<string, { twitch?: string; tiktok?: string }> = {
  'virokxy':         { twitch: 'viroxynha',  tiktok: 'virokzynha' },
  'jurakoto-juju':   {                        tiktok: 'jurakoto'   },
  'mora-nightshade': {                                              },
  'carver-grimwick': {                                              },
  'thorn-everbloom': {                                              },
  'hex-dollmaker':   {                                              },
  'sable-lunaris':   {                                              },
  'vex-mirrorborn':  {                                              },
}

// Cache em memória (60s) para evitar flood nas APIs
let liveCache: { data: Record<string, boolean>; ts: number } | null = null
const CACHE_TTL = 60_000 // 60 segundos

async function getTwitchToken(clientId: string, clientSecret: string): Promise<string | null> {
  try {
    const res = await fetch('https://id.twitch.tv/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `client_id=${clientId}&client_secret=${clientSecret}&grant_type=client_credentials`
    })
    if (!res.ok) return null
    const json = await res.json() as { access_token?: string }
    return json.access_token ?? null
  } catch { return null }
}

async function checkTwitchLive(logins: string[], clientId: string, token: string): Promise<Set<string>> {
  if (!logins.length) return new Set()
  try {
    const params = logins.map(l => `user_login=${encodeURIComponent(l)}`).join('&')
    const res = await fetch(`https://api.twitch.tv/helix/streams?${params}`, {
      headers: {
        'Client-ID': clientId,
        'Authorization': `Bearer ${token}`
      }
    })
    if (!res.ok) return new Set()
    const json = await res.json() as { data: Array<{ user_login: string; type: string }> }
    return new Set(json.data.filter(s => s.type === 'live').map(s => s.user_login.toLowerCase()))
  } catch { return new Set() }
}

async function checkTikTokLive(username: string): Promise<boolean> {
  try {
    const res = await fetch(`https://www.tiktok.com/@${username}/live`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',
        'Accept-Language': 'pt-BR,pt;q=0.9'
      },
      redirect: 'follow'
    })
    if (!res.ok) return false
    const html = await res.text()
    // TikTok injeta "isLiveBroadcast":true quando está ao vivo
    return html.includes('"isLiveBroadcast":true') || html.includes('isLiveBroadcast&quot;:true')
  } catch { return false }
}

app.get('/api/live-status', async (c) => {
  // Retorna cache se ainda válido
  if (liveCache && Date.now() - liveCache.ts < CACHE_TTL) {
    return c.json({ ok: true, live: liveCache.data, cached: true })
  }

  const env = c.env as { TWITCH_CLIENT_ID?: string; TWITCH_CLIENT_SECRET?: string }
  const clientId     = env.TWITCH_CLIENT_ID     ?? ''
  const clientSecret = env.TWITCH_CLIENT_SECRET ?? ''

  const result: Record<string, boolean> = {}
  for (const slug of Object.keys(CHANNELS)) result[slug] = false

  // --- Twitch ---
  const twitchLogins = Object.entries(CHANNELS)
    .filter(([, v]) => v.twitch)
    .map(([slug, v]) => ({ slug, login: v.twitch! }))

  if (clientId && clientSecret && twitchLogins.length) {
    const token = await getTwitchToken(clientId, clientSecret)
    if (token) {
      const liveLogins = await checkTwitchLive(twitchLogins.map(t => t.login), clientId, token)
      for (const { slug, login } of twitchLogins) {
        if (liveLogins.has(login.toLowerCase())) result[slug] = true
      }
    }
  }

  // --- TikTok (só verifica quem ainda não foi marcado live via Twitch) ---
  const tiktokEntries = Object.entries(CHANNELS).filter(([slug, v]) => v.tiktok && !result[slug])
  await Promise.all(
    tiktokEntries.map(async ([slug, v]) => {
      const isLive = await checkTikTokLive(v.tiktok!)
      if (isLive) result[slug] = true
    })
  )

  liveCache = { data: result, ts: Date.now() }
  return c.json({ ok: true, live: result, cached: false })
})

// =============================================
// PÁGINA /TALENTS — Tarot Cards Reais v3
// =============================================
app.get('/talents', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Talents — The Cursed Bunnies</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&family=UnifrakturMaguntia&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    :root {
      --gold: #d4af37;
      --gold-light: #f0d060;
      --gold-dark: #8b6914;
      --midnight: #0a0010;
      --cream: #f5eed8;
      --card-w: 280px;
      --card-h: 420px;
    }

    body {
      background: #060008;
      background-image:
        radial-gradient(ellipse 80% 50% at 50% 0%, rgba(80,0,100,0.3) 0%, transparent 70%),
        url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      color: var(--cream);
      font-family: 'Crimson Text', serif;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* ===== NAV ===== */
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 2rem; height: 64px;
      background: rgba(6, 0, 8, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(212, 175, 55, 0.2);
    }
    .nav-logo { display: flex; align-items: center; gap: .75rem; text-decoration: none; }
    .nav-logo img { height: 40px; filter: drop-shadow(0 0 8px rgba(212,175,55,.4)); }
    .nav-logo span { font-family: 'Cinzel Decorative', serif; font-size: .9rem; color: var(--gold); letter-spacing: 2px; }
    .nav-links { display: flex; gap: 1.5rem; }
    .nav-links a { color: rgba(245,238,216,.7); text-decoration: none; font-family: 'Cinzel', serif; font-size: .75rem; letter-spacing: 2px; text-transform: uppercase; transition: color .3s; }
    .nav-links a:hover { color: var(--gold); }

    /* ===== HERO ===== */
    .hero {
      padding: 140px 2rem 60px;
      text-align: center;
      position: relative;
    }
    .hero::before {
      content: '';
      position: absolute; top: 0; left: 50%; transform: translateX(-50%);
      width: 1px; height: 80px;
      background: linear-gradient(to bottom, transparent, var(--gold));
    }
    .hero-subtitle {
      font-family: 'Cinzel', serif;
      font-size: .75rem; letter-spacing: 6px;
      color: var(--gold); opacity: .8;
      text-transform: uppercase; margin-bottom: 1rem;
    }
    .hero-title {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(2rem, 6vw, 4rem);
      color: var(--cream);
      line-height: 1.2;
      text-shadow: 0 0 60px rgba(212,175,55,.3);
      margin-bottom: 1.25rem;
    }
    .hero-title span { color: var(--gold); }
    .hero-desc {
      font-size: 1.15rem; color: rgba(245,238,216,.65);
      max-width: 560px; margin: 0 auto 2.5rem;
      line-height: 1.7; font-style: italic;
    }
    .hero-divider {
      display: flex; align-items: center; gap: 1rem;
      justify-content: center; margin-bottom: 2rem;
    }
    .hero-divider::before, .hero-divider::after {
      content: ''; flex: 1; max-width: 200px;
      height: 1px; background: linear-gradient(to right, transparent, var(--gold-dark), transparent);
    }
    .hero-divider-icon { color: var(--gold); font-size: 1.2rem; }

    /* ===== FILTERS ===== */
    .filters-section {
      padding: 0 2rem 3rem;
      max-width: 1400px; margin: 0 auto;
    }
    .filters-bar {
      display: flex; flex-wrap: wrap; gap: .75rem;
      justify-content: center; margin-bottom: 1.5rem;
    }
    .filter-btn {
      font-family: 'Cinzel', serif;
      font-size: .7rem; letter-spacing: 2px;
      padding: .5rem 1.25rem;
      border: 1px solid rgba(212,175,55,.3);
      background: rgba(212,175,55,.05);
      color: rgba(245,238,216,.6);
      cursor: pointer; border-radius: 2px;
      text-transform: uppercase;
      transition: all .25s;
    }
    .filter-btn:hover, .filter-btn.active {
      border-color: var(--gold);
      background: rgba(212,175,55,.15);
      color: var(--gold);
      box-shadow: 0 0 12px rgba(212,175,55,.15);
    }
    .filter-btn.active { color: var(--gold-light); }
    .filter-count {
      font-size: .6rem; opacity: .6;
      background: rgba(212,175,55,.2);
      padding: .1rem .4rem; border-radius: 10px;
      margin-left: .4rem;
    }

    /* ===== CARD GRID ===== */
    .cards-grid {
      max-width: 1500px; margin: 0 auto;
      padding: 0 2rem 4rem;
      display: grid;
      grid-template-columns: repeat(5, var(--card-w));
      gap: 2.5rem;
      justify-content: center;
    }

    @media (max-width: 1500px) {
      .cards-grid { grid-template-columns: repeat(4, var(--card-w)); }
    }
    @media (max-width: 1200px) {
      .cards-grid { grid-template-columns: repeat(3, var(--card-w)); }
    }
    @media (max-width: 900px) {
      :root { --card-w: 220px; --card-h: 330px; }
      .cards-grid { grid-template-columns: repeat(2, var(--card-w)); gap: 1.5rem; }
    }
    @media (max-width: 540px) {
      :root { --card-w: 160px; --card-h: 240px; }
      .cards-grid { gap: 1rem; }
    }

    /* ===== TAROT CARD ===== */
    .tarot-scene {
      width: var(--card-w); height: var(--card-h);
      perspective: 1000px;
      cursor: pointer;
      transition: transform .3s;
    }
    .tarot-scene:hover { transform: translateY(-6px) scale(1.02); }

    .tarot-card {
      width: 100%; height: 100%;
      position: relative;
      transform-style: preserve-3d;
      transition: transform .85s cubic-bezier(.4, .2, .2, 1);
      border-radius: 12px;
    }
    .tarot-card.flipped { transform: rotateY(180deg); }

    .tarot-face, .tarot-back {
      position: absolute; inset: 0;
      border-radius: 12px;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      overflow: hidden;
    }

    /* ===== FRONT FACE ===== */
    .tarot-face {
      /* Outer black border */
      border: 3px solid #111;
      background: #0a0008;
    }

    /* Ornate gold border SVG frame overlay */
    .tarot-frame {
      position: absolute; inset: 0; z-index: 3; pointer-events: none;
    }

    /* Artwork fills the card */
    .tarot-art {
      position: absolute; inset: 0;
      background-size: cover;
      background-position: center top;
      background-repeat: no-repeat;
    }

    /* Gradient overlay at bottom for text readability */
    .tarot-gradient {
      position: absolute; bottom: 0; left: 0; right: 0;
      height: 45%;
      background: linear-gradient(to top, rgba(0,0,0,.95) 0%, rgba(0,0,0,.7) 60%, transparent 100%);
      z-index: 2;
    }

    /* Numeral at top */
    .tarot-numeral {
      position: absolute; top: 10px; left: 50%; transform: translateX(-50%);
      z-index: 4;
      font-family: 'Cinzel', serif;
      font-size: .7rem; letter-spacing: 4px;
      color: var(--gold);
      text-shadow: 0 0 8px rgba(212,175,55,.6);
      background: rgba(0,0,0,.5);
      padding: .2rem .6rem;
    }

    /* Name at bottom */
    .tarot-name-wrap {
      position: absolute; bottom: 0; left: 0; right: 0;
      z-index: 4; text-align: center;
      padding: 0 .5rem 10px;
    }
    .tarot-char-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(.55rem, 1.8vw, .75rem);
      color: var(--gold-light);
      letter-spacing: 2px;
      text-shadow: 0 0 12px rgba(212,175,55,.6);
      line-height: 1.3;
    }
    .tarot-alias {
      font-family: 'Crimson Text', serif;
      font-size: clamp(.5rem, 1.4vw, .65rem);
      color: rgba(245,238,216,.6);
      font-style: italic;
      letter-spacing: 1px;
    }
    .tarot-status {
      display: inline-block;
      font-family: 'Cinzel', serif;
      font-size: .5rem; letter-spacing: 2px;
      padding: .15rem .5rem; margin-top: 4px;
      border-radius: 2px;
      text-transform: uppercase;
    }
    .status-live { background: #7f0000; color: #ff6060; border: 1px solid #ff4040; }
    .status-new { background: #5a4000; color: var(--gold); border: 1px solid var(--gold-dark); }
    .status-hiato { background: #2a2a2a; color: #888; border: 1px solid #555; }

    /* Foil/shine hover */
    .tarot-face::after {
      content: '';
      position: absolute; inset: 0; z-index: 5; pointer-events: none;
      background: radial-gradient(circle 120px at var(--mx,50%) var(--my,50%),
        rgba(255,255,255,.08) 0%,
        rgba(212,175,55,.05) 40%,
        transparent 70%
      );
      mix-blend-mode: screen;
      opacity: 0;
      transition: opacity .3s;
      border-radius: 12px;
    }
    .tarot-scene:hover .tarot-face::after { opacity: 1; }

    /* ===== BACK FACE ===== */
    .tarot-back {
      transform: rotateY(180deg);
      background: #0d0015;
      border: 3px solid var(--gold-dark);
      display: flex; flex-direction: column; align-items: center;
      padding: 1.2rem .8rem 1rem;
      gap: .6rem;
    }

    .back-top-ornament {
      width: 100%; text-align: center;
      color: var(--gold-dark);
      font-size: .6rem; letter-spacing: 3px;
      font-family: 'Cinzel', serif;
      border-bottom: 1px solid rgba(212,175,55,.2);
      padding-bottom: .5rem;
    }

    .back-photo {
      width: 72px; height: 72px;
      border-radius: 50%;
      border: 2px solid var(--gold-dark);
      background-size: cover; background-position: center top;
      background-color: #1a0028;
      flex-shrink: 0;
      box-shadow: 0 0 20px rgba(212,175,55,.2), inset 0 0 20px rgba(0,0,0,.5);
    }

    .back-name {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(.55rem, 1.5vw, .7rem);
      color: var(--gold-light);
      text-align: center; letter-spacing: 1px;
      line-height: 1.3;
    }
    .back-alias {
      font-family: 'Crimson Text', serif;
      font-size: clamp(.5rem, 1.3vw, .62rem);
      color: rgba(245,238,216,.5);
      font-style: italic; text-align: center;
    }

    .back-divider {
      width: 80%; height: 1px;
      background: linear-gradient(to right, transparent, rgba(212,175,55,.4), transparent);
      flex-shrink: 0;
    }

    .back-bio {
      font-family: 'Crimson Text', serif;
      font-size: clamp(.52rem, 1.4vw, .65rem);
      color: rgba(245,238,216,.75);
      text-align: center;
      line-height: 1.5;
      font-style: italic;
      flex: 1;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 5;
      -webkit-box-orient: vertical;
    }

    .back-tags {
      display: flex; flex-wrap: wrap; gap: .3rem; justify-content: center;
    }
    .back-tag {
      font-family: 'Cinzel', serif;
      font-size: .45rem; letter-spacing: 1.5px;
      padding: .15rem .4rem;
      border: 1px solid rgba(212,175,55,.25);
      color: rgba(212,175,55,.7);
      border-radius: 2px;
      text-transform: uppercase;
    }

    .back-socials {
      display: flex; gap: .8rem; justify-content: center;
      align-items: center;
    }
    .back-social-link {
      display: flex; align-items: center; justify-content: center;
      width: 28px; height: 28px; border-radius: 50%;
      border: 1px solid rgba(212,175,55,.3);
      color: rgba(245,238,216,.6);
      text-decoration: none; font-size: .75rem;
      transition: all .25s;
      background: rgba(0,0,0,.3);
    }
    .back-social-link:hover { border-color: var(--gold); color: var(--gold); background: rgba(212,175,55,.1); box-shadow: 0 0 10px rgba(212,175,55,.3); }
    .back-social-link.yt:hover { border-color: #ff0000; color: #ff0000; background: rgba(255,0,0,.1); box-shadow: 0 0 10px rgba(255,0,0,.3); }
    .back-social-link.tw:hover { border-color: #9146ff; color: #9146ff; background: rgba(145,70,255,.1); box-shadow: 0 0 10px rgba(145,70,255,.3); }
    .back-social-link.tt:hover { border-color: #fe2c55; color: #fe2c55; background: rgba(254,44,85,.1); box-shadow: 0 0 10px rgba(254,44,85,.3); }
    .back-social-link.xw:hover { border-color: #1da1f2; color: #1da1f2; background: rgba(29,161,242,.1); }

    .back-debut {
      font-family: 'Cinzel', serif;
      font-size: .5rem; letter-spacing: 2px;
      color: rgba(212,175,55,.5);
      text-align: center;
    }

    .back-bottom-ornament {
      width: 100%; text-align: center;
      color: var(--gold-dark);
      font-size: .6rem; letter-spacing: 3px;
      font-family: 'Cinzel', serif;
      border-top: 1px solid rgba(212,175,55,.2);
      padding-top: .5rem;
    }

    /* ===== SVG CARD FRAME ===== */
    .frame-svg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 3;
    }

    /* ===== HIDDEN when filtered ===== */
    .tarot-scene.hidden {
      display: none;
    }

    /* ===== STAFF SPECIAL SECTION ===== */
    .staff-section {
      max-width: 1500px; margin: 0 auto 5rem;
      padding: 0 2rem;
    }
    .section-header {
      text-align: center; margin-bottom: 3rem;
    }
    .section-header h2 {
      font-family: 'Cinzel Decorative', serif;
      font-size: clamp(1.4rem, 4vw, 2.2rem);
      color: var(--gold);
      text-shadow: 0 0 30px rgba(212,175,55,.3);
      margin-bottom: .75rem;
    }
    .section-header p {
      font-family: 'Crimson Text', serif;
      font-size: 1rem; font-style: italic;
      color: rgba(245,238,216,.5);
    }
    .section-divider {
      display: flex; align-items: center; gap: 1rem;
      justify-content: center; margin: 1.5rem 0 2rem;
    }
    .section-divider::before, .section-divider::after {
      content: ''; flex: 1; max-width: 300px;
      height: 1px;
      background: linear-gradient(to right, transparent, rgba(212,175,55,.4), transparent);
    }
    .section-divider span { color: var(--gold); font-size: .9rem; letter-spacing: 4px; }

    .staff-grid {
      display: grid;
      grid-template-columns: repeat(2, var(--card-w));
      gap: 2.5rem; justify-content: center;
    }
    @media (max-width: 700px) {
      .staff-grid { grid-template-columns: repeat(1, var(--card-w)); }
    }

    /* Special card accent for staff */
    .tarot-scene.staff-card .tarot-face {
      border-color: var(--gold);
      box-shadow: 0 0 20px rgba(212,175,55,.15), 0 0 40px rgba(212,175,55,.08);
    }

    /* ===== FOOTER ===== */
    footer {
      text-align: center; padding: 3rem 2rem;
      border-top: 1px solid rgba(212,175,55,.1);
    }
    footer p {
      font-family: 'Cinzel', serif; font-size: .65rem;
      letter-spacing: 3px; color: rgba(245,238,216,.25);
      text-transform: uppercase;
    }

    /* ===== REVEAL ANIMATION ===== */
    .reveal {
      opacity: 0; transform: translateY(30px) scale(.97);
      transition: opacity .6s, transform .6s;
    }
    .reveal.visible { opacity: 1; transform: none; }

    /* ===== SCROLLBAR ===== */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #060008; }
    ::-webkit-scrollbar-thumb { background: var(--gold-dark); border-radius: 3px; }
  </style>
</head>
<body>

<!-- NAV -->
<nav class="nav">
  <a href="/" class="nav-logo">
    <img src="/static/tcb-logo.png" alt="TCB" onerror="this.style.display='none'">
    <span>The Cursed Bunnies</span>
  </a>
  <div class="nav-links">
    <a href="/">Início</a>
    <a href="/talents">Talentos</a>
    <a href="/#about">Sobre</a>
    <a href="/#contact">Contato</a>
  </div>
</nav>

<!-- HERO -->
<section class="hero">
  <p class="hero-subtitle">✦ &nbsp; The Cursed Bunnies &nbsp; ✦</p>
  <h1 class="hero-title">Nossos <span>Talentos</span></h1>
  <p class="hero-desc">Cada carta revela uma alma amaldiçoada. Clique para desvelar os segredos que residem no verso.</p>
  <div class="hero-divider">
    <span class="hero-divider-icon">✦</span>
  </div>
</section>

<!-- FILTERS -->
<div class="filters-section">
  <div class="filters-bar">
    <button class="filter-btn active" data-filter="all">Todos <span class="filter-count">7</span></button>
    <button class="filter-btn" data-filter="live">Live <span class="filter-count">3</span></button>
    <button class="filter-btn" data-filter="new">Novos <span class="filter-count">2</span></button>
    <button class="filter-btn" data-filter="horror">Horror</button>
    <button class="filter-btn" data-filter="music">Música</button>
    <button class="filter-btn" data-filter="science">Ciência</button>
    <button class="filter-btn" data-filter="nature">Natureza</button>
    <button class="filter-btn" data-filter="theater">Teatro</button>
  </div>
</div>

<!-- TALENT CARDS GRID -->
<div class="cards-grid" id="talent-grid">

  <!-- I — MORA NIGHTSHADE -->
  <div class="tarot-scene reveal" id="scene-mora" data-tags="live horror" onclick="flipCard(this)">
    <div class="tarot-card">
      <div class="tarot-face">
        <div class="tarot-art" style="background-image:url('/static/talents/mora-nightshade.jpg')"></div>
        <div class="tarot-gradient"></div>
        <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <!-- Outer frame -->
          <rect x="4" y="4" width="272" height="412" rx="10" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".7"/>
          <rect x="10" y="10" width="260" height="400" rx="8" fill="none" stroke="#d4af37" stroke-width=".5" stroke-opacity=".4"/>
          <!-- Top ornaments -->
          <path d="M30 4 L30 22 M40 4 L40 18 M250 4 L250 22 M240 4 L240 18" stroke="#d4af37" stroke-width=".8" stroke-opacity=".5"/>
          <circle cx="30" cy="24" r="3" fill="#d4af37" fill-opacity=".4"/>
          <circle cx="250" cy="24" r="3" fill="#d4af37" fill-opacity=".4"/>
          <!-- Corner ornaments TL -->
          <path d="M4 40 Q4 4 40 4" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 50 Q4 4 50 4" fill="none" stroke="#d4af37" stroke-width=".6" stroke-opacity=".3"/>
          <path d="M18 18 L28 18 L18 28 Z" fill="#d4af37" fill-opacity=".3"/>
          <!-- Corner ornaments TR -->
          <path d="M276 40 Q276 4 240 4" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 50 Q276 4 230 4" fill="none" stroke="#d4af37" stroke-width=".6" stroke-opacity=".3"/>
          <path d="M262 18 L252 18 L262 28 Z" fill="#d4af37" fill-opacity=".3"/>
          <!-- Corner ornaments BL -->
          <path d="M4 380 Q4 416 40 416" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 370 Q4 416 50 416" fill="none" stroke="#d4af37" stroke-width=".6" stroke-opacity=".3"/>
          <path d="M18 402 L28 402 L18 392 Z" fill="#d4af37" fill-opacity=".3"/>
          <!-- Corner ornaments BR -->
          <path d="M276 380 Q276 416 240 416" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 370 Q276 416 230 416" fill="none" stroke="#d4af37" stroke-width=".6" stroke-opacity=".3"/>
          <path d="M262 402 L252 402 L262 392 Z" fill="#d4af37" fill-opacity=".3"/>
          <!-- Side flourishes left -->
          <path d="M4 140 L12 140 M4 150 L8 150 M4 160 L10 160 M4 210 L10 210 M4 220 L8 220 M4 230 L12 230" stroke="#d4af37" stroke-width=".6" stroke-opacity=".3"/>
          <!-- Side flourishes right -->
          <path d="M276 140 L268 140 M276 150 L272 150 M276 160 L270 160 M276 210 L270 210 M276 220 L272 220 M276 230 L268 230" stroke="#d4af37" stroke-width=".6" stroke-opacity=".3"/>
          <!-- Center diamond ornament top -->
          <path d="M135 4 L140 12 L145 4" fill="#d4af37" fill-opacity=".5"/>
          <!-- Center diamond ornament bottom -->
          <path d="M135 416 L140 408 L145 416" fill="#d4af37" fill-opacity=".5"/>
        </svg>
        <div class="tarot-numeral">✦ I ✦</div>
        <div class="tarot-name-wrap">
          <div class="tarot-char-name">Mora Nightshade</div>
          <div class="tarot-alias">The Withered Rose</div>
          <span class="tarot-status status-live">● Live</span>
        </div>
      </div>
      <div class="tarot-back">
        <div class="back-top-ornament">✦ — I — ✦</div>
        <div class="back-photo" style="background-image:url('/static/talents/mora-nightshade.jpg')"></div>
        <div class="back-name">Mora Nightshade</div>
        <div class="back-alias">The Withered Rose</div>
        <div class="back-divider"></div>
        <div class="back-bio">Criatura das sombras que floresce entre rosas mortas e segredos sussurrados. Sua voz carrega o peso de histórias que ninguém deveria conhecer.</div>
        <div class="back-tags">
          <span class="back-tag">Horror</span>
          <span class="back-tag">Gothic</span>
          <span class="back-tag">Dark Story</span>
        </div>
        <div class="back-socials">
          <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="back-social-link tw" title="Twitch"><i class="fab fa-twitch"></i></a>
          <a href="#" class="back-social-link tt" title="TikTok"><i class="fab fa-tiktok"></i></a>
          <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
        </div>
        <div class="back-debut">Debut: 2024</div>
        <div class="back-bottom-ornament">✦ — TCB — ✦</div>
      </div>
    </div>
  </div>

  <!-- II — HEX DOLLMAKER -->
  <div class="tarot-scene reveal" id="scene-hex" data-tags="new horror" onclick="flipCard(this)">
    <div class="tarot-card">
      <div class="tarot-face">
        <div class="tarot-art" style="background-image:url('/static/talents/hex-dollmaker.jpg')"></div>
        <div class="tarot-gradient"></div>
        <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <rect x="4" y="4" width="272" height="412" rx="10" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".7"/>
          <rect x="10" y="10" width="260" height="400" rx="8" fill="none" stroke="#bf7fff" stroke-width=".5" stroke-opacity=".4"/>
          <path d="M4 40 Q4 4 40 4" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 50 Q4 4 50 4" fill="none" stroke="#bf7fff" stroke-width=".6" stroke-opacity=".3"/>
          <path d="M18 18 L28 18 L18 28 Z" fill="#bf7fff" fill-opacity=".3"/>
          <path d="M276 40 Q276 4 240 4" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 50 Q276 4 230 4" fill="none" stroke="#bf7fff" stroke-width=".6" stroke-opacity=".3"/>
          <path d="M262 18 L252 18 L262 28 Z" fill="#bf7fff" fill-opacity=".3"/>
          <path d="M4 380 Q4 416 40 416" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 380 Q276 416 240 416" fill="none" stroke="#bf7fff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M18 402 L28 402 L18 392 Z" fill="#bf7fff" fill-opacity=".3"/>
          <path d="M262 402 L252 402 L262 392 Z" fill="#bf7fff" fill-opacity=".3"/>
          <path d="M135 4 L140 12 L145 4" fill="#bf7fff" fill-opacity=".5"/>
          <path d="M135 416 L140 408 L145 416" fill="#bf7fff" fill-opacity=".5"/>
          <!-- Spider web corner motif -->
          <path d="M14 14 L30 14 M14 14 L14 30 M14 14 L28 28" stroke="#bf7fff" stroke-width=".5" stroke-opacity=".3"/>
          <path d="M266 14 L250 14 M266 14 L266 30 M266 14 L252 28" stroke="#bf7fff" stroke-width=".5" stroke-opacity=".3"/>
        </svg>
        <div class="tarot-numeral">✦ II ✦</div>
        <div class="tarot-name-wrap">
          <div class="tarot-char-name">Hex Dollmaker</div>
          <div class="tarot-alias">The Dream Thief</div>
          <span class="tarot-status status-new">★ New</span>
        </div>
      </div>
      <div class="tarot-back">
        <div class="back-top-ornament">✦ — II — ✦</div>
        <div class="back-photo" style="background-image:url('/static/talents/hex-dollmaker.jpg')"></div>
        <div class="back-name">Hex Dollmaker</div>
        <div class="back-alias">The Dream Thief</div>
        <div class="back-divider"></div>
        <div class="back-bio">Artesã de bonecas que rouba sonhos para preenchê-las. Cada peça guarda um fragmento da alma de quem passou por suas mãos.</div>
        <div class="back-tags">
          <span class="back-tag">Gothic Lolita</span>
          <span class="back-tag">Horror</span>
          <span class="back-tag">Crafts</span>
        </div>
        <div class="back-socials">
          <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="back-social-link tw" title="Twitch"><i class="fab fa-twitch"></i></a>
          <a href="#" class="back-social-link tt" title="TikTok"><i class="fab fa-tiktok"></i></a>
          <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
        </div>
        <div class="back-debut">Debut: 2025</div>
        <div class="back-bottom-ornament">✦ — TCB — ✦</div>
      </div>
    </div>
  </div>

  <!-- III — CARVER GRIMWICK -->
  <div class="tarot-scene reveal" id="scene-carver" data-tags="live horror" onclick="flipCard(this)">
    <div class="tarot-card">
      <div class="tarot-face">
        <div class="tarot-art" style="background-image:url('/static/talents/carver-grimwick.jpg')"></div>
        <div class="tarot-gradient"></div>
        <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <rect x="4" y="4" width="272" height="412" rx="10" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".7"/>
          <rect x="10" y="10" width="260" height="400" rx="8" fill="none" stroke="#e06ad0" stroke-width=".5" stroke-opacity=".4"/>
          <path d="M4 40 Q4 4 40 4" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 40 Q276 4 240 4" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 380 Q4 416 40 416" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 380 Q276 416 240 416" fill="none" stroke="#e06ad0" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M18 18 L28 18 L18 28 Z" fill="#e06ad0" fill-opacity=".3"/>
          <path d="M262 18 L252 18 L262 28 Z" fill="#e06ad0" fill-opacity=".3"/>
          <path d="M18 402 L28 402 L18 392 Z" fill="#e06ad0" fill-opacity=".3"/>
          <path d="M262 402 L252 402 L262 392 Z" fill="#e06ad0" fill-opacity=".3"/>
          <path d="M135 4 L140 12 L145 4" fill="#e06ad0" fill-opacity=".5"/>
          <path d="M135 416 L140 408 L145 416" fill="#e06ad0" fill-opacity=".5"/>
          <!-- Diagonal chaos lines -->
          <path d="M14 30 L26 14 M266 30 L254 14" stroke="#e06ad0" stroke-width=".5" stroke-opacity=".25"/>
          <path d="M14 390 L26 406 M266 390 L254 406" stroke="#e06ad0" stroke-width=".5" stroke-opacity=".25"/>
        </svg>
        <div class="tarot-numeral">✦ III ✦</div>
        <div class="tarot-name-wrap">
          <div class="tarot-char-name">Carver Grimwick</div>
          <div class="tarot-alias">The Chaos Spider</div>
          <span class="tarot-status status-live">● Live</span>
        </div>
      </div>
      <div class="tarot-back">
        <div class="back-top-ornament">✦ — III — ✦</div>
        <div class="back-photo" style="background-image:url('/static/talents/carver-grimwick.jpg')"></div>
        <div class="back-name">Carver Grimwick</div>
        <div class="back-alias">The Chaos Spider</div>
        <div class="back-divider"></div>
        <div class="back-bio">Tecelão do caos que tece teias invisíveis com suas palavras. O que parece desordem é sempre parte de um plano mais obscuro.</div>
        <div class="back-tags">
          <span class="back-tag">Horror</span>
          <span class="back-tag">Chaos</span>
          <span class="back-tag">Gaming</span>
        </div>
        <div class="back-socials">
          <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="back-social-link tw" title="Twitch"><i class="fab fa-twitch"></i></a>
          <a href="#" class="back-social-link tt" title="TikTok"><i class="fab fa-tiktok"></i></a>
          <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
        </div>
        <div class="back-debut">Debut: 2024</div>
        <div class="back-bottom-ornament">✦ — TCB — ✦</div>
      </div>
    </div>
  </div>

  <!-- IV — SABLE LUNARIS -->
  <div class="tarot-scene reveal" id="scene-sable" data-tags="music" onclick="flipCard(this)">
    <div class="tarot-card">
      <div class="tarot-face">
        <div class="tarot-art" style="background-image:url('/static/talents/sable-lunaris.jpg')"></div>
        <div class="tarot-gradient"></div>
        <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <rect x="4" y="4" width="272" height="412" rx="10" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".7"/>
          <rect x="10" y="10" width="260" height="400" rx="8" fill="none" stroke="#80b0ff" stroke-width=".5" stroke-opacity=".4"/>
          <path d="M4 40 Q4 4 40 4" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 40 Q276 4 240 4" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 380 Q4 416 40 416" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 380 Q276 416 240 416" fill="none" stroke="#80b0ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M18 18 L28 18 L18 28 Z" fill="#80b0ff" fill-opacity=".3"/>
          <path d="M262 18 L252 18 L262 28 Z" fill="#80b0ff" fill-opacity=".3"/>
          <path d="M18 402 L28 402 L18 392 Z" fill="#80b0ff" fill-opacity=".3"/>
          <path d="M262 402 L252 402 L262 392 Z" fill="#80b0ff" fill-opacity=".3"/>
          <path d="M135 4 L140 12 L145 4" fill="#80b0ff" fill-opacity=".5"/>
          <path d="M135 416 L140 408 L145 416" fill="#80b0ff" fill-opacity=".5"/>
          <!-- Moon crescent motif -->
          <path d="M14 14 Q22 22 14 30" fill="none" stroke="#80b0ff" stroke-width=".8" stroke-opacity=".3"/>
          <path d="M266 14 Q258 22 266 30" fill="none" stroke="#80b0ff" stroke-width=".8" stroke-opacity=".3"/>
          <!-- Stars -->
          <circle cx="140" cy="8" r="1.5" fill="#80b0ff" fill-opacity=".4"/>
          <circle cx="20" cy="210" r="1" fill="#80b0ff" fill-opacity=".3"/>
          <circle cx="260" cy="210" r="1" fill="#80b0ff" fill-opacity=".3"/>
        </svg>
        <div class="tarot-numeral">✦ IV ✦</div>
        <div class="tarot-name-wrap">
          <div class="tarot-char-name">Sable Lunaris</div>
          <div class="tarot-alias">The Moon Singer</div>
          <span class="tarot-status status-hiato">◌ Hiato</span>
        </div>
      </div>
      <div class="tarot-back">
        <div class="back-top-ornament">✦ — IV — ✦</div>
        <div class="back-photo" style="background-image:url('/static/talents/sable-lunaris.jpg')"></div>
        <div class="back-name">Sable Lunaris</div>
        <div class="back-alias">The Moon Singer</div>
        <div class="back-divider"></div>
        <div class="back-bio">Sua voz chega da lua e carrega a melancolia das marés. Canta para as almas perdidas que só encontram paz sob a luz do luar.</div>
        <div class="back-tags">
          <span class="back-tag">Music</span>
          <span class="back-tag">Cover</span>
          <span class="back-tag">ASMR</span>
        </div>
        <div class="back-socials">
          <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="back-social-link tw" title="Twitch"><i class="fab fa-twitch"></i></a>
          <a href="#" class="back-social-link tt" title="TikTok"><i class="fab fa-tiktok"></i></a>
          <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
        </div>
        <div class="back-debut">Debut: 2023</div>
        <div class="back-bottom-ornament">✦ — TCB — ✦</div>
      </div>
    </div>
  </div>

  <!-- V — THORN EVERBLOOM -->
  <div class="tarot-scene reveal" id="scene-thorn" data-tags="nature live" onclick="flipCard(this)">
    <div class="tarot-card">
      <div class="tarot-face">
        <div class="tarot-art" style="background-image:url('/static/talents/thorn-everbloom.jpg')"></div>
        <div class="tarot-gradient"></div>
        <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <rect x="4" y="4" width="272" height="412" rx="10" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".7"/>
          <rect x="10" y="10" width="260" height="400" rx="8" fill="none" stroke="#70c040" stroke-width=".5" stroke-opacity=".4"/>
          <path d="M4 40 Q4 4 40 4" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 40 Q276 4 240 4" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 380 Q4 416 40 416" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 380 Q276 416 240 416" fill="none" stroke="#70c040" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M18 18 L28 18 L18 28 Z" fill="#70c040" fill-opacity=".3"/>
          <path d="M262 18 L252 18 L262 28 Z" fill="#70c040" fill-opacity=".3"/>
          <path d="M18 402 L28 402 L18 392 Z" fill="#70c040" fill-opacity=".3"/>
          <path d="M262 402 L252 402 L262 392 Z" fill="#70c040" fill-opacity=".3"/>
          <path d="M135 4 L140 12 L145 4" fill="#70c040" fill-opacity=".5"/>
          <path d="M135 416 L140 408 L145 416" fill="#70c040" fill-opacity=".5"/>
          <!-- Vine motifs -->
          <path d="M4 100 Q14 90 14 80 Q14 70 24 60" fill="none" stroke="#70c040" stroke-width=".7" stroke-opacity=".3"/>
          <path d="M276 100 Q266 90 266 80 Q266 70 256 60" fill="none" stroke="#70c040" stroke-width=".7" stroke-opacity=".3"/>
          <path d="M4 320 Q14 330 14 340 Q14 350 24 360" fill="none" stroke="#70c040" stroke-width=".7" stroke-opacity=".3"/>
          <path d="M276 320 Q266 330 266 340 Q266 350 256 360" fill="none" stroke="#70c040" stroke-width=".7" stroke-opacity=".3"/>
        </svg>
        <div class="tarot-numeral">✦ V ✦</div>
        <div class="tarot-name-wrap">
          <div class="tarot-char-name">Thorn Everbloom</div>
          <div class="tarot-alias">The Garden Witch</div>
          <span class="tarot-status status-live">● Live</span>
        </div>
      </div>
      <div class="tarot-back">
        <div class="back-top-ornament">✦ — V — ✦</div>
        <div class="back-photo" style="background-image:url('/static/talents/thorn-everbloom.jpg')"></div>
        <div class="back-name">Thorn Everbloom</div>
        <div class="back-alias">The Garden Witch</div>
        <div class="back-divider"></div>
        <div class="back-bio">Guardiã de um jardim que nunca para de crescer. Suas flores são belas mas cada espinho carrega um veneno com memórias alheias.</div>
        <div class="back-tags">
          <span class="back-tag">Nature</span>
          <span class="back-tag">Witchcraft</span>
          <span class="back-tag">ASMR</span>
        </div>
        <div class="back-socials">
          <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="back-social-link tw" title="Twitch"><i class="fab fa-twitch"></i></a>
          <a href="#" class="back-social-link tt" title="TikTok"><i class="fab fa-tiktok"></i></a>
          <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
        </div>
        <div class="back-debut">Debut: 2024</div>
        <div class="back-bottom-ornament">✦ — TCB — ✦</div>
      </div>
    </div>
  </div>

  <!-- VI — VEX MIRRORBORN -->
  <div class="tarot-scene reveal" id="scene-vex" data-tags="theater new" onclick="flipCard(this)">
    <div class="tarot-card">
      <div class="tarot-face">
        <div class="tarot-art" style="background-image:url('/static/talents/vex-mirrorborn.jpg')"></div>
        <div class="tarot-gradient"></div>
        <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <rect x="4" y="4" width="272" height="412" rx="10" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".7"/>
          <rect x="10" y="10" width="260" height="400" rx="8" fill="none" stroke="#c090ff" stroke-width=".5" stroke-opacity=".4"/>
          <path d="M4 40 Q4 4 40 4" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 40 Q276 4 240 4" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 380 Q4 416 40 416" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 380 Q276 416 240 416" fill="none" stroke="#c090ff" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M18 18 L28 18 L18 28 Z" fill="#c090ff" fill-opacity=".3"/>
          <path d="M262 18 L252 18 L262 28 Z" fill="#c090ff" fill-opacity=".3"/>
          <path d="M18 402 L28 402 L18 392 Z" fill="#c090ff" fill-opacity=".3"/>
          <path d="M262 402 L252 402 L262 392 Z" fill="#c090ff" fill-opacity=".3"/>
          <path d="M135 4 L140 12 L145 4" fill="#c090ff" fill-opacity=".5"/>
          <path d="M135 416 L140 408 L145 416" fill="#c090ff" fill-opacity=".5"/>
          <!-- Mirror fracture lines -->
          <path d="M140 4 L120 20 M140 4 L155 18 M140 4 L160 30" stroke="#c090ff" stroke-width=".5" stroke-opacity=".2"/>
        </svg>
        <div class="tarot-numeral">✦ VI ✦</div>
        <div class="tarot-name-wrap">
          <div class="tarot-char-name">Vex Mirrorborn</div>
          <div class="tarot-alias">The Silver Stage</div>
          <span class="tarot-status status-new">★ New</span>
        </div>
      </div>
      <div class="tarot-back">
        <div class="back-top-ornament">✦ — VI — ✦</div>
        <div class="back-photo" style="background-image:url('/static/talents/vex-mirrorborn.jpg')"></div>
        <div class="back-name">Vex Mirrorborn</div>
        <div class="back-alias">The Silver Stage</div>
        <div class="back-divider"></div>
        <div class="back-bio">Nascido de um espelho partido, existe em múltiplos reflexos. Cada performance revela uma faceta diferente — mas qual delas é o real?</div>
        <div class="back-tags">
          <span class="back-tag">Theater</span>
          <span class="back-tag">Comedy</span>
          <span class="back-tag">Roleplay</span>
        </div>
        <div class="back-socials">
          <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="back-social-link tw" title="Twitch"><i class="fab fa-twitch"></i></a>
          <a href="#" class="back-social-link tt" title="TikTok"><i class="fab fa-tiktok"></i></a>
          <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
        </div>
        <div class="back-debut">Debut: 2025</div>
        <div class="back-bottom-ornament">✦ — TCB — ✦</div>
      </div>
    </div>
  </div>

  <!-- VII — JURAKOTO & JUJU -->
  <div class="tarot-scene reveal" id="scene-jura" data-tags="science" onclick="flipCard(this)">
    <div class="tarot-card">
      <div class="tarot-face">
        <div class="tarot-art" style="background-image:url('/static/talents/jurakoto-juju.jpg')"></div>
        <div class="tarot-gradient"></div>
        <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <!-- Split gold/red frame -->
          <rect x="4" y="4" width="272" height="412" rx="10" fill="none" stroke="url(#splitGrad)" stroke-width="1.5" stroke-opacity=".8"/>
          <rect x="10" y="10" width="260" height="400" rx="8" fill="none" stroke="url(#splitGrad2)" stroke-width=".5" stroke-opacity=".4"/>
          <defs>
            <linearGradient id="splitGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="50%" stop-color="#9060c0"/>
              <stop offset="50%" stop-color="#d04040"/>
            </linearGradient>
            <linearGradient id="splitGrad2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="50%" stop-color="#9060c0"/>
              <stop offset="50%" stop-color="#d04040"/>
            </linearGradient>
          </defs>
          <path d="M4 40 Q4 4 40 4" fill="none" stroke="#9060c0" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 40 Q276 4 240 4" fill="none" stroke="#d04040" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M4 380 Q4 416 40 416" fill="none" stroke="#9060c0" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M276 380 Q276 416 240 416" fill="none" stroke="#d04040" stroke-width="1.5" stroke-opacity=".5"/>
          <path d="M18 18 L28 18 L18 28 Z" fill="#9060c0" fill-opacity=".4"/>
          <path d="M262 18 L252 18 L262 28 Z" fill="#d04040" fill-opacity=".4"/>
          <path d="M18 402 L28 402 L18 392 Z" fill="#9060c0" fill-opacity=".4"/>
          <path d="M262 402 L252 402 L262 392 Z" fill="#d04040" fill-opacity=".4"/>
          <!-- Center divider DNA hint -->
          <line x1="140" y1="4" x2="140" y2="15" stroke="#d4af37" stroke-width="1" stroke-opacity=".6"/>
          <path d="M135 4 L140 12 L145 4" fill="#d4af37" fill-opacity=".6"/>
          <path d="M135 416 L140 408 L145 416" fill="#d4af37" fill-opacity=".6"/>
        </svg>
        <div class="tarot-numeral">✦ VII ✦</div>
        <div class="tarot-name-wrap">
          <div class="tarot-char-name">Jurakoto & Juju</div>
          <div class="tarot-alias">The Mad Scientists</div>
          <span class="tarot-status status-live">● Live</span>
        </div>
      </div>
      <div class="tarot-back">
        <div class="back-top-ornament">✦ — VII — ✦</div>
        <div class="back-photo" style="background-image:url('/static/talents/jurakoto-juju.jpg')"></div>
        <div class="back-name">Jurakoto & Juju</div>
        <div class="back-alias">The Mad Scientists</div>
        <div class="back-divider"></div>
        <div class="back-bio">Um duo de cientistas loucos cujos experimentos cruzam as fronteiras entre ciência e magia. O que pode dar errado?</div>
        <div class="back-tags">
          <span class="back-tag">Science</span>
          <span class="back-tag">Comedy</span>
          <span class="back-tag">Duo</span>
        </div>
        <div class="back-socials">
          <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="back-social-link tw" title="Twitch"><i class="fab fa-twitch"></i></a>
          <a href="#" class="back-social-link tt" title="TikTok"><i class="fab fa-tiktok"></i></a>
          <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
        </div>
        <div class="back-debut">Debut: 2024</div>
        <div class="back-bottom-ornament">✦ — TCB — ✦</div>
      </div>
    </div>
  </div>

</div><!-- /cards-grid -->


<!-- STAFF SPECIAL CARDS -->
<section class="staff-section">
  <div class="section-header">
    <h2>The Architects</h2>
    <p>As mentes por trás do Wonderland Amaldiçoado</p>
    <div class="section-divider"><span>✦ ✦ ✦</span></div>
  </div>

  <div class="staff-grid">

    <!-- VIROKXY — THE JOKER -->
    <div class="tarot-scene staff-card reveal" id="scene-virokxy" onclick="flipCard(this)">
      <div class="tarot-card">
        <div class="tarot-face">
          <div class="tarot-art" style="background-image:url('/static/talents/virokxy-joker.jpg')"></div>
          <div class="tarot-gradient"></div>
          <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="jokerGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#d4af37"/>
                <stop offset="50%" stop-color="#f0d060"/>
                <stop offset="100%" stop-color="#d4af37"/>
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="274" height="414" rx="10" fill="none" stroke="url(#jokerGrad)" stroke-width="2" stroke-opacity=".9"/>
            <rect x="8" y="8" width="264" height="404" rx="9" fill="none" stroke="#d4af37" stroke-width=".7" stroke-opacity=".5"/>
            <rect x="12" y="12" width="256" height="396" rx="8" fill="none" stroke="#d4af37" stroke-width=".3" stroke-opacity=".3"/>
            <!-- Elaborate corner scrollwork -->
            <path d="M3 50 Q3 3 50 3" fill="none" stroke="url(#jokerGrad)" stroke-width="2" stroke-opacity=".7"/>
            <path d="M3 60 Q3 3 60 3" fill="none" stroke="#d4af37" stroke-width=".8" stroke-opacity=".4"/>
            <path d="M3 70 Q3 3 70 3" fill="none" stroke="#d4af37" stroke-width=".4" stroke-opacity=".2"/>
            <path d="M277 50 Q277 3 230 3" fill="none" stroke="url(#jokerGrad)" stroke-width="2" stroke-opacity=".7"/>
            <path d="M277 60 Q277 3 220 3" fill="none" stroke="#d4af37" stroke-width=".8" stroke-opacity=".4"/>
            <path d="M3 370 Q3 417 50 417" fill="none" stroke="url(#jokerGrad)" stroke-width="2" stroke-opacity=".7"/>
            <path d="M3 360 Q3 417 60 417" fill="none" stroke="#d4af37" stroke-width=".8" stroke-opacity=".4"/>
            <path d="M277 370 Q277 417 230 417" fill="none" stroke="url(#jokerGrad)" stroke-width="2" stroke-opacity=".7"/>
            <path d="M277 360 Q277 417 220 417" fill="none" stroke="#d4af37" stroke-width=".8" stroke-opacity=".4"/>
            <!-- Center top/bottom diamonds -->
            <polygon points="140,1 145,8 140,15 135,8" fill="#d4af37" fill-opacity=".7"/>
            <polygon points="140,419 145,412 140,405 135,412" fill="#d4af37" fill-opacity=".7"/>
            <!-- Suit symbols -->
            <text x="20" y="35" font-family="serif" font-size="10" fill="#d4af37" fill-opacity=".5">♠</text>
            <text x="250" y="35" font-family="serif" font-size="10" fill="#d4af37" fill-opacity=".5">♦</text>
            <text x="20" y="400" font-family="serif" font-size="10" fill="#d4af37" fill-opacity=".5">♣</text>
            <text x="250" y="400" font-family="serif" font-size="10" fill="#d4af37" fill-opacity=".5">♥</text>
          </svg>
          <div class="tarot-numeral" style="color:#f0d060;letter-spacing:6px;font-size:.75rem">— JOKER —</div>
          <div class="tarot-name-wrap">
            <div class="tarot-char-name" style="color:#f0d060;font-size:.8rem">Virokxy</div>
            <div class="tarot-alias">The Founder · The Queen of Chaos</div>
          </div>
        </div>
        <div class="tarot-back" style="background:#0a0800;border-color:var(--gold)">
          <div class="back-top-ornament">♠ — JOKER — ♦</div>
          <div class="back-photo" style="background-image:url('/static/talents/virokxy-joker.jpg');border-color:var(--gold);box-shadow:0 0 30px rgba(212,175,55,.4)"></div>
          <div class="back-name" style="color:var(--gold-light);font-size:.8rem">Virokxy</div>
          <div class="back-alias">Fundadora · The Cursed Bunnies</div>
          <div class="back-divider"></div>
          <div class="back-bio">A mente que deu origem ao Wonderland Amaldiçoado. Sua visão transformou o caos em arte e o impossível em realidade.</div>
          <div class="back-tags">
            <span class="back-tag" style="border-color:rgba(212,175,55,.4);color:var(--gold)">Founder</span>
            <span class="back-tag" style="border-color:rgba(212,175,55,.4);color:var(--gold)">Director</span>
            <span class="back-tag" style="border-color:rgba(212,175,55,.4);color:var(--gold)">Vision</span>
          </div>
          <div class="back-socials">
            <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
            <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          </div>
          <div class="back-debut" style="color:var(--gold);opacity:.7">The Cursed Bunnies · Fundadora</div>
          <div class="back-bottom-ornament">♣ — TCB — ♥</div>
        </div>
      </div>
    </div>

    <!-- DUQUESA — THE LOVERS -->
    <div class="tarot-scene staff-card reveal" id="scene-duquesa" onclick="flipCard(this)">
      <div class="tarot-card">
        <div class="tarot-face">
          <div class="tarot-art" style="background-image:url('/static/talents/duquesa-lovers.jpg')"></div>
          <div class="tarot-gradient"></div>
          <svg class="frame-svg" viewBox="0 0 280 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="loversGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#c060c0"/>
                <stop offset="50%" stop-color="#e0a0e0"/>
                <stop offset="100%" stop-color="#8040a0"/>
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="274" height="414" rx="10" fill="none" stroke="url(#loversGrad)" stroke-width="2" stroke-opacity=".9"/>
            <rect x="8" y="8" width="264" height="404" rx="9" fill="none" stroke="#c060c0" stroke-width=".7" stroke-opacity=".5"/>
            <rect x="12" y="12" width="256" height="396" rx="8" fill="none" stroke="#c060c0" stroke-width=".3" stroke-opacity=".3"/>
            <path d="M3 50 Q3 3 50 3" fill="none" stroke="url(#loversGrad)" stroke-width="2" stroke-opacity=".7"/>
            <path d="M3 60 Q3 3 60 3" fill="none" stroke="#c060c0" stroke-width=".8" stroke-opacity=".4"/>
            <path d="M277 50 Q277 3 230 3" fill="none" stroke="url(#loversGrad)" stroke-width="2" stroke-opacity=".7"/>
            <path d="M277 60 Q277 3 220 3" fill="none" stroke="#c060c0" stroke-width=".8" stroke-opacity=".4"/>
            <path d="M3 370 Q3 417 50 417" fill="none" stroke="url(#loversGrad)" stroke-width="2" stroke-opacity=".7"/>
            <path d="M277 370 Q277 417 230 417" fill="none" stroke="url(#loversGrad)" stroke-width="2" stroke-opacity=".7"/>
            <!-- Heart motifs -->
            <path d="M137 6 Q140 3 143 6 Q143 9 140 12 Q137 9 137 6 Z" fill="#c060c0" fill-opacity=".5"/>
            <path d="M137 414 Q140 417 143 414 Q143 411 140 408 Q137 411 137 414 Z" fill="#c060c0" fill-opacity=".5"/>
            <!-- Roses -->
            <circle cx="18" cy="22" r="4" fill="none" stroke="#c060c0" stroke-width=".6" stroke-opacity=".3"/>
            <circle cx="262" cy="22" r="4" fill="none" stroke="#c060c0" stroke-width=".6" stroke-opacity=".3"/>
            <circle cx="18" cy="398" r="4" fill="none" stroke="#c060c0" stroke-width=".6" stroke-opacity=".3"/>
            <circle cx="262" cy="398" r="4" fill="none" stroke="#c060c0" stroke-width=".6" stroke-opacity=".3"/>
          </svg>
          <div class="tarot-numeral" style="color:#e0a0e0;letter-spacing:4px">— VI : THE LOVERS —</div>
          <div class="tarot-name-wrap">
            <div class="tarot-char-name" style="color:#e0a0e0;font-size:.8rem">Duquesa</div>
            <div class="tarot-alias">The COO · The Heart of TCB</div>
          </div>
        </div>
        <div class="tarot-back" style="background:#0a0010;border-color:#8040a0">
          <div class="back-top-ornament" style="color:#c060c0;border-color:rgba(192,96,192,.2)">♥ — THE LOVERS — ♥</div>
          <div class="back-photo" style="background-image:url('/static/talents/duquesa-lovers.jpg');border-color:#8040a0;box-shadow:0 0 30px rgba(192,96,192,.3)"></div>
          <div class="back-name" style="color:#e0a0e0;font-size:.8rem">Duquesa</div>
          <div class="back-alias">COO · The Cursed Bunnies</div>
          <div class="back-divider" style="background:linear-gradient(to right,transparent,rgba(192,96,192,.4),transparent)"></div>
          <div class="back-bio">O coração que mantém o Wonderland pulsando. Sua dedicação transforma sonhos em realidade e caos em harmonia.</div>
          <div class="back-tags">
            <span class="back-tag" style="border-color:rgba(192,96,192,.4);color:#c060c0">COO</span>
            <span class="back-tag" style="border-color:rgba(192,96,192,.4);color:#c060c0">Strategy</span>
            <span class="back-tag" style="border-color:rgba(192,96,192,.4);color:#c060c0">Heart</span>
          </div>
          <div class="back-socials">
            <a href="#" class="back-social-link xw" title="Twitter"><i class="fab fa-twitter"></i></a>
            <a href="#" class="back-social-link yt" title="YouTube"><i class="fab fa-youtube"></i></a>
          </div>
          <div class="back-debut" style="color:#c060c0;opacity:.7">The Cursed Bunnies · COO</div>
          <div class="back-bottom-ornament" style="color:#c060c0;border-color:rgba(192,96,192,.2)">♥ — TCB — ♥</div>
        </div>
      </div>
    </div>

  </div><!-- /staff-grid -->
</section>

<footer>
  <p>✦ The Cursed Bunnies ✦ — Todos os direitos reservados ✦ 2024</p>
</footer>

<script>
// ===== FLIP CARD =====
function flipCard(scene) {
  const card = scene.querySelector('.tarot-card');
  card.classList.toggle('flipped');
}

// ===== FOIL SHINE EFFECT =====
document.querySelectorAll('.tarot-scene').forEach(scene => {
  scene.addEventListener('mousemove', e => {
    const face = scene.querySelector('.tarot-face');
    if (!face) return;
    const rect = scene.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    face.style.setProperty('--mx', x + '%');
    face.style.setProperty('--my', y + '%');
  });
});

// ===== FILTERS =====
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#talent-grid .tarot-scene');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      if (filter === 'all') {
        card.classList.remove('hidden');
      } else {
        const tags = card.dataset.tags || '';
        if (tags.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });
  });
});

// ===== REVEAL ON SCROLL =====
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
  document.querySelector('.nav').style.borderBottomColor =
    window.scrollY > 40 ? 'rgba(212,175,55,.35)' : 'rgba(212,175,55,.2)';
});
</script>
</body>
</html>`)
})


export default app
