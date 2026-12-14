/* Page motion: scroll reveals, count-up stats, timeline draw,
   project tilt + sheen, cursor glow, sliding nav indicator,
   and one global pause control for everything that loops.
   Nothing here runs under prefers-reduced-motion. */
(function () {
    'use strict';

    const root = document.documentElement;
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    // ---------- pause / play all looping motion ----------
    const pauseBtn = $('#motionToggle');
    const setPaused = (p, persist) => {
        root.classList.toggle('motion-paused', p);
        if (pauseBtn) {
            pauseBtn.setAttribute('aria-pressed', String(p));
            const tr = window.portfolioT || ((k) => k);
            pauseBtn.setAttribute('aria-label', p ? tr('a11y_play_motion') : tr('a11y_pause_motion'));
        }
        if (persist) { try { sessionStorage.setItem('motionPaused', p ? '1' : '0'); } catch (e) { } }
        document.dispatchEvent(new CustomEvent('portfolio:motion', { detail: { paused: p } }));
    };
    if (pauseBtn) {
        if (reduce) pauseBtn.hidden = true;
        pauseBtn.addEventListener('click', () => setPaused(!root.classList.contains('motion-paused'), true));
        document.addEventListener('portfolio:lang', () => setPaused(root.classList.contains('motion-paused'), false));
        setPaused(root.classList.contains('motion-paused'), false);
    }

    if (reduce || !('IntersectionObserver' in window)) {
        $$('[data-reveal], [data-reveal-group]').forEach((el) => el.classList.add('in'));
        return;
    }

    // ---------- scroll reveals ----------
    const indexChildren = (group) => {
        Array.from(group.children).forEach((child, i) => child.style.setProperty('--i', Math.min(i, 10)));
    };
    const revealIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
            if (!en.isIntersecting) return;
            const el = en.target;
            if (el.hasAttribute('data-reveal-group')) indexChildren(el);
            el.classList.add('in');
            revealIO.unobserve(el);
            if (el.matches('.facts')) countUp(el);
        });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    $$('[data-reveal], [data-reveal-group]').forEach((el) => revealIO.observe(el));

    // ---------- count-up numbers ----------
    const countUp = (facts) => {
        $$('dd[data-count]', facts).forEach((dd, k) => {
            const target = parseInt(dd.getAttribute('data-count'), 10) || 0;
            const suffix = dd.getAttribute('data-suffix') || '';
            const dur = 900 + k * 150;
            const t0 = performance.now();
            const step = (now) => {
                const p = Math.min(1, (now - t0) / dur);
                dd.textContent = Math.round(target * easeOutCubic(p)) + (p === 1 ? suffix : '');
                if (p < 1) requestAnimationFrame(step);
            };
            dd.textContent = '0';
            requestAnimationFrame(step);
        });
    };

    // ---------- timeline draws itself as you scroll ----------
    const timeline = $('.timeline');
    const tlItems = timeline ? $$('.tl-item', timeline) : [];
    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            ticking = false;
            if (!timeline) return;
            const vh = window.innerHeight;
            const r = timeline.getBoundingClientRect();
            const line = vh * 0.62;
            const p = Math.max(0, Math.min(1, (line - r.top) / r.height));
            timeline.style.setProperty('--p', p.toFixed(4));
            tlItems.forEach((it) => {
                it.classList.toggle('passed', it.getBoundingClientRect().top + 14 < line);
            });
        });
    };
    if (timeline) {
        root.classList.add('tl-live');
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        onScroll();
    }

    if (!finePointer) return;

    // ---------- project media: tilt toward the cursor + moving sheen ----------
    const grid = $('#projectGrid');
    let tiltEl = null, tiltRaf = 0, tx = 0, ty = 0;
    const applyTilt = () => {
        tiltRaf = 0;
        if (!tiltEl) return;
        const r = tiltEl.getBoundingClientRect();
        const px = (tx - r.left) / r.width, py = (ty - r.top) / r.height;
        tiltEl.style.setProperty('--rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
        tiltEl.style.setProperty('--ry', ((px - 0.5) * 9).toFixed(2) + 'deg');
        tiltEl.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        tiltEl.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    };
    if (grid) {
        grid.addEventListener('pointermove', (e) => {
            const card = e.target.closest('.project');
            const media = card && $('.project-media', card);
            if (media !== tiltEl) {
                if (tiltEl) tiltEl.classList.remove('tilting');
                tiltEl = media;
                if (tiltEl) tiltEl.classList.add('tilting');
            }
            tx = e.clientX;
            ty = e.clientY;
            if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
        });
        grid.addEventListener('pointerleave', () => {
            if (tiltEl) tiltEl.classList.remove('tilting');
            tiltEl = null;
        });
    }

    // ---------- cursor glow ----------
    const glow = $('.cursor-glow');
    if (glow) {
        let gx = -1000, gy = -1000, cx = -1000, cy = -1000, gRaf = 0;
        const loop = () => {
            cx += (gx - cx) * 0.16;
            cy += (gy - cy) * 0.16;
            glow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
            gRaf = Math.abs(gx - cx) + Math.abs(gy - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
        };
        window.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            gx = e.clientX;
            gy = e.clientY;
            if (cx < -900) { cx = gx; cy = gy; }
            glow.classList.add('on');
            if (!gRaf) gRaf = requestAnimationFrame(loop);
        }, { passive: true });
        document.addEventListener('pointerleave', () => glow.classList.remove('on'));
        window.addEventListener('blur', () => glow.classList.remove('on'));
    }
})();

/* Sliding nav indicator — runs regardless of motion settings
   (CSS removes the slide transition under reduced motion). */
(function () {
    'use strict';
    const nav = document.getElementById('site-nav');
    const bar = nav && nav.querySelector('.nav-indicator');
    if (!bar) return;
    const place = () => {
        const cur = nav.querySelector('a[aria-current="true"]');
        if (!cur || getComputedStyle(bar).display === 'none') {
            bar.classList.remove('on');
            return;
        }
        const ul = nav.querySelector('ul').getBoundingClientRect();
        const r = cur.getBoundingClientRect();
        bar.style.transform = `translateX(${(r.left - ul.left).toFixed(1)}px) scaleX(${(r.width / 100).toFixed(4)})`;
        bar.classList.add('on');
    };
    new MutationObserver(place).observe(nav, { attributes: true, subtree: true, attributeFilter: ['aria-current'] });
    window.addEventListener('resize', place, { passive: true });
    document.addEventListener('portfolio:lang', () => requestAnimationFrame(place));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
})();
