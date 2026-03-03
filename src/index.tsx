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
// PÁGINA /TALENTS — Tarot Cards Premium v2
// =============================================
app.get('/talents', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Talents — The Cursed Bunnies</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
  <style>
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{--gold:#d4af37;--gold-light:#f0d060;--blood:#8b0000;--midnight:#0a0010;--cream:#f5e6c8;--silver:#c0c0c0}
    body{background:var(--midnight);background-image:radial-gradient(ellipse at 20% 50%,rgba(139,0,0,.08) 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,rgba(74,14,120,.1) 0%,transparent 60%);min-height:100vh;color:var(--cream);font-family:'Crimson Text',serif}

    .nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(10,0,16,.97);border-bottom:1px solid rgba(212,175,55,.25);padding:.9rem 2rem;display:flex;align-items:center;justify-content:space-between}
    .nav-logo{font-family:'Cinzel Decorative',serif;font-size:1rem;color:var(--gold);letter-spacing:.15em;text-decoration:none}
    .nav-links{display:flex;gap:2rem;list-style:none}
    .nav-links a{color:rgba(245,230,200,.7);text-decoration:none;font-family:'Cinzel',serif;font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;transition:color .3s}
    .nav-links a:hover,.nav-links a.active{color:var(--gold)}

    .page-hero{padding:9rem 2rem 3rem;text-align:center;position:relative}
    .hero-ornament{font-size:1.2rem;color:var(--gold);opacity:.6;letter-spacing:.5em;margin-bottom:1rem;display:block}
    .hero-title{font-family:'Cinzel Decorative',serif;font-size:clamp(2rem,5vw,3.5rem);color:var(--gold);letter-spacing:.1em;text-shadow:0 0 40px rgba(212,175,55,.3),0 2px 4px rgba(0,0,0,.8);margin-bottom:.5rem}
    .hero-sub{font-family:'Cinzel',serif;font-size:.8rem;color:rgba(212,175,55,.6);letter-spacing:.3em;text-transform:uppercase;margin-bottom:2rem}
    .hero-divider{display:flex;align-items:center;justify-content:center;gap:1rem;margin:0 auto 3rem;max-width:400px}
    .hero-divider::before,.hero-divider::after{content:'';flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(212,175,55,.5))}
    .hero-divider::after{background:linear-gradient(to left,transparent,rgba(212,175,55,.5))}
    .hero-divider span{color:var(--gold);font-size:1.2rem}

    .filter-bar{display:flex;justify-content:center;gap:.75rem;flex-wrap:wrap;padding:0 2rem 3rem}
    .filter-btn{font-family:'Cinzel',serif;font-size:.7rem;letter-spacing:.15em;text-transform:uppercase;padding:.5rem 1.4rem;border:1px solid rgba(212,175,55,.3);border-radius:0;background:transparent;color:rgba(212,175,55,.6);cursor:pointer;transition:all .3s;clip-path:polygon(8px 0%,calc(100% - 8px) 0%,100% 8px,100% calc(100% - 8px),calc(100% - 8px) 100%,8px 100%,0% calc(100% - 8px),0% 8px)}
    .filter-btn:hover,.filter-btn.active{background:rgba(212,175,55,.12);color:var(--gold);border-color:var(--gold);box-shadow:0 0 15px rgba(212,175,55,.2)}

    /* GRID */
    .tarot-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:2.5rem 2rem;padding:1rem 3rem 6rem;max-width:1400px;margin:0 auto;justify-items:center}

    /* CARD WRAPPER */
    .tarot-wrap{perspective:1200px;width:200px;height:340px;cursor:pointer;transition:transform .3s ease}
    .tarot-wrap:hover{transform:translateY(-8px) scale(1.03)}
    .tarot-inner{width:100%;height:100%;position:relative;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.4,0,.2,1)}
    .tarot-wrap.flipped .tarot-inner{transform:rotateY(180deg)}
    .tarot-front,.tarot-back{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:8px;overflow:hidden}
    .tarot-back{transform:rotateY(180deg)}

    /* CARD FACE BASE */
    .card-face{width:100%;height:100%;position:relative;border-radius:8px;overflow:hidden}
    .card-face::before{content:'';position:absolute;inset:5px;border:1px solid rgba(212,175,55,.4);border-radius:5px;z-index:10;pointer-events:none}
    .card-face::after{content:'';position:absolute;inset:0;border:3px solid rgba(212,175,55,.4);border-radius:8px;z-index:10;pointer-events:none}

    /* Elementos internos */
    .card-numeral{position:absolute;top:12px;left:0;right:0;text-align:center;z-index:20;font-family:'Cinzel',serif;font-size:.65rem;font-weight:600;letter-spacing:.3em;color:var(--gold);text-shadow:0 1px 3px rgba(0,0,0,.8)}
    .card-art{position:absolute;inset:32px 6px 82px;z-index:5;display:flex;align-items:center;justify-content:center;overflow:hidden}
    .card-art-emoji{font-size:5rem;filter:drop-shadow(0 4px 20px rgba(0,0,0,.6));line-height:1}
    .card-divider-line{position:absolute;bottom:76px;left:12px;right:12px;z-index:20;height:1px;background:linear-gradient(to right,transparent,rgba(212,175,55,.5) 30%,rgba(212,175,55,.5) 70%,transparent)}
    .card-title-band{position:absolute;bottom:0;left:0;right:0;z-index:20;padding:1rem .5rem .7rem}
    .card-name{font-family:'Cinzel',serif;font-size:.72rem;font-weight:700;letter-spacing:.12em;text-align:center;text-transform:uppercase;color:var(--gold);text-shadow:0 1px 4px rgba(0,0,0,.9);line-height:1.2;display:block}
    .card-alias{font-family:'Crimson Text',serif;font-size:.6rem;font-style:italic;color:rgba(245,230,200,.75);text-align:center;display:block;margin-top:2px}

    /* Cantos decorativos */
    .card-corner{position:absolute;z-index:30;width:22px;height:22px;pointer-events:none}
    .card-corner svg{width:100%;height:100%}
    .card-corner.tl{top:7px;left:7px}
    .card-corner.tr{top:7px;right:7px;transform:scaleX(-1)}
    .card-corner.bl{bottom:7px;left:7px;transform:scaleY(-1)}
    .card-corner.br{bottom:7px;right:7px;transform:scale(-1)}

    /* Badge */
    .card-badge{position:absolute;top:8px;right:8px;z-index:25;font-family:'Cinzel',serif;font-size:.5rem;letter-spacing:.1em;text-transform:uppercase;padding:2px 6px;border-radius:2px}
    .badge-live{background:rgba(220,50,50,.85);color:#fff;border:1px solid rgba(255,100,100,.5)}
    .badge-new{background:rgba(212,175,55,.8);color:#000}
    .badge-hiatus{background:rgba(80,80,80,.8);color:var(--silver)}

    /* --- ESTILOS ÚNICOS POR PERSONAGEM --- */
    /* MORA */
    .card-mora .card-face{background:linear-gradient(170deg,#1a0005 0%,#3d0010 35%,#1a0005 70%,#0d0008 100%);box-shadow:0 0 0 1px rgba(180,0,0,.4),0 20px 60px rgba(139,0,0,.5)}
    .card-mora .card-face::after{border-color:rgba(180,0,0,.7)}
    .card-mora .card-face::before{border-color:rgba(212,150,150,.4)}
    .card-mora .card-numeral,.card-mora .card-name{color:#e87878}
    .card-mora .card-art-emoji{filter:drop-shadow(0 0 20px rgba(220,0,0,.6)) drop-shadow(0 4px 10px rgba(0,0,0,.8))}
    .card-mora .card-title-band{background:linear-gradient(to top,rgba(10,0,5,.95) 0%,rgba(10,0,5,.85) 60%,transparent 100%)}
    /* HEX */
    .card-hex .card-face{background:linear-gradient(170deg,#0d0020 0%,#25004a 35%,#0d0020 70%,#06000f 100%);box-shadow:0 0 0 1px rgba(100,0,180,.4),0 20px 60px rgba(74,14,120,.5)}
    .card-hex .card-face::after{border-color:rgba(120,0,200,.7)}
    .card-hex .card-face::before{border-color:rgba(180,100,255,.35)}
    .card-hex .card-numeral,.card-hex .card-name{color:#bf7fff}
    .card-hex .card-art-emoji{filter:drop-shadow(0 0 20px rgba(120,0,200,.6)) drop-shadow(0 4px 10px rgba(0,0,0,.8))}
    .card-hex .card-title-band{background:linear-gradient(to top,rgba(6,0,15,.97) 0%,rgba(6,0,15,.85) 60%,transparent 100%)}
    /* CARVER */
    .card-carver .card-face{background:linear-gradient(170deg,#060012 0%,#1a0035 35%,#060012 70%,#030009 100%);box-shadow:0 0 0 1px rgba(80,0,80,.5),0 20px 60px rgba(100,0,80,.5)}
    .card-carver .card-face::after{border-color:rgba(150,0,120,.7)}
    .card-carver .card-face::before{border-color:rgba(200,80,180,.35)}
    .card-carver .card-numeral,.card-carver .card-name{color:#e06ad0}
    .card-carver .card-art-emoji{filter:drop-shadow(0 0 20px rgba(150,0,120,.6)) drop-shadow(0 4px 10px rgba(0,0,0,.8))}
    .card-carver .card-title-band{background:linear-gradient(to top,rgba(3,0,9,.97) 0%,rgba(3,0,9,.85) 60%,transparent 100%)}
    /* SABLE */
    .card-sable .card-face{background:linear-gradient(170deg,#000815 0%,#001535 35%,#000815 70%,#000410 100%);box-shadow:0 0 0 1px rgba(0,50,150,.4),0 20px 60px rgba(0,30,100,.5)}
    .card-sable .card-face::after{border-color:rgba(30,80,200,.6)}
    .card-sable .card-face::before{border-color:rgba(100,160,255,.35)}
    .card-sable .card-numeral,.card-sable .card-name{color:#80b0ff}
    .card-sable .card-art-emoji{filter:drop-shadow(0 0 20px rgba(30,80,200,.6)) drop-shadow(0 4px 10px rgba(0,0,0,.8))}
    .card-sable .card-title-band{background:linear-gradient(to top,rgba(0,4,16,.97) 0%,rgba(0,4,16,.85) 60%,transparent 100%)}
    /* THORN */
    .card-thorn .card-face{background:linear-gradient(170deg,#010a00 0%,#0a2000 35%,#010a00 70%,#000500 100%);box-shadow:0 0 0 1px rgba(20,80,0,.5),0 20px 60px rgba(20,60,0,.5)}
    .card-thorn .card-face::after{border-color:rgba(40,120,0,.6)}
    .card-thorn .card-face::before{border-color:rgba(80,180,0,.3)}
    .card-thorn .card-numeral,.card-thorn .card-name{color:#70c040}
    .card-thorn .card-art-emoji{filter:drop-shadow(0 0 20px rgba(40,120,0,.6)) drop-shadow(0 4px 10px rgba(0,0,0,.8))}
    .card-thorn .card-title-band{background:linear-gradient(to top,rgba(0,5,0,.97) 0%,rgba(0,5,0,.85) 60%,transparent 100%)}
    /* VEX */
    .card-vex .card-face{background:linear-gradient(170deg,#08000f 0%,#180030 35%,#08000f 70%,#040007 100%);box-shadow:0 0 0 1px rgba(80,0,130,.4),0 20px 60px rgba(50,0,80,.5)}
    .card-vex .card-face::after{border-color:rgba(100,0,170,.6)}
    .card-vex .card-face::before{border-color:rgba(160,80,255,.3)}
    .card-vex .card-numeral,.card-vex .card-name{color:#c090ff}
    .card-vex .card-art-emoji{filter:drop-shadow(0 0 20px rgba(100,0,170,.6)) drop-shadow(0 4px 10px rgba(0,0,0,.8))}
    .card-vex .card-title-band{background:linear-gradient(to top,rgba(4,0,7,.97) 0%,rgba(4,0,7,.85) 60%,transparent 100%)}
    /* DUO */
    .card-duo .card-face{background:linear-gradient(90deg,#0d0020 50%,#3d0010 50%);box-shadow:0 0 0 1px rgba(140,60,180,.5),0 20px 60px rgba(100,0,100,.5)}
    .card-duo .card-face::after{border-color:rgba(180,80,180,.6)}
    .card-duo .card-face::before{border-color:rgba(212,175,55,.5)}
    .card-duo .card-numeral,.card-duo .card-name{color:var(--gold)}
    .card-duo .card-title-band{background:linear-gradient(to top,rgba(5,0,10,.97) 0%,rgba(5,0,10,.85) 60%,transparent 100%)}

    /* VERSO */
    .card-back-face{width:100%;height:100%;border-radius:8px;overflow:hidden;position:relative}
    .back-outer-border{position:absolute;inset:0;border:3px solid rgba(212,175,55,.45);border-radius:8px;z-index:10;pointer-events:none}
    .back-inner-border{position:absolute;inset:7px;border:1px solid rgba(212,175,55,.3);border-radius:4px;z-index:10;pointer-events:none}
    .back-content{position:absolute;inset:14px;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.4rem;padding:.5rem;overflow:hidden}
    .back-talent-emoji{width:90px;height:90px;border-radius:50%;border:2px solid rgba(212,175,55,.5);display:flex;align-items:center;justify-content:center;font-size:3rem;flex-shrink:0}
    .back-name{font-family:'Cinzel',serif;font-size:.75rem;font-weight:700;letter-spacing:.12em;text-align:center;color:var(--gold)}
    .back-alias{font-family:'Crimson Text',serif;font-style:italic;font-size:.65rem;color:rgba(245,230,200,.7);text-align:center;line-height:1.3;padding:0 .3rem}
    .back-divider{width:60%;height:1px;background:linear-gradient(to right,transparent,rgba(212,175,55,.5),transparent);flex-shrink:0}
    .back-desc{font-family:'Crimson Text',serif;font-size:.6rem;line-height:1.5;color:rgba(245,230,200,.65);text-align:center;overflow:hidden;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical}
    .back-tags{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;margin-top:.2rem}
    .back-tag{font-family:'Cinzel',serif;font-size:.42rem;letter-spacing:.1em;text-transform:uppercase;padding:2px 5px;border:1px solid rgba(212,175,55,.3);color:rgba(212,175,55,.7)}
    .back-socials{display:flex;gap:.6rem;margin-top:.3rem}
    .back-social-btn{font-size:.8rem;color:rgba(212,175,55,.6);text-decoration:none;transition:color .2s}
    .back-social-btn:hover{color:var(--gold)}
    .back-subs{font-family:'Cinzel',serif;font-size:.55rem;color:rgba(212,175,55,.5);letter-spacing:.1em;margin-top:auto}

    /* Foil holográfico */
    .card-foil{position:absolute;inset:0;z-index:15;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .3s;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.12) 0%,rgba(212,175,55,.06) 25%,rgba(139,0,139,.05) 50%,transparent 70%)}
    .tarot-wrap:hover .card-foil{opacity:1}

    /* Reveal */
    .reveal{opacity:0;transform:translateY(30px) rotateX(8deg);transition:opacity .7s ease,transform .7s ease}
    .reveal.visible{opacity:1;transform:translateY(0) rotateX(0)}

    /* DUO específico */
    .duo-back-content{position:absolute;inset:14px 14px 50px;z-index:5;display:flex;align-items:center;justify-content:center}
    .duo-side{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;padding:.5rem}
    .duo-divider-v{width:1px;height:70%;align-self:center;background:linear-gradient(to bottom,transparent,var(--gold),transparent);flex-shrink:0}
    .duo-side-emoji{font-size:2.2rem;display:block}
    .duo-side-name{font-family:'Cinzel',serif;font-size:.55rem;letter-spacing:.1em;color:var(--gold);text-align:center}
    .duo-front-art{position:absolute;inset:32px 6px 82px;z-index:5;display:flex;align-items:center;justify-content:center;gap:.5rem}
    .duo-front-art span{font-size:2.8rem}

    /* MODAL */
    .modal-overlay{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.88);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:1.5rem;opacity:0;pointer-events:none;transition:opacity .4s}
    .modal-overlay.active{opacity:1;pointer-events:all}
    .modal-box{background:linear-gradient(145deg,#0d0020,#0a000a 60%,#150020);border:1px solid rgba(212,175,55,.3);border-radius:8px;width:100%;max-width:700px;max-height:92vh;overflow-y:auto;position:relative;box-shadow:0 0 80px rgba(212,175,55,.1),0 40px 80px rgba(0,0,0,.8);transform:scale(.9) translateY(20px);transition:transform .4s}
    .modal-overlay.active .modal-box{transform:scale(1) translateY(0)}
    .modal-box::-webkit-scrollbar{width:4px}
    .modal-box::-webkit-scrollbar-thumb{background:rgba(212,175,55,.3);border-radius:2px}
    .modal-close{position:absolute;top:1rem;right:1rem;z-index:10;font-family:'Cinzel',serif;font-size:.7rem;letter-spacing:.1em;color:rgba(212,175,55,.6);background:transparent;border:1px solid rgba(212,175,55,.3);padding:.4rem .8rem;cursor:pointer;transition:all .2s}
    .modal-close:hover{color:var(--gold);border-color:var(--gold)}
    .modal-hero{height:200px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;border-radius:8px 8px 0 0}
    .modal-hero-emoji{font-size:5rem;position:relative;z-index:2}
    .modal-hero-bg{position:absolute;inset:0;background-size:cover;background-position:center top;filter:blur(3px) brightness(.4)}
    .modal-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,transparent 40%,rgba(10,0,20,.95) 100%);z-index:1}
    .modal-body{padding:1.5rem 2rem 2rem}
    .modal-numeral{font-family:'Cinzel',serif;font-size:.65rem;letter-spacing:.3em;color:rgba(212,175,55,.5);text-transform:uppercase;margin-bottom:.3rem}
    .modal-name{font-family:'Cinzel Decorative',serif;font-size:clamp(1.2rem,3vw,1.8rem);color:var(--gold);text-shadow:0 0 20px rgba(212,175,55,.3);line-height:1.1;margin-bottom:.3rem}
    .modal-alias{font-family:'Crimson Text',serif;font-style:italic;font-size:1rem;color:rgba(245,230,200,.7);margin-bottom:1rem}
    .modal-divider{height:1px;background:linear-gradient(to right,transparent,rgba(212,175,55,.4),transparent);margin-bottom:1rem}
    .modal-desc{font-family:'Crimson Text',serif;font-size:.95rem;line-height:1.75;color:rgba(245,230,200,.85);margin-bottom:1.2rem}
    .modal-stats{display:flex;gap:1.5rem;flex-wrap:wrap;margin-bottom:1.2rem}
    .modal-stat-val{font-family:'Cinzel',serif;font-size:1rem;color:var(--gold);font-weight:700;display:block}
    .modal-stat-label{font-family:'Crimson Text',serif;font-size:.7rem;color:rgba(245,230,200,.5);text-transform:uppercase;letter-spacing:.1em}
    .modal-tags{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.5rem}
    .modal-tag{font-family:'Cinzel',serif;font-size:.6rem;letter-spacing:.12em;text-transform:uppercase;padding:.3rem .8rem;border:1px solid rgba(212,175,55,.3);color:rgba(212,175,55,.7);transition:all .2s}
    .modal-tag:hover{background:rgba(212,175,55,.1);color:var(--gold)}
    .modal-socials{display:flex;gap:.75rem;flex-wrap:wrap}
    .modal-social{font-family:'Cinzel',serif;font-size:.65rem;letter-spacing:.12em;text-transform:uppercase;padding:.5rem 1.2rem;border:1px solid rgba(212,175,55,.35);color:rgba(212,175,55,.7);text-decoration:none;display:flex;align-items:center;gap:.5rem;transition:all .25s;clip-path:polygon(6px 0%,calc(100% - 6px) 0%,100% 6px,100% calc(100% - 6px),calc(100% - 6px) 100%,6px 100%,0% calc(100% - 6px),0% 6px)}
    .modal-social:hover{background:rgba(212,175,55,.12);color:var(--gold);border-color:var(--gold)}

    @media(max-width:900px){.tarot-grid{grid-template-columns:repeat(3,200px);gap:2rem 1.5rem;padding:1rem 1.5rem 5rem}}
    @media(max-width:650px){.tarot-grid{grid-template-columns:repeat(2,1fr);gap:1.5rem 1rem;padding:1rem 1rem 5rem}.tarot-wrap{width:100%;max-width:200px;height:340px}}
    @media(max-width:420px){.tarot-wrap{max-width:175px;height:300px}.card-art-emoji{font-size:3.8rem}}
  </style>
</head>
<body>

<nav class="nav">
  <a href="/" class="nav-logo">✦ TCB</a>
  <ul class="nav-links">
    <li><a href="/">Início</a></li>
    <li><a href="/#about">Sobre</a></li>
    <li><a href="/talents" class="active">Talents</a></li>
    <li><a href="/#auditions">Audições</a></li>
  </ul>
</nav>

<section class="page-hero">
  <span class="hero-ornament">✦ ✦ ✦</span>
  <h1 class="hero-title">The Cursed Bunnies</h1>
  <p class="hero-sub">Arcana dos Talentos · Geração I</p>
  <div class="hero-divider"><span>⚜</span></div>
</section>

<div class="filter-bar">
  <button class="filter-btn active" onclick="filterCards('all',this)">Todos</button>
  <button class="filter-btn" onclick="filterCards('live',this)">● Live</button>
  <button class="filter-btn" onclick="filterCards('new',this)">✦ Novos</button>
  <button class="filter-btn" onclick="filterCards('hiatus',this)">◌ Hiato</button>
  <button class="filter-btn" onclick="filterCards('duo',this)">⚭ Duo</button>
</div>

<div class="tarot-grid" id="tarotGrid">

  <!-- MORA NIGHTSHADE — I -->
  <div class="tarot-wrap reveal card-mora" id="card-mora" data-filter="live">
    <div class="tarot-inner">
      <div class="tarot-front">
        <div class="card-face card-mora">
          <div class="card-numeral">✦ I ✦</div>
          <div class="card-corner tl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(232,120,120,0.7)" stroke-width="1.2" stroke-linecap="round"/><path d="M4 4 L8 4 Q9 4 9 5 L9 8" stroke="rgba(232,120,120,0.4)" stroke-width="0.8" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(232,120,120,0.8)"/></svg></div>
          <div class="card-corner tr"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(232,120,120,0.7)" stroke-width="1.2" stroke-linecap="round"/><path d="M4 4 L8 4 Q9 4 9 5 L9 8" stroke="rgba(232,120,120,0.4)" stroke-width="0.8" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(232,120,120,0.8)"/></svg></div>
          <div class="card-corner bl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(232,120,120,0.7)" stroke-width="1.2" stroke-linecap="round"/><path d="M4 4 L8 4 Q9 4 9 5 L9 8" stroke="rgba(232,120,120,0.4)" stroke-width="0.8" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(232,120,120,0.8)"/></svg></div>
          <div class="card-corner br"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(232,120,120,0.7)" stroke-width="1.2" stroke-linecap="round"/><path d="M4 4 L8 4 Q9 4 9 5 L9 8" stroke="rgba(232,120,120,0.4)" stroke-width="0.8" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(232,120,120,0.8)"/></svg></div>
          <span class="card-badge badge-live">● LIVE</span>
          <div class="card-art"><span class="card-art-emoji">🐰</span></div>
          <div class="card-divider-line"></div>
          <div class="card-title-band card-mora"><span class="card-name">Mora Nightshade</span><span class="card-alias">A Rainha Sem Coração</span></div>
          <div class="card-foil"></div>
        </div>
      </div>
      <div class="tarot-back">
        <div class="card-back-face" style="background:linear-gradient(170deg,#1a0005 0%,#3d0010 35%,#1a0005 70%,#0d0008 100%)">
          <div class="back-outer-border" style="border-color:rgba(180,0,0,.6)"></div>
          <div class="back-inner-border" style="border-color:rgba(220,100,100,.3)"></div>
          <div class="back-content">
            <div class="back-talent-emoji" style="background:rgba(139,0,0,.3);border-color:rgba(180,0,0,.5)">🐰</div>
            <div class="back-name">Mora Nightshade</div>
            <div class="back-alias">A Rainha Sem Coração</div>
            <div class="back-divider"></div>
            <div class="back-desc">Emerge do Jardim da Rosa Negra com uma maldição de flores murchas. Mescla terror genuíno, humor autodepreciativo e ASMR sussurrado.</div>
            <div class="back-tags"><span class="back-tag">RPG</span><span class="back-tag">Horror</span><span class="back-tag">ASMR</span><span class="back-tag">Dark Fantasy</span></div>
            <div class="back-socials"><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-youtube"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitch"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitter"></i></a></div>
            <div class="back-subs">487K · Jan 2024</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- HEX DOLLMAKER — II -->
  <div class="tarot-wrap reveal card-hex" id="card-hex" data-filter="new">
    <div class="tarot-inner">
      <div class="tarot-front">
        <div class="card-face card-hex">
          <div class="card-numeral">✦ II ✦</div>
          <div class="card-corner tl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(191,127,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(191,127,255,0.8)"/></svg></div>
          <div class="card-corner tr"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(191,127,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(191,127,255,0.8)"/></svg></div>
          <div class="card-corner bl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(191,127,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(191,127,255,0.8)"/></svg></div>
          <div class="card-corner br"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(191,127,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(191,127,255,0.8)"/></svg></div>
          <span class="card-badge badge-new">✦ NEW</span>
          <div class="card-art"><span class="card-art-emoji">🦇</span></div>
          <div class="card-divider-line"></div>
          <div class="card-title-band card-hex"><span class="card-name">Hex Dollmaker</span><span class="card-alias">A Costureira dos Sonhos</span></div>
          <div class="card-foil"></div>
        </div>
      </div>
      <div class="tarot-back">
        <div class="card-back-face" style="background:linear-gradient(170deg,#0d0020 0%,#25004a 35%,#0d0020 70%,#06000f 100%)">
          <div class="back-outer-border" style="border-color:rgba(120,0,200,.6)"></div>
          <div class="back-inner-border" style="border-color:rgba(180,100,255,.3)"></div>
          <div class="back-content">
            <div class="back-talent-emoji" style="background:rgba(74,14,120,.3);border-color:rgba(120,0,200,.5)">🦇</div>
            <div class="back-name" style="color:#bf7fff">Hex Dollmaker</div>
            <div class="back-alias">A Costureira dos Sonhos</div>
            <div class="back-divider"></div>
            <div class="back-desc">Costura fragmentos de sonhos roubados em bonecas de pano, transformando streams de Minecraft em teatro gótico.</div>
            <div class="back-tags"><span class="back-tag">Creative</span><span class="back-tag">Minecraft</span><span class="back-tag">Lore</span><span class="back-tag">Cozy Horror</span></div>
            <div class="back-socials"><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-youtube"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitch"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-tiktok"></i></a></div>
            <div class="back-subs">203K · Ago 2024</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- CARVER GRIMWICK — III -->
  <div class="tarot-wrap reveal card-carver" id="card-carver" data-filter="live">
    <div class="tarot-inner">
      <div class="tarot-front">
        <div class="card-face card-carver">
          <div class="card-numeral">✦ III ✦</div>
          <div class="card-corner tl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(224,106,208,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(224,106,208,0.8)"/></svg></div>
          <div class="card-corner tr"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(224,106,208,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(224,106,208,0.8)"/></svg></div>
          <div class="card-corner bl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(224,106,208,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(224,106,208,0.8)"/></svg></div>
          <div class="card-corner br"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(224,106,208,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(224,106,208,0.8)"/></svg></div>
          <span class="card-badge badge-live">● LIVE</span>
          <div class="card-art"><span class="card-art-emoji">🕷️</span></div>
          <div class="card-divider-line"></div>
          <div class="card-title-band card-carver"><span class="card-name">Carver Grimwick</span><span class="card-alias">O Escultor de Pesadelos</span></div>
          <div class="card-foil"></div>
        </div>
      </div>
      <div class="tarot-back">
        <div class="card-back-face" style="background:linear-gradient(170deg,#060012 0%,#1a0035 35%,#060012 70%,#030009 100%)">
          <div class="back-outer-border" style="border-color:rgba(150,0,120,.6)"></div>
          <div class="back-inner-border" style="border-color:rgba(200,80,180,.3)"></div>
          <div class="back-content">
            <div class="back-talent-emoji" style="background:rgba(100,0,80,.3);border-color:rgba(150,0,120,.5)">🕷️</div>
            <div class="back-name" style="color:#e06ad0">Carver Grimwick</div>
            <div class="back-alias">O Escultor de Pesadelos</div>
            <div class="back-divider"></div>
            <div class="back-desc">Sessões caóticas de FPS com humor absurdo profundo e trabalho paralelo como produtor musical.</div>
            <div class="back-tags"><span class="back-tag">FPS</span><span class="back-tag">Chaotic</span><span class="back-tag">Musician</span><span class="back-tag">Comedy</span></div>
            <div class="back-socials"><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-youtube"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitch"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-tiktok"></i></a></div>
            <div class="back-subs">321K · Mar 2024</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- SABLE LUNARIS — IV -->
  <div class="tarot-wrap reveal card-sable" id="card-sable" data-filter="new">
    <div class="tarot-inner">
      <div class="tarot-front">
        <div class="card-face card-sable">
          <div class="card-numeral">✦ IV ✦</div>
          <div class="card-corner tl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(128,176,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(128,176,255,0.8)"/></svg></div>
          <div class="card-corner tr"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(128,176,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(128,176,255,0.8)"/></svg></div>
          <div class="card-corner bl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(128,176,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(128,176,255,0.8)"/></svg></div>
          <div class="card-corner br"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(128,176,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(128,176,255,0.8)"/></svg></div>
          <span class="card-badge badge-new">✦ NEW</span>
          <div class="card-art"><span class="card-art-emoji">🌙</span></div>
          <div class="card-divider-line"></div>
          <div class="card-title-band card-sable"><span class="card-name">Sable Lunaris</span><span class="card-alias">A Cantora da Lua Negra</span></div>
          <div class="card-foil"></div>
        </div>
      </div>
      <div class="tarot-back">
        <div class="card-back-face" style="background:linear-gradient(170deg,#000815 0%,#001535 35%,#000815 70%,#000410 100%)">
          <div class="back-outer-border" style="border-color:rgba(30,80,200,.6)"></div>
          <div class="back-inner-border" style="border-color:rgba(100,160,255,.3)"></div>
          <div class="back-content">
            <div class="back-talent-emoji" style="background:rgba(0,30,80,.4);border-color:rgba(30,80,200,.5)">🌙</div>
            <div class="back-name" style="color:#80b0ff">Sable Lunaris</div>
            <div class="back-alias">A Cantora da Lua Negra</div>
            <div class="back-divider"></div>
            <div class="back-desc">Streams de visual novel comoventes que fazem o público chorar e aplaudir. Voz que ecoa entre os mundos.</div>
            <div class="back-tags"><span class="back-tag">Karaoke</span><span class="back-tag">Visual Novel</span><span class="back-tag">Cute</span><span class="back-tag">Story</span></div>
            <div class="back-socials"><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-youtube"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitch"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitter"></i></a></div>
            <div class="back-subs">156K · Out 2024</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- THORN EVERBLOOM — V -->
  <div class="tarot-wrap reveal card-thorn" id="card-thorn" data-filter="hiatus">
    <div class="tarot-inner">
      <div class="tarot-front">
        <div class="card-face card-thorn">
          <div class="card-numeral">✦ V ✦</div>
          <div class="card-corner tl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(112,192,64,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(112,192,64,0.8)"/></svg></div>
          <div class="card-corner tr"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(112,192,64,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(112,192,64,0.8)"/></svg></div>
          <div class="card-corner bl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(112,192,64,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(112,192,64,0.8)"/></svg></div>
          <div class="card-corner br"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(112,192,64,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(112,192,64,0.8)"/></svg></div>
          <span class="card-badge badge-hiatus">◌ HIATO</span>
          <div class="card-art"><span class="card-art-emoji">🌹</span></div>
          <div class="card-divider-line"></div>
          <div class="card-title-band card-thorn"><span class="card-name">Thorn Everbloom</span><span class="card-alias">A Jardineira do Caos</span></div>
          <div class="card-foil"></div>
        </div>
      </div>
      <div class="tarot-back">
        <div class="card-back-face" style="background:linear-gradient(170deg,#010a00 0%,#0a2000 35%,#010a00 70%,#000500 100%)">
          <div class="back-outer-border" style="border-color:rgba(40,120,0,.6)"></div>
          <div class="back-inner-border" style="border-color:rgba(80,180,0,.3)"></div>
          <div class="back-content">
            <div class="back-talent-emoji" style="background:rgba(10,30,0,.4);border-color:rgba(40,120,0,.5)">🌹</div>
            <div class="back-name" style="color:#70c040">Thorn Everbloom</div>
            <div class="back-alias">A Jardineira do Caos</div>
            <div class="back-divider"></div>
            <div class="back-desc">Cultiva rosas negras e ervas impossíveis. Atualmente em hiato por uma "maldição sazonal" misteriosa.</div>
            <div class="back-tags"><span class="back-tag">Cozy</span><span class="back-tag">Nature</span><span class="back-tag">Art</span><span class="back-tag">ASMR</span></div>
            <div class="back-socials"><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-youtube"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-tiktok"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitter"></i></a></div>
            <div class="back-subs">89K · Mai 2024</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- VEX MIRRORBORN — VI -->
  <div class="tarot-wrap reveal card-vex" id="card-vex" data-filter="new">
    <div class="tarot-inner">
      <div class="tarot-front">
        <div class="card-face card-vex">
          <div class="card-numeral">✦ VI ✦</div>
          <div class="card-corner tl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(192,144,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(192,144,255,0.8)"/></svg></div>
          <div class="card-corner tr"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(192,144,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(192,144,255,0.8)"/></svg></div>
          <div class="card-corner bl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(192,144,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(192,144,255,0.8)"/></svg></div>
          <div class="card-corner br"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(192,144,255,0.7)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(192,144,255,0.8)"/></svg></div>
          <span class="card-badge badge-new">✦ NEW</span>
          <div class="card-art"><span class="card-art-emoji">🎭</span></div>
          <div class="card-divider-line"></div>
          <div class="card-title-band card-vex"><span class="card-name">Vex Mirrorborn</span><span class="card-alias">O Ator do Lado Sombrio</span></div>
          <div class="card-foil"></div>
        </div>
      </div>
      <div class="tarot-back">
        <div class="card-back-face" style="background:linear-gradient(170deg,#08000f 0%,#180030 35%,#08000f 70%,#040007 100%)">
          <div class="back-outer-border" style="border-color:rgba(100,0,170,.6)"></div>
          <div class="back-inner-border" style="border-color:rgba(160,80,255,.3)"></div>
          <div class="back-content">
            <div class="back-talent-emoji" style="background:rgba(30,0,50,.4);border-color:rgba(100,0,170,.5)">🎭</div>
            <div class="back-name" style="color:#c090ff">Vex Mirrorborn</div>
            <div class="back-alias">O Ator do Lado Sombrio</div>
            <div class="back-divider"></div>
            <div class="back-desc">Um reflexo distorcido que mistura horror psicológico com humor negro. Cada stream é uma peça de teatro sombria.</div>
            <div class="back-tags"><span class="back-tag">Roleplay</span><span class="back-tag">Debate</span><span class="back-tag">Psychology</span><span class="back-tag">Dark Comedy</span></div>
            <div class="back-socials"><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-youtube"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-twitch"></i></a><a href="#" class="back-social-btn" onclick="return false"><i class="fab fa-tiktok"></i></a></div>
            <div class="back-subs">71K · Nov 2024</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- JURAKOTO & JUJU — VII -->
  <div class="tarot-wrap reveal card-duo" id="card-jurajuju" data-filter="duo">
    <div class="tarot-inner">
      <div class="tarot-front">
        <div class="card-face card-duo">
          <div class="card-numeral">✦ VII ✦</div>
          <div class="card-corner tl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(212,175,55,0.8)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(212,175,55,0.9)"/></svg></div>
          <div class="card-corner tr"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(212,175,55,0.8)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(212,175,55,0.9)"/></svg></div>
          <div class="card-corner bl"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(212,175,55,0.8)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(212,175,55,0.9)"/></svg></div>
          <div class="card-corner br"><svg viewBox="0 0 24 24" fill="none"><path d="M2 2 L10 2 Q12 2 12 4 L12 6 M2 2 L2 10 Q2 12 4 12 L6 12" stroke="rgba(212,175,55,0.8)" stroke-width="1.2" stroke-linecap="round"/><circle cx="4" cy="4" r="1" fill="rgba(212,175,55,0.9)"/></svg></div>
          <span class="card-badge" style="background:rgba(212,175,55,.8);color:#000;font-size:.45rem">⚭ DUO</span>
          <div class="duo-front-art"><span>🧬</span><div style="width:1px;height:60px;background:linear-gradient(to bottom,transparent,rgba(212,175,55,.6),transparent)"></div><span>🧬</span></div>
          <div class="card-divider-line"></div>
          <div class="card-title-band card-duo"><span class="card-name">Jurakoto &amp; Juju</span><span class="card-alias">Os Experimentos do Além-Espelho</span></div>
          <div class="card-foil"></div>
        </div>
      </div>
      <div class="tarot-back">
        <div class="card-back-face" style="background:linear-gradient(90deg,#0d0020 50%,#3d0010 50%)">
          <div class="back-outer-border" style="border-color:rgba(180,80,180,.6)"></div>
          <div class="back-inner-border" style="border-color:rgba(212,175,55,.4)"></div>
          <div class="duo-back-content">
            <div class="duo-side"><span class="duo-side-emoji">🧬</span><span class="duo-side-name" style="color:#bf7fff">Jurakoto</span><div style="font-size:.5rem;color:rgba(245,230,200,.5);font-style:italic;text-align:center;font-family:'Crimson Text',serif">Freq. Alpha</div></div>
            <div class="duo-divider-v"></div>
            <div class="duo-side"><span class="duo-side-emoji">🧬</span><span class="duo-side-name" style="color:#e87878">Juju</span><div style="font-size:.5rem;color:rgba(245,230,200,.5);font-style:italic;text-align:center;font-family:'Crimson Text',serif">Freq. Beta</div></div>
          </div>
          <div style="position:absolute;bottom:14px;left:0;right:0;text-align:center;z-index:10;padding:0 10px">
            <div style="font-family:'Cinzel',serif;font-size:.55rem;color:var(--gold);letter-spacing:.1em">IRMÃS DO ALÉM-ESPELHO</div>
            <div style="font-family:'Crimson Text',serif;font-style:italic;font-size:.55rem;color:rgba(245,230,200,.5);margin-top:2px">Duo · Dark Sci-Fi · Gen 1</div>
          </div>
        </div>
      </div>
    </div>
  </div>

</div>

<!-- MODAL -->
<div class="modal-overlay" id="vtuberModal" onclick="handleModalClick(event)">
  <div class="modal-box" id="modalBox">
    <button class="modal-close" onclick="closeModalDirect()">✕ FECHAR</button>
    <div class="modal-hero">
      <div class="modal-hero-bg" id="modalHeroBg"></div>
      <div class="modal-hero-emoji" id="modalHeroEmoji"></div>
    </div>
    <div class="modal-body">
      <div class="modal-numeral" id="modalNumeral"></div>
      <h2 class="modal-name" id="modalName"></h2>
      <div class="modal-alias" id="modalAlias"></div>
      <div class="modal-divider"></div>
      <p class="modal-desc" id="modalDesc"></p>
      <div class="modal-stats" id="modalStats"></div>
      <div class="modal-tags" id="modalTags"></div>
      <div class="modal-socials" id="modalSocials"></div>
    </div>
  </div>
</div>

<script>
const vtubers={mora:{numeral:'ARCANA I',name:'Mora Nightshade',alias:'A Rainha Sem Cora\u00e7\u00e3o',emoji:'\ud83d\udc30',color:'#8b0000',ac:'#e87878',desc:'Emerge do Jardim da Rosa Negra com uma maldi\u00e7\u00e3o de flores murchas. Mescla terror genu\u00edno com humor autodepreciativo e ASMR sussurrado que faz o sangue gelar.',tags:['RPG','Horror','ASMR','Dark Fantasy','Survival Horror'],subs:'487K',debut:'Jan 2024',status:'Live',socials:[{i:'fa-youtube',l:'YouTube',u:'#'},{i:'fa-twitch',l:'Twitch',u:'#'},{i:'fa-twitter',l:'Twitter',u:'#'}]},hex:{numeral:'ARCANA II',name:'Hex Dollmaker',alias:'A Costureira dos Sonhos',emoji:'\ud83e\udd87',color:'#4a0e78',ac:'#bf7fff',desc:'Costura fragmentos de sonhos roubados em bonecas de pano, transformando suas streams de Minecraft em teatro g\u00f3tico que hipnotiza.',tags:['Creative','Minecraft','Lore','Art Streams','Cozy Horror'],subs:'203K',debut:'Ago 2024',status:'New',socials:[{i:'fa-youtube',l:'YouTube',u:'#'},{i:'fa-twitch',l:'Twitch',u:'#'},{i:'fa-tiktok',l:'TikTok',u:'#'}]},carver:{numeral:'ARCANA III',name:'Carver Grimwick',alias:'O Escultor de Pesadelos',emoji:'\ud83d\udd77\ufe0f',color:'#640050',ac:'#e06ad0',desc:'Sess\u00f5es ca\u00f3ticas de FPS com humor absurdo profundo e trabalho paralelo como produtor musical. O caos tem m\u00e9todo.',tags:['FPS','Chaotic','Musician','Competitive','Comedy'],subs:'321K',debut:'Mar 2024',status:'Live',socials:[{i:'fa-youtube',l:'YouTube',u:'#'},{i:'fa-twitch',l:'Twitch',u:'#'},{i:'fa-tiktok',l:'TikTok',u:'#'}]},sable:{numeral:'ARCANA IV',name:'Sable Lunaris',alias:'A Cantora da Lua Negra',emoji:'\ud83c\udf19',color:'#001e3c',ac:'#80b0ff',desc:'Streams de visual novel que fazem o p\u00fablico chorar e aplaudir simultaneamente. Uma voz que ecoa entre mundos.',tags:['Karaoke','Visual Novel','Cute','Cottagecore Dark','Story'],subs:'156K',debut:'Out 2024',status:'New',socials:[{i:'fa-youtube',l:'YouTube',u:'#'},{i:'fa-twitch',l:'Twitch',u:'#'},{i:'fa-twitter',l:'Twitter',u:'#'}]},thorn:{numeral:'ARCANA V',name:'Thorn Everbloom',alias:'A Jardineira do Caos',emoji:'\ud83c\udf39',color:'#143c00',ac:'#70c040',desc:'Cultiva rosas negras e ervas imposs\u00edveis. Atualmente em hiato devido a uma misteriosa "maldi\u00e7\u00e3o sazonal" que ningu\u00e9m consegue explicar.',tags:['Cozy','Nature','Art','Botanical ASMR','Calm'],subs:'89K',debut:'Mai 2024',status:'Hiato',socials:[{i:'fa-youtube',l:'YouTube',u:'#'},{i:'fa-tiktok',l:'TikTok',u:'#'},{i:'fa-twitter',l:'Twitter',u:'#'}]},vex:{numeral:'ARCANA VI',name:'Vex Mirrorborn',alias:'O Ator do Lado Sombrio',emoji:'\ud83c\udfad',color:'#320050',ac:'#c090ff',desc:'Um reflexo distorcido que mistura horror psicol\u00f3gico com humor negro. Cada stream \u00e9 uma pe\u00e7a de teatro sombria \u00fanica.',tags:['Roleplay','Debate','IRL','Psychology','Dark Comedy'],subs:'71K',debut:'Nov 2024',status:'New',socials:[{i:'fa-youtube',l:'YouTube',u:'#'},{i:'fa-twitch',l:'Twitch',u:'#'},{i:'fa-tiktok',l:'TikTok',u:'#'}]},jurajuju:{numeral:'ARCANA VII \u00b7 DUO',name:'Jurakoto & Juju',alias:'Os Experimentos do Al\u00e9m-Espelho',emoji:'\ud83e\uddec',color:'#4a0e78',ac:'#d4af37',desc:'Duas irm\u00e3s trazidas do mundo real por um laborat\u00f3rio rogue, ligadas por uma frequ\u00eancia misteriosa. Juntas navegam entre dimens\u00f5es, ci\u00eancia sombria e la\u00e7os que resistem a qualquer experimento.',tags:['Duo','Dark Sci-Fi','Sisters','Deep Lore','Gameplay','Collabs'],subs:'\u2014',debut:'Gen 1 \u00b7 TCB',status:'Duo',socials:[{i:'fa-youtube',l:'YouTube',u:'#'},{i:'fa-tiktok',l:'TikTok',u:'https://www.tiktok.com/@jurakoto'}]}};

function openModal(id){
  const v=vtubers[id];if(!v)return;
  document.getElementById('modalNumeral').textContent=v.numeral;
  document.getElementById('modalName').textContent=v.name;
  document.getElementById('modalAlias').textContent=v.alias;
  document.getElementById('modalHeroEmoji').textContent=v.emoji;
  document.getElementById('modalDesc').textContent=v.desc;
  document.getElementById('modalHeroBg').style.background='linear-gradient(135deg,'+v.color+' 0%,rgba(10,0,20,.8) 100%)';
  document.getElementById('modalStats').innerHTML='<div class="modal-stat"><span class="modal-stat-val">'+v.subs+'</span><span class="modal-stat-label">Inscritos</span></div><div class="modal-stat"><span class="modal-stat-val">'+v.debut+'</span><span class="modal-stat-label">Estreia</span></div><div class="modal-stat"><span class="modal-stat-val">'+v.status+'</span><span class="modal-stat-label">Status</span></div>';
  document.getElementById('modalTags').innerHTML=v.tags.map(t=>'<span class="modal-tag" style="border-color:'+v.ac+'40;color:'+v.ac+'aa">'+t+'</span>').join('');
  document.getElementById('modalSocials').innerHTML=v.socials.map(s=>'<a href="'+s.u+'" target="_blank" class="modal-social" style="border-color:'+v.ac+'40;color:'+v.ac+'aa"><i class="fab '+s.i+'"></i> '+s.l+'</a>').join('');
  document.getElementById('vtuberModal').classList.add('active');
  document.body.style.overflow='hidden';
}
function closeModalDirect(){document.getElementById('vtuberModal').classList.remove('active');document.body.style.overflow='';}
function handleModalClick(e){if(e.target===document.getElementById('vtuberModal'))closeModalDirect();}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModalDirect();});

function filterCards(tag,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tarot-wrap').forEach(card=>{
    card.style.display=(tag==='all'||card.dataset.filter===tag)?'':'none';
  });
}

// Flip ao clicar
document.querySelectorAll('.tarot-wrap').forEach(card=>{
  card.addEventListener('click',function(e){
    if(e.target.closest('a'))return;
    this.classList.toggle('flipped');
  });
});

// Foil holografico
document.querySelectorAll('.tarot-wrap').forEach(wrap=>{
  const foil=wrap.querySelector('.card-foil');
  if(!foil)return;
  wrap.addEventListener('mousemove',e=>{
    const r=wrap.getBoundingClientRect();
    foil.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');
    foil.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
  });
});

// Click no card para abrir modal (duplo clique ou botao especial)
document.querySelectorAll('.tarot-wrap').forEach(wrap=>{
  wrap.addEventListener('dblclick',function(){
    const id=this.id.replace('card-','');
    closeModalDirect();
    setTimeout(()=>openModal(id),50);
  });
});

// Reveal
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});},{threshold:.1});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i*.08)+'s';obs.observe(el);});

window.addEventListener('scroll',()=>{document.querySelector('.nav').style.background=window.scrollY>40?'rgba(10,0,16,.99)':'rgba(10,0,16,.96)';});
</script>
</body>
</html>`)
})


export default app
