/* Little Pierre, on the loose.
   The new painter sits around the page, leans toward the cursor from the
   corner badge, and answers a poke with a hop, a spray of ink and a line from
   the shop floor. GSAP drives his idle ticks, the two tickers, the progress
   rule and the extra scroll beats. With reduced motion, or without GSAP, the
   page stays still and a poke still lands its line. */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = root.getAttribute('data-motion') === 'reduce';
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasScroll = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  if (hasScroll) gsap.registerPlugin(ScrollTrigger);

  /* site.js has already decided the motion mode, and it removes .motion when
     ScrollTrigger never arrives */
  var motionOn = hasGsap && hasScroll && !reduce && root.getAttribute('data-motion') === 'full';

  var taps = Array.prototype.slice.call(document.querySelectorAll('[data-pierre]'));
  var buddy = document.querySelector('[data-pierre="buddy"]');
  var say = document.querySelector('[data-pierre-say]');
  var live = document.querySelector('[data-pierre-live]');
  var splatLayer = document.querySelector('[data-pierre-splats]');

  var LINES = [
    'Mind the registration.',
    'One more proof.',
    'That edge has opinions.',
    'The paint is still wet.'
  ];
  var INKS = ['#EDFF45', '#F5F5F5', '#0808F2', '#0505C8', '#FF5AA8', '#6BE3FF', '#F5F5F5'];
  var lineIndex = 0;
  var pokes = 0;
  var sayTimer = 0;

  function artFor(btn) {
    var art = btn.querySelector('img');
    if (!art && btn.classList.contains('pierre__tap') && btn.parentNode) {
      art = btn.parentNode.querySelector('img');
    }
    return art;
  }

  function nextLine() {
    if (pokes % 5 === 0) return 'Clean pull.';
    var line = LINES[lineIndex % LINES.length];
    lineIndex += 1;
    return line;
  }

  function showSay(btn, text) {
    if (!say) return;
    say.textContent = text;
    if (live) {
      live.textContent = '';
      window.setTimeout(function () { live.textContent = text; }, 40);
    }
    window.clearTimeout(sayTimer);

    if (!hasGsap) {
      say.style.left = '50%';
      say.style.top = '4.5rem';
      say.style.transform = 'translateX(-50%)';
      say.style.opacity = '1';
      say.style.visibility = 'visible';
      sayTimer = window.setTimeout(function () {
        say.style.opacity = '0';
        say.style.visibility = 'hidden';
      }, 1700);
      return;
    }

    /* place the bubble above the painter, kept inside the window */
    var r = btn.getBoundingClientRect();
    var w = say.offsetWidth || 200;
    var h = say.offsetHeight || 34;
    var x = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12);
    var y = r.top - h - 12;
    if (y < 64) y = Math.min(window.innerHeight - h - 12, r.bottom + 12);

    gsap.killTweensOf(say);
    gsap.set(say, { x: x, y: y, autoAlpha: 1 });

    if (reduce || !motionOn) {
      sayTimer = window.setTimeout(function () { gsap.set(say, { autoAlpha: 0 }); }, 1700);
      return;
    }

    gsap.fromTo(say,
      { scale: 0.8, y: y + 10 },
      { scale: 1, y: y, duration: 0.28, ease: 'back.out(2.2)', overwrite: 'auto' });
    sayTimer = window.setTimeout(function () {
      gsap.to(say, { autoAlpha: 0, y: y - 8, duration: 0.28, ease: 'power2.in' });
    }, 1650);
  }

  function burst(x, y, count) {
    if (!motionOn || !splatLayer) return;
    for (var i = 0; i < count; i++) {
      var dot = document.createElement('i');
      var size = 5 + Math.random() * 11;
      var angle = Math.random() * Math.PI * 2;
      var dist = 36 + Math.random() * 96;
      dot.style.left = x + 'px';
      dot.style.top = y + 'px';
      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.background = INKS[Math.floor(Math.random() * INKS.length)];
      dot.style.borderRadius = Math.random() > 0.45 ? '50%' : '2px';
      splatLayer.appendChild(dot);
      gsap.fromTo(dot, { scale: 0.3 }, {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 26,
        rotation: Math.random() * 180 - 90,
        scale: 0.8 + Math.random() * 0.7,
        duration: 0.55 + Math.random() * 0.35,
        ease: 'power2.out'
      });
      gsap.to(dot, {
        opacity: 0,
        duration: 0.32,
        delay: 0.42 + Math.random() * 0.2,
        ease: 'power1.in',
        onComplete: (function (node) {
          return function () { if (node.parentNode) node.parentNode.removeChild(node); };
        })(dot)
      });
    }
  }

  function startIdle(btn) {
    if (!motionOn) return;
    var art = artFor(btn);
    if (!art) return;
    var kind = btn.getAttribute('data-pierre');
    if (btn._pierreIdle) { btn._pierreIdle.kill(); btn._pierreIdle = null; }
    var origin = { transformOrigin: '50% 100%', ease: 'sine.inOut', yoyo: true, repeat: -1 };
    if (kind === 'peek') {
      btn._pierreIdle = gsap.to(art, Object.assign({
        rotation: (Math.random() > 0.5 ? 1 : -1) * (1.1 + Math.random() * 0.7),
        duration: 2.1 + Math.random() * 1.3,
        delay: Math.random() * 1.5
      }, origin));
    } else {
      btn._pierreIdle = gsap.to(art, Object.assign({
        y: -(5 + Math.random() * 4),
        rotation: (Math.random() > 0.5 ? 1 : -1) * (1.4 + Math.random() * 1.4),
        duration: 1.9 + Math.random() * 1.3,
        delay: Math.random() * 1.6
      }, origin));
    }
  }

  function poke(btn, event) {
    var kind = btn.getAttribute('data-pierre');
    var art = artFor(btn);
    pokes += 1;
    showSay(btn, nextLine());

    if (!motionOn || !art) return;

    var r = btn.getBoundingClientRect();
    var hasPoint = event && typeof event.clientX === 'number' && (event.clientX || event.clientY);
    var px = hasPoint ? event.clientX : r.left + r.width / 2;
    var py = hasPoint ? event.clientY : r.top + Math.min(r.height / 2, 34);

    if (btn._pierreIdle) { btn._pierreIdle.kill(); btn._pierreIdle = null; }
    gsap.killTweensOf(art);

    var done = function () {
      gsap.set(art, { clearProps: 'transform' });
      startIdle(btn);
    };

    if (kind === 'peek') {
      gsap.timeline({ onComplete: done })
        .to(art, { yPercent: 26, duration: 0.13, ease: 'power2.in' })
        .to(art, { yPercent: -7, duration: 0.34, ease: 'back.out(2.2)' })
        .to(art, { yPercent: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)' });
      burst(px, py, 10);
      return;
    }

    if (kind === 'buddy') {
      gsap.timeline({ onComplete: done })
        .to(art, { scaleY: 0.82, scaleX: 1.12, duration: 0.12, ease: 'power2.in', transformOrigin: '50% 100%' })
        .to(art, { y: -52, rotate: '+=360', scaleX: 0.96, scaleY: 1.06, duration: 0.46, ease: 'power3.out' })
        .to(art, { y: 0, duration: 0.48, ease: 'bounce.out' })
        .set(art, { rotate: 0 })
        .to(art, { scaleX: 1, scaleY: 1, duration: 0.34, ease: 'elastic.out(1, 0.45)' });
      burst(px, py, pokes % 5 === 0 ? 26 : 14);
      return;
    }

    gsap.timeline({ onComplete: done })
      .to(art, { scaleY: 0.84, scaleX: 1.1, duration: 0.12, ease: 'power2.in', transformOrigin: '50% 100%' })
      .to(art, { y: -32, rotate: -9, scaleX: 0.95, scaleY: 1.08, duration: 0.24, ease: 'power3.out' })
      .to(art, { y: 0, rotate: 6, duration: 0.3, ease: 'bounce.out' })
      .to(art, { rotate: 0, scaleX: 1, scaleY: 1, duration: 0.42, ease: 'elastic.out(1, 0.45)' });
    burst(px, py, 12);
  }

  taps.forEach(function (btn) {
    btn.addEventListener('click', function (event) { poke(btn, event); });
  });

  /* the corner painter steps aside when the byline scrolls in */
  var byline = document.querySelector('.byline');
  if (buddy && byline && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      buddy.classList.toggle('is-away', !!(entries[0] && entries[0].isIntersecting));
    }, { threshold: 0.2 }).observe(byline);
  }

  if (!motionOn) return;

  /* ---------- the scroll rule at the top of the page ---------- */

  var progress = document.querySelector('[data-press-progress]');
  if (progress) {
    gsap.set(progress, { scaleX: 0 });
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 }
    });
  }

  /* ---------- two tickers of Little Pierre, running in opposite ways ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('[data-pierre-marquee]'), function (track) {
    var group = track.querySelector('.pierre-marquee__group');
    if (!group) return;
    for (var c = 0; c < 2; c++) track.appendChild(group.cloneNode(true));
    var reverse = track.getAttribute('data-pierre-marquee') === 'reverse';
    var shift = 100 / 3;
    gsap.fromTo(track,
      { xPercent: reverse ? -shift : 0 },
      { xPercent: reverse ? 0 : -shift, duration: 26, ease: 'none', repeat: -1 });
  });

  /* ---------- every Little Pierre pops in, then keeps breathing ---------- */

  taps.forEach(function (btn, index) {
    var isOverlay = btn.classList.contains('pierre__tap');
    var isBuddy = btn.getAttribute('data-pierre') === 'buddy';
    if (!isOverlay && !isBuddy) {
      var box = btn.getBoundingClientRect();
      var toVars = {
        y: 0, opacity: 1, scale: 1, rotate: 0,
        duration: 0.7, ease: 'back.out(1.7)', delay: (index % 3) * 0.06
      };
      if (box.top > window.innerHeight * 0.95) {
        toVars.scrollTrigger = { trigger: btn, start: 'top 92%', once: true };
      }
      gsap.fromTo(btn, { y: 24, opacity: 0, scale: 0.86, rotate: index % 2 ? 5 : -5 }, toVars);
    }
    startIdle(btn);
  });

  /* ---------- the demo window lands, the proofs fan out ---------- */

  var demoWin = document.querySelector('.demo__window');
  if (demoWin) {
    gsap.fromTo(demoWin, { y: 56, rotate: -1.1, opacity: 0 }, {
      y: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: demoWin, start: 'top 90%', once: true }
    });
  }

  var proofs = gsap.utils.toArray('.proofs__rail .proof');
  if (proofs.length) {
    gsap.fromTo(proofs,
      { y: 46, opacity: 0, rotate: function (i) { return i % 2 ? 1.4 : -1.4; } },
      {
        y: 0, opacity: 1, rotate: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: '.proofs__rail', start: 'top 88%', once: true }
      });
  }

  /* ---------- the numbers, the facts and the lists get a nudge ---------- */

  gsap.utils.toArray('.stats dd').forEach(function (dd) {
    gsap.fromTo(dd, { scale: 0.55, y: 14, rotate: -4, opacity: 0, transformOrigin: '0% 100%' }, {
      scale: 1, y: 0, rotate: 0, opacity: 1, duration: 0.65, ease: 'back.out(1.9)',
      scrollTrigger: { trigger: dd, start: 'top 92%', once: true }
    });
  });

  gsap.utils.toArray('.fact__num').forEach(function (num) {
    gsap.fromTo(num, { x: -26, rotate: -14 }, {
      x: 0, rotate: 0, duration: 0.7, ease: 'back.out(2)',
      scrollTrigger: { trigger: num, start: 'top 90%', once: true }
    });
  });

  gsap.utils.toArray('.plugin-card h3').forEach(function (title) {
    gsap.fromTo(title, { y: 12, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.5, ease: 'power3.out',
      scrollTrigger: { trigger: title, start: 'top 94%', once: true }
    });
  });

  gsap.utils.toArray('.asks__list li h3').forEach(function (title) {
    gsap.fromTo(title, { x: 18, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.55, ease: 'power3.out',
      scrollTrigger: { trigger: title, start: 'top 94%', once: true }
    });
  });

  /* ---------- the plates drift an inch as the page moves ---------- */

  gsap.utils.toArray('.panel__figure').forEach(function (fig, i) {
    gsap.fromTo(fig, { y: i % 2 ? 26 : -18 }, {
      y: i % 2 ? -22 : 18, ease: 'none',
      scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
    });
  });

  var pierreFrame = document.querySelector('.pierre__frame');
  if (pierreFrame) {
    gsap.fromTo(pierreFrame, { y: 26 }, {
      y: -22, ease: 'none',
      scrollTrigger: { trigger: '.pierre', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
    });
  }

  /* ---------- pointer flourishes, only where a pointer exists ---------- */

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    gsap.utils.toArray('.proofs__rail .proof').forEach(function (proof) {
      var img = proof.querySelector('img');
      if (!img) return;
      proof.addEventListener('pointerenter', function () {
        gsap.to(img, { scale: 1.035, rotation: 0.7, duration: 0.35, ease: 'power2.out' });
      });
      proof.addEventListener('pointerleave', function () {
        gsap.to(img, { scale: 1, rotation: 0, duration: 0.5, ease: 'power3.out' });
      });
    });

    /* the corner painter leans toward the cursor */
    if (buddy) {
      var bx = gsap.quickTo(buddy, 'x', { duration: 0.45, ease: 'power3.out' });
      var by = gsap.quickTo(buddy, 'y', { duration: 0.45, ease: 'power3.out' });
      var br = gsap.quickTo(buddy, 'rotation', { duration: 0.45, ease: 'power3.out' });
      window.addEventListener('pointermove', function (event) {
        var r = buddy.getBoundingClientRect();
        var dx = event.clientX - (r.left + r.width / 2);
        var dy = event.clientY - (r.top + r.height / 2);
        bx(gsap.utils.clamp(-10, 10, dx / 26));
        by(gsap.utils.clamp(-8, 8, dy / 26));
        br(gsap.utils.clamp(-14, 14, dx / 18));
      }, { passive: true });
    }

    /* the calls to action pull toward the pointer */
    gsap.utils.toArray('.button, .hero__primary, .demo__start').forEach(function (el) {
      var mx = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
      var my = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
      el.addEventListener('pointermove', function (event) {
        var r = el.getBoundingClientRect();
        mx(((event.clientX - (r.left + r.width / 2)) / r.width) * 14);
        my(((event.clientY - (r.top + r.height / 2)) / r.height) * 10);
      });
      el.addEventListener('pointerleave', function () { mx(0); my(0); });
      el.addEventListener('pointerdown', function () {
        gsap.to(el, { scale: 0.97, duration: 0.1, overwrite: 'auto' });
      });
      el.addEventListener('pointerup', function () {
        gsap.to(el, { scale: 1, duration: 0.2, overwrite: 'auto' });
      });
      el.addEventListener('pointercancel', function () {
        gsap.to(el, { scale: 1, duration: 0.2, overwrite: 'auto' });
      });
    });
  }

  /* fonts and lazy plates shift layout; let the triggers catch up */
  window.addEventListener('load', function () {
    if (hasScroll) ScrollTrigger.refresh();
  });
})();
