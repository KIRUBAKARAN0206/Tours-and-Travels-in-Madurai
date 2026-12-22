import React, { useEffect } from 'react';

const CAR_CYCLE = [
  '/images/cars/dzire.png',
  '/images/cars/ertiga.png',
  '/images/cars/innova.png',
  '/images/cars/tempo.png',
  '/images/cars/etios.png',
  '/images/cars/crysta.png'
];

export default function BrandIntro() {
  useEffect(() => {
    // Remove any leftover splash element from StrictMode double-mount or previous state
    const existingSp = document.getElementById('sp');
    if (existingSp) existingSp.remove();

    const logoSrc = '/images/logo/logo_full.png';
    const templeSrc = '/images/hero/meenakshi_amman_temple.jpg';
    const templeWideSrc = '/images/hero/meenakshi_amman_temple_wide.jpg';

    const sp = document.createElement('div');
    sp.id = 'sp';

    let html = '<button id="spskip" type="button">Skip &rsaquo;</button><div class="strips">';
    html += `<picture class="w-full h-full block"><source media="(min-width: 768px)" srcset="${templeWideSrc}" /><img class="sp-bg-img" src="${templeSrc}" alt="Meenakshi Amman Temple Madurai" decoding="sync" fetchpriority="high" /></picture>`;
    html += '</div><div class="vg"></div><div class="fr"></div>';

    const bands = [
      [54, 30],
      [69, 26.5],
      [73, 12],
      [88.2, 4]
    ];
    html +=
      '<div class="lg"><div class="dust">' +
      Array.from(
        { length: 14 },
        (_, i) =>
          `<i style="--x:${(i * 41 + 6) % 100}%;--s:${3 + ((i * 5) % 7)}px;--d:${
            6 + ((i * 3) % 6)
          }s;--dl:${(-i * 0.9).toFixed(2)}s"></i>`
      ).join('') +
      '</div>';

    html += `<div class="lgw"><div class="emb"><div class="ei"><img src="${logoSrc}" alt="Tours and Travels in Madurai"></div></div>`;
    bands.forEach((b, i) => {
      html += `<div class="bd" style="clip-path:inset(${b[0]}% 0 ${b[1]}% 0);--t:${(
        1.5 +
        i * 0.3
      ).toFixed(2)}s"><img src="${logoSrc}" alt=""></div>`;
    });
    html += `<div class="shn" style="-webkit-mask-image:url(${logoSrc});mask-image:url(${logoSrc})"></div></div></div>`;

    const birdSvg =
      '<svg viewBox="0 0 24 10" aria-hidden="true"><path d="M0 8Q6 -2 12 6Q18 -2 24 8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
    let fxHtml =
      '<div class="sweep"></div><div class="sparks">' +
      Array.from(
        { length: 26 },
        (_, i) =>
          `<i style="--x:${(i * 37 + 9) % 100}%;--s:${3 + ((i * 5) % 8)}px;--d:${
            5 + ((i * 3) % 6)
          }s;--dl:${(3.7 + (i % 9) * 0.45).toFixed(2)}s"></i>`
      ).join('') +
      '</div><div class="birds">';
    for (let i = 0; i < 7; i++) {
      fxHtml += `<span style="--y:${8 + ((i * 7) % 26)}%;--s:${14 + ((i * 5) % 16)}px;--d:${
        7 + (i % 3) * 1.4
      }s;--dl:${(3.9 + i * 0.55).toFixed(2)}s">${birdSvg}</span>`;
    }
    fxHtml += '</div>';

    sp.innerHTML = html;
    sp.querySelector('.fr').insertAdjacentHTML('beforebegin', fxHtml);

    // Build .bn letter-by-letter banner ("Tours & Travels in Madurai")
    const wrapLetters = (txt, offset) =>
      txt
        .split('')
        .map((c, i) =>
          c === ' '
            ? `<span class="ch wsp" style="--i:${offset + i}">&nbsp;</span>`
            : `<span class="ch" style="--i:${offset + i}">${c === '&' ? '&amp;' : c}</span>`
        )
        .join('');

    const bn = document.createElement('div');
    bn.className = 'bn';
    bn.setAttribute('aria-label', 'Tours & Travels in Madurai');
    bn.innerHTML = `<span class="l1">${wrapLetters('Tours &', 0)}</span><span class="l1">${wrapLetters(
      'Travels',
      7
    )}</span><i class="ln"></i><span class="l2">${wrapLetters('in Madurai', 14)}</span>`;
    sp.appendChild(bn);

    document.body.appendChild(sp);

    // Top scroll progress bar (#pgb)
    let pgb = document.getElementById('pgb');
    if (!pgb) {
      pgb = document.createElement('div');
      pgb.id = 'pgb';
      document.body.appendChild(pgb);
    }

    const onScroll = () => {
      const doc = document.documentElement;
      pgb.style.width =
        (doc.scrollTop / Math.max(1, doc.scrollHeight - window.innerHeight)) * 100 + '%';
      if (ioStarted) {
        document.querySelectorAll('[data-rv="out"]').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight + 80) {
            io.unobserve(el);
            el.setAttribute('data-rv', 'in');
            setTimeout(() => el.removeAttribute('data-rv'), 1300);
          }
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Scroll reveal IntersectionObserver
    const revealSelector =
      '.premium-card, main h1, main h2, main h3, main [class*="rounded-3xl"], main [class*="rounded-2xl"], main img[class*="object-cover"], footer h4';
    let ioStarted = false;
    const pending = new Set();

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            io.unobserve(el);
            el.setAttribute('data-rv', 'in');
            if (el.tagName === 'H2') {
              el.classList.add('hx-ul');
              el.style.setProperty(
                '--ulm',
                getComputedStyle(el).textAlign === 'center' ? '10px auto 0' : '10px 0 0'
              );
              setTimeout(() => el.classList.add('hx-ulon'), 60);
            }
            setTimeout(() => el.removeAttribute('data-rv'), 1300);
          }
        }),
      { threshold: 0.01, rootMargin: '120px 0px' }
    );

    const registerReveal = (node) => {
      if (node.nodeType !== 1) return;
      const targets = [
        ...(node.matches && node.matches(revealSelector) ? [node] : []),
        ...(node.querySelectorAll ? node.querySelectorAll(revealSelector) : [])
      ];
      targets.forEach((el) => {
        if (
          el.hasAttribute('data-rv') ||
          el.dataset.rvd ||
          el.closest('header,[class*="fixed"],#sp,#home,.st-t,[data-no-rv]')
        ) {
          return;
        }
        el.dataset.rvd = '1';
        const idx = el.parentNode ? [...el.parentNode.children].indexOf(el) : 0;
        el.style.setProperty('--rd', Math.min(idx, 5) * 0.08 + 's');
        el.style.setProperty('--rtx', (idx % 3 === 0 ? -34 : idx % 3 === 2 ? 34 : 0) + 'px');
        el.setAttribute('data-rv', 'out');
        if (ioStarted) io.observe(el);
        else pending.add(el);
      });
    };

    const rootEl = document.getElementById('root');
    const mo = new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach(registerReveal));
    });
    if (rootEl) {
      mo.observe(rootEl, { childList: true, subtree: true });
      registerReveal(rootEl);
    }

    let opened = false;
    let hideTimer;
    const finishIntro = () => {
      if (opened) return;
      opened = true;
      sp.classList.add('open');
      document.body.classList.add('go');
      ioStarted = true;
      pending.forEach((el) => io.observe(el));
      pending.clear();
      hideTimer = setTimeout(() => {
        sp.classList.add('off');
      }, 1150);
    };

    const autoTimer = setTimeout(finishIntro, 8700);
    const skipBtn = sp.querySelector('#spskip');
    if (skipBtn) {
      skipBtn.onclick = () => {
        clearTimeout(autoTimer);
        finishIntro();
      };
    }

    // 3D tilt effect on .premium-card
    const isFinePointer = window.matchMedia('(pointer:fine)').matches;
    const onMouseMove = (e) => {
      const card = e.target.closest && e.target.closest('.premium-card');
      if (!card || card.hasAttribute('data-rv')) return;
      const rect = card.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', rx * 100 + '%');
      card.style.setProperty('--my', ry * 100 + '%');
      card.style.transform = `perspective(900px) rotateX(${(0.5 - ry) * 7}deg) rotateY(${
        (rx - 0.5) * 9
      }deg) translateY(-6px)`;
    };
    const onMouseOut = (e) => {
      const card = e.target.closest && e.target.closest('.premium-card');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = '';
      }
    };
    if (isFinePointer) {
      document.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseout', onMouseOut);
    }

    // Cycle hero bottom road car image on each animation iteration
    let carIdx = 0;
    const onAnimIter = (e) => {
      const el = e.target;
      if (el && el.classList && el.classList.contains('hx-car')) {
        carIdx = (carIdx + 1) % CAR_CYCLE.length;
        el.src = CAR_CYCLE[carIdx];
      }
    };
    document.addEventListener('animationiteration', onAnimIter, true);

    return () => {
      clearTimeout(autoTimer);
      clearTimeout(hideTimer);
      sp.remove();
      window.removeEventListener('scroll', onScroll);
      mo.disconnect();
      io.disconnect();
      if (isFinePointer) {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseout', onMouseOut);
      }
      document.removeEventListener('animationiteration', onAnimIter, true);
    };
  }, []);

  return null;
}
