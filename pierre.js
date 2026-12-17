/* Little Pierre, at the press.
   He sits in a few spots around the page, breathes a little, and answers a
   poke with a small hop or duck and a line from the shop floor. GSAP drives
   the motion. With reduced motion, or without GSAP, the page stays still and
   a poke still lands its line. */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = root.getAttribute('data-motion') === 'reduce';
  var hasGsap = typeof window.gsap !== 'undefined';
  var motionOn = hasGsap && !reduce && root.getAttribute('data-motion') === 'full';

  var taps = Array.prototype.slice.call(document.querySelectorAll('[data-pierre]'));
  var say = document.querySelector('[data-pierre-say]');
  var live = document.querySelector('[data-pierre-live]');

  var LINES = [
    'Mind the registration.',
    'One more proof.',
    'The paint is still wet.'
  ];
  var lineIndex = 0;
  var sayTimer = 0;

  function artFor(btn) {
    var art = btn.querySelector('img');
    if (!art && btn.classList.contains('pierre__tap') && btn.parentNode) {
      art = btn.parentNode.querySelector('img');
    }
    return art;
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
      { scale: 0.94, y: y + 8 },
      { scale: 1, y: y, duration: 0.24, ease: 'expo.out', overwrite: 'auto' });
    sayTimer = window.setTimeout(function () {
      gsap.to(say, { autoAlpha: 0, y: y - 8, duration: 0.28, ease: 'power2.in' });
    }, 1650);
  }

  function startIdle(btn) {
    if (!motionOn) return;
    var art = artFor(btn);
    if (!art) return;
    if (btn._pierreIdle) { btn._pierreIdle.kill(); btn._pierreIdle = null; }
    var kind = btn.getAttribute('data-pierre');
    var origin = { transformOrigin: '50% 100%', ease: 'sine.inOut', yoyo: true, repeat: -1 };
    if (kind === 'peek') {
      btn._pierreIdle = gsap.to(art, Object.assign({
        rotation: (Math.random() > 0.5 ? 1 : -1) * (0.8 + Math.random() * 0.5),
        duration: 2.6 + Math.random() * 1.2,
        delay: Math.random() * 1.4
      }, origin));
    } else {
      btn._pierreIdle = gsap.to(art, Object.assign({
        y: -(3 + Math.random() * 2),
        rotation: (Math.random() > 0.5 ? 1 : -1) * (0.8 + Math.random() * 0.7),
        duration: 2.4 + Math.random() * 1.2,
        delay: Math.random() * 1.4
      }, origin));
    }
  }

  function poke(btn) {
    var kind = btn.getAttribute('data-pierre');
    var art = artFor(btn);
    showSay(btn, LINES[lineIndex % LINES.length]);
    lineIndex += 1;

    if (!motionOn || !art) return;

    if (btn._pierreIdle) { btn._pierreIdle.kill(); btn._pierreIdle = null; }
    gsap.killTweensOf(art);

    var done = function () {
      gsap.set(art, { clearProps: 'transform' });
      startIdle(btn);
    };

    if (kind === 'peek') {
      gsap.timeline({ onComplete: done })
        .to(art, { yPercent: 22, duration: 0.13, ease: 'power2.in' })
        .to(art, { yPercent: -4, duration: 0.26, ease: 'expo.out' })
        .to(art, { yPercent: 0, duration: 0.34, ease: 'power2.out' });
      return;
    }

    gsap.timeline({ onComplete: done })
      .to(art, { scaleY: 0.86, scaleX: 1.08, duration: 0.12, ease: 'power2.in', transformOrigin: '50% 100%' })
      .to(art, { y: -20, rotate: -6, scaleX: 0.96, scaleY: 1.05, duration: 0.22, ease: 'expo.out' })
      .to(art, { y: 0, rotate: 3, duration: 0.28, ease: 'power2.out' })
      .to(art, { rotate: 0, scaleX: 1, scaleY: 1, duration: 0.3, ease: 'power2.out' });
  }

  taps.forEach(function (btn) {
    btn.addEventListener('click', function () { poke(btn); });
    startIdle(btn);
  });
})();
