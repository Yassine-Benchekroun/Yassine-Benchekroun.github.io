/* Live neural network for the hero.
   Layered nodes, forward-pass signals, cursor-reactive, click to fire.
   Pauses when off-screen, when the tab is hidden, or when the visitor
   pauses motion; draws a single still frame under reduced motion. */
(function () {
    'use strict';

    const canvas = document.querySelector('.hero-net');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const hero = canvas.closest('.hero');
    const rootEl = document.documentElement;
    const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

    const TAU = Math.PI * 2;
    const rand = (a, b) => a + Math.random() * (b - a);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    let W = 0, H = 0, dpr = 1, compact = false;
    let layers = [], edges = [], pulses = [], ripples = [];
    let colors = null, sprites = {};
    let running = false, onScreen = true, paused = false, raf = 0, lastT = 0, nextAuto = 0;
    const mouse = { x: -1e4, y: -1e4, inside: false };

    // ---------- colours (from CSS custom properties, so themes just work) ----------
    const rgb = (name) => getComputedStyle(rootEl).getPropertyValue(name).trim() || '120,150,255';
    const makeSprite = (c, size) => {
        const s = document.createElement('canvas');
        s.width = s.height = size;
        const g = s.getContext('2d');
        const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        grad.addColorStop(0, `rgba(${c},0.95)`);
        grad.addColorStop(0.25, `rgba(${c},0.45)`);
        grad.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        return s;
    };
    const readColors = () => {
        colors = {
            node: rgb('--net-node'),
            signal: rgb('--net-signal'),
            label: rgb('--net-label'),
            core: rgb('--net-core')
        };
        sprites = { node: makeSprite(colors.node, 64), signal: makeSprite(colors.signal, 64) };
    };

    // ---------- labels for the output layer (localised) ----------
    const labelSets = {
        en: ['Machine learning', 'Full-stack', 'Security'],
        fr: ['Machine learning', 'Full-stack', 'Sécurité']
    };
    const outLabels = () => labelSets[rootEl.lang] || labelSets.en;

    // ---------- build ----------
    const build = () => {
        const r = hero.getBoundingClientRect();
        W = Math.max(1, Math.round(r.width));
        H = Math.max(1, Math.round(r.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        compact = W < 860;
        const sizes = compact ? [3, 5, 6, 5, 3] : [4, 7, 9, 9, 7, 3];
        const maxN = Math.max(...sizes);
        const showLabels = !compact && W > 1000;
        const x0 = compact ? W * 0.1 : W * 0.5;
        const x1 = compact ? W * 0.9 : W * (showLabels ? 0.84 : 0.92);
        let top = H * 0.12, bottom = H * 0.78;
        if (compact) {
            // the band reserved above the hero text (see --net-band in CSS)
            const band = parseFloat(getComputedStyle(hero).getPropertyValue('--net-band')) || 280;
            const headH = parseFloat(getComputedStyle(hero).paddingTop) || 68;
            top = headH + 16;
            bottom = headH + band - 24;
        }
        const cy = (top + bottom) / 2;

        layers = sizes.map((n, li) => {
            const x = x0 + ((x1 - x0) * li) / (sizes.length - 1);
            const span = (bottom - top) * (0.4 + (0.6 * n) / maxN);
            return Array.from({ length: n }, (_, i) => ({
                bx: x + rand(-10, 10),
                by: cy - span / 2 + (n === 1 ? span / 2 : (span * i) / (n - 1)) + rand(-8, 8),
                x: 0, y: 0, ox: 0, oy: 0,
                act: 0, hover: 0, lastFire: -1e4,
                phase: rand(0, TAU), amp: rand(2, 5),
                layer: li, index: i, out: [],
                label: showLabels && li === sizes.length - 1 ? i : -1
            }));
        });

        edges = [];
        for (let li = 0; li < layers.length - 1; li++) {
            layers[li].forEach((a) => {
                layers[li + 1].forEach((b) => {
                    const w = rand(-1, 1);
                    if (Math.abs(w) < 0.12) return; // prune a few, like a real sparse net
                    const e = { a, b, w, glow: 0 };
                    edges.push(e);
                    a.out.push(e);
                });
                a.out.sort((p, q) => q.w - p.w);
            });
        }
        pulses = [];
        ripples = [];
        layers.flat().forEach((n) => { n.x = n.bx; n.y = n.by; });
    };

    // ---------- signals ----------
    const fire = (node, strength, now) => {
        if (now - node.lastFire < 380) return;
        node.lastFire = now;
        node.act = 1;
        if (!node.out.length) return;
        const k = compact ? 2 : 3;
        // strongest positive weights, plus one random exploratory edge
        const chosen = node.out.slice(0, k);
        const extra = node.out[(Math.random() * node.out.length) | 0];
        if (extra && !chosen.includes(extra)) chosen.push(extra);
        chosen.forEach((e) => {
            if (pulses.length > 160) return;
            pulses.push({ e, t: 0, dur: rand(520, 820), s: strength * (0.55 + 0.45 * Math.abs(e.w)) });
        });
    };

    const autoPass = (now) => {
        const inputs = layers[0];
        const count = compact ? 1 : 2;
        for (let i = 0; i < count; i++) fire(inputs[(Math.random() * inputs.length) | 0], 1, now);
    };

    // ---------- update ----------
    const update = (dt, now) => {
        const R = compact ? 110 : 160;
        const all = layers.flat();

        all.forEach((n) => {
            // idle drift
            const fx = Math.sin(now * 0.0006 + n.phase) * n.amp;
            const fy = Math.cos(now * 0.0005 + n.phase * 1.3) * n.amp;
            // cursor attraction (springy)
            let tx = 0, ty = 0, h = 0;
            if (mouse.inside) {
                const dx = mouse.x - n.bx, dy = mouse.y - n.by;
                const d = Math.hypot(dx, dy);
                if (d < R) {
                    h = 1 - d / R;
                    tx = dx * 0.14 * h;
                    ty = dy * 0.14 * h;
                    if (h > 0.72) fire(n, 0.9, now);
                }
            }
            n.ox += (tx - n.ox) * Math.min(1, dt * 0.012);
            n.oy += (ty - n.oy) * Math.min(1, dt * 0.012);
            n.hover += (h - n.hover) * Math.min(1, dt * 0.01);
            n.x = n.bx + fx + n.ox;
            n.y = n.by + fy + n.oy;
            n.act *= Math.exp(-dt / 650);
        });

        for (let i = pulses.length - 1; i >= 0; i--) {
            const p = pulses[i];
            p.t += dt / p.dur;
            p.e.glow = Math.max(p.e.glow, 1 - Math.abs(p.t - 0.5) * 2);
            if (p.t >= 1) {
                const b = p.e.b;
                b.act = clamp(b.act + 0.55 * p.s + 0.2, 0, 1);
                if (b.act > 0.5) fire(b, p.s * 0.92, now);
                pulses.splice(i, 1);
            }
        }
        edges.forEach((e) => { e.glow *= Math.exp(-dt / 260); });

        for (let i = ripples.length - 1; i >= 0; i--) {
            ripples[i].t += dt / 900;
            if (ripples[i].t >= 1) ripples.splice(i, 1);
        }

        if (now >= nextAuto) {
            autoPass(now);
            nextAuto = now + rand(1100, 1900);
        }
    };

    // ---------- draw ----------
    const draw = () => {
        ctx.clearRect(0, 0, W, H);
        const c = colors;

        // edges
        ctx.lineCap = 'round';
        edges.forEach((e) => {
            const h = Math.max(e.a.hover, e.b.hover);
            const alpha = 0.05 + 0.05 * Math.abs(e.w) + 0.32 * h + 0.45 * e.glow;
            ctx.strokeStyle = `rgba(${c.node},${Math.min(alpha, 0.85)})`;
            ctx.lineWidth = 0.6 + 0.7 * Math.abs(e.w) + e.glow * 0.8;
            ctx.beginPath();
            ctx.moveTo(e.a.x, e.a.y);
            ctx.lineTo(e.b.x, e.b.y);
            ctx.stroke();
        });

        // ripples
        ripples.forEach((r) => {
            const t = r.t;
            ctx.strokeStyle = `rgba(${c.signal},${0.5 * (1 - t)})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(r.x, r.y, 8 + t * 90, 0, TAU);
            ctx.stroke();
        });

        // pulses with a short trail
        pulses.forEach((p) => {
            const { a, b } = p.e;
            const t = easeInOut(clamp(p.t, 0, 1));
            for (let k = 3; k >= 0; k--) {
                const tt = Math.max(0, t - k * 0.035);
                const x = a.x + (b.x - a.x) * tt;
                const y = a.y + (b.y - a.y) * tt;
                if (k === 0) {
                    const s = 22 + 10 * p.s;
                    ctx.globalAlpha = 0.9;
                    ctx.drawImage(sprites.signal, x - s / 2, y - s / 2, s, s);
                    ctx.globalAlpha = 1;
                    ctx.fillStyle = `rgba(${c.core},0.95)`;
                    ctx.beginPath();
                    ctx.arc(x, y, 1.8, 0, TAU);
                    ctx.fill();
                } else {
                    ctx.fillStyle = `rgba(${c.signal},${0.35 - k * 0.08})`;
                    ctx.beginPath();
                    ctx.arc(x, y, 1.6 - k * 0.3, 0, TAU);
                    ctx.fill();
                }
            }
        });

        // nodes
        const labels = outLabels();
        layers.forEach((layer) => {
            layer.forEach((n) => {
                const e = Math.max(n.act, n.hover * 0.85);
                const gs = 26 + 34 * e;
                ctx.globalAlpha = 0.12 + 0.75 * e;
                ctx.drawImage(sprites.node, n.x - gs / 2, n.y - gs / 2, gs, gs);
                ctx.globalAlpha = 1;

                ctx.fillStyle = `rgba(${c.node},${0.35 + 0.65 * e})`;
                ctx.beginPath();
                ctx.arc(n.x, n.y, 2.8 + 1.8 * e, 0, TAU);
                ctx.fill();
                if (e > 0.25) {
                    ctx.fillStyle = `rgba(${c.core},${e})`;
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, 1.4 + e, 0, TAU);
                    ctx.fill();
                }
                ctx.strokeStyle = `rgba(${c.node},${0.25 + 0.4 * e})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(n.x, n.y, 6 + 3 * e, 0, TAU);
                ctx.stroke();

                if (n.label >= 0 && labels[n.label]) {
                    ctx.font = '500 13px "Hanken Grotesk", system-ui, sans-serif';
                    ctx.textBaseline = 'middle';
                    ctx.fillStyle = `rgba(${e > 0.3 ? c.core : c.label},${0.6 + 0.4 * e})`;
                    ctx.fillText(labels[n.label], n.x + 16, n.y);
                }
            });
        });
    };

    // ---------- loop ----------
    const frame = (now) => {
        if (!running) return;
        const dt = Math.min(48, now - (lastT || now));
        lastT = now;
        update(dt, now);
        draw();
        raf = requestAnimationFrame(frame);
    };

    const shouldRun = () => onScreen && !paused && !document.hidden && !reduceMQ.matches;

    const sync = () => {
        if (shouldRun()) {
            if (!running) {
                running = true;
                lastT = 0;
                raf = requestAnimationFrame(frame);
            }
        } else {
            running = false;
            cancelAnimationFrame(raf);
            if (reduceMQ.matches || paused) stillFrame();
        }
    };

    // A composed still frame: a forward pass frozen mid-flight
    const stillFrame = () => {
        if (!layers.length) return;
        const now = performance.now();
        layers.flat().forEach((n) => { n.x = n.bx; n.y = n.by; });
        if (!pulses.length) {
            layers.forEach((layer, li) => {
                layer.forEach((n, i) => { n.act = (i + li) % 3 === 0 ? 0.8 : 0.08; });
            });
            edges.forEach((e, i) => {
                if (i % 7 === 0) pulses.push({ e, t: 0.3 + (i % 5) * 0.1, dur: 1, s: 0.8 });
            });
            draw();
            pulses = [];
        } else {
            draw();
        }
        nextAuto = now;
    };

    // ---------- events ----------
    const toLocal = (ev) => {
        const r = canvas.getBoundingClientRect();
        return { x: ev.clientX - r.left, y: ev.clientY - r.top, inside: ev.clientY >= r.top && ev.clientY <= r.bottom };
    };
    hero.addEventListener('pointermove', (ev) => {
        if (ev.pointerType === 'touch') return;
        const p = toLocal(ev);
        mouse.x = p.x;
        mouse.y = p.y;
        mouse.inside = p.inside;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.inside = false; });
    hero.addEventListener('click', (ev) => {
        if (ev.target.closest('a, button')) return;
        if (!running) return;
        const p = toLocal(ev);
        let best = null, bd = Infinity;
        layers.flat().forEach((n) => {
            const d = Math.hypot(n.x - p.x, n.y - p.y);
            if (d < bd) { bd = d; best = n; }
        });
        ripples.push({ x: p.x, y: p.y, t: 0 });
        if (best && bd < 220) {
            best.lastFire = -1e4;
            fire(best, 1, performance.now());
        } else {
            autoPass(performance.now());
        }
    });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries[0].isIntersecting;
            sync();
        }, { threshold: 0.02 }).observe(hero);
    }
    document.addEventListener('visibilitychange', sync);
    if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', sync);

    let resizeTimer = 0;
    const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            build();
            if (!running) stillFrame();
        }, 120);
    };
    if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(hero);
    else window.addEventListener('resize', onResize);

    // theme / language changes from main.js
    document.addEventListener('portfolio:theme', () => {
        readColors();
        if (!running) stillFrame();
    });
    document.addEventListener('portfolio:lang', () => { if (!running) stillFrame(); });
    document.addEventListener('portfolio:motion', (e) => {
        paused = !!(e.detail && e.detail.paused);
        sync();
    });

    // ---------- start ----------
    readColors();
    build();
    paused = rootEl.classList.contains('motion-paused');
    // wait for the web font so canvas labels render in Hanken Grotesk
    const start = () => { stillFrame(); sync(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
    else start();
})();
