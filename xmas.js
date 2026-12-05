/* UpLogic Christmas 2026 Overlay (Lights + Santa Hat on Logo + Soft Snowfall)
   Zero dependencies, pointer-events:none, respects prefers-reduced-motion.
   To remove after the holidays: delete or clear this file. */
(function () {
  'use strict';
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.getElementById('uplogic-xmas-style')) return;

    /* 1. Inject minimal CSS for garland lights + Santa hat */
    var style = document.createElement('style');
    style.id = 'uplogic-xmas-style';
    style.textContent = [
      '.ul-xmas-lights{position:fixed;top:0;left:0;width:100%;height:26px;pointer-events:none;z-index:99991;display:flex;justify-content:space-around;align-items:flex-start;overflow:hidden;border-top:2px solid rgba(30,41,59,0.55);}',
      '.ul-xmas-bulb{position:relative;width:10px;height:14px;border-radius:50% 50% 50% 50% / 40% 40% 60% 60%;margin-top:2px;animation:ulTwinkle 2.4s ease-in-out infinite alternate;}',
      '.ul-xmas-bulb::before{content:"";position:absolute;top:-4px;left:2px;width:6px;height:5px;background:#334155;border-radius:2px 2px 0 0;}',
      '@keyframes ulTwinkle{0%{opacity:0.45;transform:scale(0.92);}100%{opacity:1;transform:scale(1.06);}}',
      '.logo{position:relative !important;}',
      '.ul-santa-hat{position:absolute;top:-11px;left:-10px;width:34px;height:34px;pointer-events:none;transform:rotate(-18deg);filter:drop-shadow(0 2px 3px rgba(0,0,0,0.22));z-index:5;}',
      '@media(max-width:640px){.ul-santa-hat{width:28px;height:28px;top:-9px;left:-8px;}}'
    ].join('');
    document.head.appendChild(style);

    /* 2. Top Garland Lights (24 desktop / 12 mobile) */
    var isMobile = window.innerWidth < 768;
    var lights = document.createElement('div');
    lights.className = 'ul-xmas-lights';
    lights.setAttribute('aria-hidden', 'true');
    var palette = [
      ['#ef4444', 'rgba(239,68,68,0.65)'],
      ['#f59e0b', 'rgba(245,158,11,0.65)'],
      ['#22c55e', 'rgba(34,197,94,0.65)'],
      ['#3b82f6', 'rgba(59,130,246,0.65)']
    ];
    var bulbCount = isMobile ? 12 : 24;
    for (var b = 0; b < bulbCount; b++) {
      var bulb = document.createElement('span');
      var col = palette[b % palette.length];
      bulb.className = 'ul-xmas-bulb';
      bulb.style.background = col[0];
      bulb.style.boxShadow = '0 2px 10px ' + col[1];
      bulb.style.animationDelay = ((b % 6) * 0.35).toFixed(2) + 's';
      lights.appendChild(bulb);
    }
    document.body.appendChild(lights);

    /* 3. Santa Hat SVG perched on top-left of Drive On logo */
    var logo = document.querySelector('header .logo');
    if (logo && !logo.querySelector('.ul-santa-hat')) {
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 64 64');
      svg.setAttribute('class', 'ul-santa-hat');
      svg.setAttribute('aria-hidden', 'true');

      var p1 = document.createElementNS(ns, 'path');
      p1.setAttribute('d', 'M10 44 C14 20, 32 10, 52 22 C44 26, 40 34, 42 44 Z');
      p1.setAttribute('fill', '#d6322b');
      svg.appendChild(p1);

      var brim = document.createElementNS(ns, 'rect');
      brim.setAttribute('x', '6');
      brim.setAttribute('y', '41');
      brim.setAttribute('width', '40');
      brim.setAttribute('height', '10');
      brim.setAttribute('rx', '5');
      brim.setAttribute('fill', '#ffffff');
      brim.setAttribute('stroke', '#e2e8f0');
      brim.setAttribute('stroke-width', '1.5');
      svg.appendChild(brim);

      var pom = document.createElementNS(ns, 'circle');
      pom.setAttribute('cx', '53');
      pom.setAttribute('cy', '24');
      pom.setAttribute('r', '6');
      pom.setAttribute('fill', '#ffffff');
      pom.setAttribute('stroke', '#e2e8f0');
      pom.setAttribute('stroke-width', '1.5');
      svg.appendChild(pom);

      logo.appendChild(svg);
    }

    /* 4. Ultra-lightweight Soft Snowfall Canvas */
    var canvas = document.createElement('canvas');
    canvas.id = 'uplogic-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:99990;';
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 0, H = 0, flakes = [];
    var COUNT = isMobile ? 35 : 65;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (var i = 0; i < COUNT; i++) {
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.8 + Math.random() * 3.0,
        vy: 0.45 + Math.random() * 1.05,
        vx: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        amp: 0.25 + Math.random() * 0.65,
        alpha: 0.45 + Math.random() * 0.4
      });
    }

    function draw() {
      if (document.hidden) {
        requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.phase += 0.012;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * f.amp;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        if (f.x > W + 6) f.x = -6;
        if (f.x < -6) f.x = W + 6;

        ctx.beginPath();
        var grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        grad.addColorStop(0, 'rgba(255,255,255,' + f.alpha.toFixed(2) + ')');
        grad.addColorStop(0.55, 'rgba(186,216,250,' + (f.alpha * 0.72).toFixed(2) + ')');
        grad.addColorStop(1, 'rgba(186,216,250,0)');
        ctx.fillStyle = grad;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  } catch (e) {}
})();
