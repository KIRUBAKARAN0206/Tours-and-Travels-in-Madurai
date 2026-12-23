import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const CAR_ASSETS = {
  dzire: '/images/cars/dzire.webp',
  etios: '/images/cars/etios.webp',
  ertiga: '/images/cars/ertiga.webp',
  innova: '/images/cars/innova.webp',
  crysta: '/images/cars/crysta.webp',
  tempo: '/images/cars/tempo.webp'
};

const FLEET_MINI = [
  [CAR_ASSETS.dzire, 'Dzire Sedan'],
  [CAR_ASSETS.etios, 'Etios'],
  [CAR_ASSETS.ertiga, 'Ertiga MPV'],
  [CAR_ASSETS.innova, 'Innova'],
  [CAR_ASSETS.crysta, 'Innova Crysta'],
  [CAR_ASSETS.tempo, 'Tempo Traveller']
];

const JOURNEY_STOPS = [
  ['Madurai', 'The temple city of Meenakshi Amman', '/images/destinations/madurai_journey.webp', CAR_ASSETS.dzire, 'Dzire Sedan'],
  ['Kodaikanal', 'Princess of hill stations, misty lake views', '/images/destinations/kodaikanal.webp', CAR_ASSETS.ertiga, 'Ertiga MPV'],
  ['Munnar', 'Endless tea gardens in the clouds', '/images/destinations/munnar.webp', CAR_ASSETS.innova, 'Innova'],
  ['Rameswaram', 'Sacred temple beside the Pamban Bridge', '/images/destinations/rameswaram.webp', CAR_ASSETS.crysta, 'Innova Crysta'],
  ['Kanyakumari', "Sunset at the land's end", '/images/destinations/kanyakumari.webp', CAR_ASSETS.tempo, 'Tempo Traveller']
];

const MARKUP = `
<div class="st-t" id="st-a" style="height:210vh"><div class="st-s st-dk"><span class="st-k">Your ride, built for comfort</span><h2 class="st-h" style="color:#fff" id="st-atx">Choosing your cab&hellip;</h2><div class="st-asv" id="st-asv"></div><div class="st-bar"><i id="st-abar"></i></div><div class="st-feat" id="st-feat"><span>&#10052;&#65039; Air-conditioned comfort</span><span>&#129523; Large luggage boot</span><span>&#128205; GPS tracked trips</span><span>&#129489;&#8205;&#9992;&#65039; Verified chauffeurs</span><span>&#129532; Sanitized every trip</span><span>&#128176; Fixed per-km fares</span></div><div class="st-fl" id="st-fl"></div><a class="st-btn" id="st-acta" href="/book">Book This Ride &rarr;</a></div></div>
<div class="st-t" id="st-j" style="height:380vh"><div class="st-s rl"><div id="rl-bgs"></div><div class="rl-grade" id="rl-grade" style="background:linear-gradient(rgba(20,16,60,.45),rgba(10,10,40,.58));opacity:0"></div><div class="rl-flare" id="rl-flare"></div><div class="rl-poles" id="rl-poles"></div>
<div class="rl-hud"><span class="rl-live"><i></i>LIVE JOURNEY &middot; MADURAI TO KANYAKUMARI</span><h2 id="st-jn">Madurai</h2><p id="st-jd">The temple city</p>
<div class="rl-trk" id="rl-trk"><i class="rl-line"><b id="rl-fill"></b></i></div>
<div class="rl-chips"><span>&#128205; <b id="st-jk">0 km</b></span><span>&#128338; <b id="rl-clk">6:00 AM</b></span><span>&#9889; <b id="rl-spd">0 km/h</b></span><span>&#128663; <b id="rl-veh">Dzire Sedan</b></span></div></div>
<div class="rl-road" id="rl-road"><i class="rl-dash" id="rl-dash"></i><i class="rl-streak" id="rl-streak"></i></div>
<div class="rl-carw" id="st-car"><div class="rl-beam" id="rl-beam"></div><div class="rl-shd"></div></div></div></div>
<div class="st-t" id="st-w" style="height:150vh">
  <div class="st-s st-pr-wrap">
    <div class="st-pr-bg" aria-hidden="true">
      <div class="st-pr-orb st-pr-orb1"></div>
      <div class="st-pr-orb st-pr-orb2"></div>
      <div class="st-pr-grid"></div>
    </div>
    <div class="st-pr-card">
      <span class="st-pr-badge">&#10024; OUR PROMISE SINCE 2015</span>
      <p id="st-wd" class="st-big">Safe drivers. Clean cars. Fixed fares. On time, every time. Your journey, our responsibility.</p>
      <div class="st-pr-pills" id="st-wpills">
        <span>&#128737;&#65039; Verified Chauffeurs</span>
        <span>&#10052;&#65039; Sanitized AC Cabs</span>
        <span>&#128176; Zero Surge Billing</span>
        <span>&#9201;&#65039; 24/7 Punctual Pickup</span>
      </div>
      <div class="st-pr-line"><i id="st-wbar"></i></div>
    </div>
  </div>
</div>`;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const smooth = (t) => t * t * (3 - 2 * t);

export default function ScrollCarJourney() {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;
    root.innerHTML = MARKUP;

    const q = (id) => root.querySelector('#' + id);
    let vw = window.innerWidth;
    let vh = window.innerHeight - 80;
    let ticking = false;

    const stA = q('st-a');
    const stJ = q('st-j');
    const stW = q('st-w');
    const stAbar = q('st-abar');
    const stAtx = q('st-atx');
    const stActa = q('st-acta');
    const rlGrade = q('rl-grade');
    const rlBeam = q('rl-beam');
    const rlFlare = q('rl-flare');
    const rlDash = q('rl-dash');
    const rlStreak = q('rl-streak');
    const rlFill = q('rl-fill');
    const stJn = q('st-jn');
    const stJd = q('st-jd');
    const rlVeh = q('rl-veh');
    const stJk = q('st-jk');
    const rlClk = q('rl-clk');
    const rlSpd = q('rl-spd');
    const carWrap = q('st-car');
    const stWbar = q('st-wbar');
    const wpills = [...q('st-wpills').children];

    let hA = 1;
    let hJ = 1;
    let hW = 1;
    const syncHeights = () => {
      vw = window.innerWidth;
      vh = window.innerHeight - 80;
      hA = Math.max(1, (stA?.offsetHeight || 0) - vh);
      hJ = Math.max(1, (stJ?.offsetHeight || 0) - vh);
      hW = Math.max(1, (stW?.offsetHeight || 0) - vh);
    };
    syncHeights();

    const getProgress = (el, trackSpan) => {
      if (!el || trackSpan <= 0) return -1;
      const r = el.getBoundingClientRect();
      if (r.bottom < -40 || r.top > window.innerHeight + 40) return -1;
      return clamp(-(r.top - 80) / trackSpan, 0, 1);
    };

    const asv = q('st-asv');
    const pieces = [];
    const featEls = [...q('st-feat').children];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const img = document.createElement('img');
        img.src = CAR_ASSETS.dzire;
        img.alt = '';
        const overlap = 0.5;
        img.style.clipPath = `inset(${row ? 50 - overlap : 0}% ${
          col < 2 ? (2 - col) * 33.333 - overlap : 0
        }% ${row ? 0 : 50 - overlap}% ${col ? col * 33.333 - overlap : 0}%)`;
        asv.appendChild(img);
        pieces.push({
          k: img,
          x: (col - 1) * 380 + (Math.random() - 0.5) * 160,
          y: (row ? 1 : -1) * (240 + Math.random() * 120),
          r: (Math.random() * 2 - 1) * 60
        });
      }
    }

    const bgsEl = q('rl-bgs');
    const bgDivs = JOURNEY_STOPS.map((stop, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'rl-bg';
      wrap.style.opacity = idx === 0 ? '1' : '0';
      const img = document.createElement('img');
      img.src = stop[2];
      img.alt = stop[0];
      img.loading = idx === 0 ? 'eager' : 'lazy';
      img.decoding = 'async';
      wrap.appendChild(img);
      bgsEl.appendChild(wrap);
      return wrap;
    });

    const trkEl = q('rl-trk');
    const stopDots = JOURNEY_STOPS.map((stop, idx) => {
      const s = document.createElement('span');
      s.className = 'rl-st';
      s.style.left = (idx + 0.5) * 20 + '%';
      s.innerHTML = `<i></i><em>${stop[0]}</em>`;
      trkEl.appendChild(s);
      return s;
    });

    carWrap.insertAdjacentHTML('beforeend', `<img src="${JOURNEY_STOPS[0][3]}" alt="Taxi">`);
    const carImg = carWrap.querySelector('img');

    const flEl = q('st-fl');
    const flItems = FLEET_MINI.map(([src, label]) => {
      const fig = document.createElement('figure');
      fig.innerHTML = `<img src="${src}" alt="${label}"><figcaption>${label}</figcaption>`;
      flEl.appendChild(fig);
      return fig;
    });

    const polesEl = q('rl-poles');
    const poles = [];
    for (let i = 0; i < 4; i++) {
      const p = document.createElement('div');
      p.className = 'rl-pole';
      p.style.willChange = 'transform';
      polesEl.appendChild(p);
      poles.push(p);
    }

    let activeStop = -1;
    let lastAtx = '';
    let lastKm = '';
    let lastClk = '';
    let lastSpd = '';
    let lastWordsCount = -1;

    const wordsWrap = q('st-wd');
    wordsWrap.innerHTML = wordsWrap.textContent
      .split(' ')
      .map((w) => `<span>${w}</span>`)
      .join(' ');
    const wordSpans = wordsWrap.querySelectorAll('span');

    const update = () => {
      ticking = false;

      // 1. Assembly puzzle
      let p = getProgress(stA, hA);
      if (p >= 0) {
        pieces.forEach((piece, idx) => {
          const t = smooth(clamp((p - 0.04 - idx * 0.07) / 0.3, 0, 1));
          const inv = 1 - t;
          piece.k.style.transform = `translate3d(${(piece.x * inv).toFixed(1)}px,${(
            piece.y * inv
          ).toFixed(1)}px,0) rotate(${(piece.r * inv).toFixed(1)}deg)`;
          piece.k.style.opacity = String(clamp(t * 8, 0, 1));
        });
        featEls.forEach((el, idx) => el.classList.toggle('on', p > 0.42 + idx * 0.07));
        flItems.forEach((el, idx) => el.classList.toggle('on', p > 0.8 + idx * 0.02));
        stAbar.style.transform = `scaleX(${clamp(p / 0.9, 0, 1).toFixed(4)})`;
        const ready = p > 0.9;
        const nextAtx = ready
          ? 'Ready to roll! 🚖'
          : p > 0.78
          ? 'Pick from our full fleet…'
          : p > 0.62
          ? 'Final safety checks…'
          : p > 0.3
          ? 'Adding comfort & safety…'
          : 'Choosing your cab…';
        if (nextAtx !== lastAtx) {
          lastAtx = nextAtx;
          stAtx.textContent = nextAtx;
        }
        stActa.style.opacity = ready ? '1' : '0';
        stActa.style.pointerEvents = ready ? 'auto' : 'none';
      }

      // 2. Live road journey
      p = getProgress(stJ, hJ);
      if (p >= 0) {
        const s = p * 5;
        bgDivs.forEach((bg, idx) => {
          const d = s - idx;
          let op = 1 - clamp((Math.abs(d - 0.5) - 0.38) / 0.2, 0, 1);
          if (idx === 0 && d < 0.5) op = 1;
          if (idx === 4 && d > 0.5) op = 1;
          if (op > 0.005) {
            const c = clamp(d, -0.3, 1.3);
            bg.style.visibility = 'visible';
            bg.style.opacity = op.toFixed(3);
            bg.style.transform = `translate3d(${((0.5 - c) * 2.5).toFixed(2)}%,0,0)`;
            bg.style.zIndex = String(idx);
          } else {
            bg.style.visibility = 'hidden';
            bg.style.opacity = '0';
            bg.style.zIndex = '-1';
          }
        });

        const night = smooth(clamp((p - 0.72) / 0.28, 0, 1));
        rlGrade.style.opacity = night.toFixed(3);
        rlBeam.style.opacity = (0.12 + night * 0.85).toFixed(3);
        const flareOp = 0.5 - Math.abs(p - 0.12) * 1.5 > 0 ? 0.5 - Math.abs(p - 0.12) * 1.5 : 0;
        rlFlare.style.opacity = flareOp.toFixed(3);
        rlFlare.style.transform = `translate3d(${(78 - p * 70).toFixed(2)}vw,0,0)`;

        poles.forEach((pole, idx) => {
          const x = ((idx * (vw + 260)) / 4 + p * 8000) % (vw + 260) - 130;
          pole.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
        });

        rlDash.style.transform = `translate3d(${-((p * 6500) % 110).toFixed(1)}px,0,0)`;
        rlStreak.style.transform = `translate3d(${-((p * 14000) % 114).toFixed(1)}px,0,0)`;
        carWrap.style.transform = `translate3d(0,${(
          Math.sin(p * 1100) * 2 +
          Math.sin(p * 330) * 1.2
        ).toFixed(2)}px,0) rotate(${(Math.sin(p * 640) * 0.35).toFixed(2)}deg)`;

        const stopIdx = Math.min(4, Math.floor(p * 5));
        if (stopIdx !== activeStop) {
          activeStop = stopIdx;
          stJn.textContent = JOURNEY_STOPS[stopIdx][0];
          stJd.textContent = JOURNEY_STOPS[stopIdx][1];
          carImg.src = JOURNEY_STOPS[stopIdx][3];
          rlVeh.textContent = JOURNEY_STOPS[stopIdx][4];
          stJn.classList.remove('st-sw');
          carImg.classList.remove('rl-in');
          requestAnimationFrame(() => {
            stJn.classList.add('st-sw');
            carImg.classList.add('rl-in');
          });
        }

        rlFill.style.transform = `scaleX(${p.toFixed(4)})`;
        stopDots.forEach((dot, idx) => {
          dot.classList.toggle('on', p >= (idx + 0.5) / 5 - 0.01);
          dot.classList.toggle('cur', idx === stopIdx);
        });

        const nextKm = Math.round(p * 620) + ' km';
        if (nextKm !== lastKm) {
          lastKm = nextKm;
          stJk.textContent = nextKm;
        }

        const mins = Math.round(360 + p * 810);
        const hrs = Math.floor(mins / 60);
        const remMins = mins % 60;
        const nextClk = `${((hrs + 11) % 12) + 1}:${String(remMins).padStart(2, '0')} ${
          hrs < 12 ? 'AM' : 'PM'
        }`;
        if (nextClk !== lastClk) {
          lastClk = nextClk;
          rlClk.textContent = nextClk;
        }

        const nextSpd = Math.round(64 + 9 * Math.sin(p * 55) + 5 * Math.sin(p * 21)) + ' km/h';
        if (nextSpd !== lastSpd) {
          lastSpd = nextSpd;
          rlSpd.textContent = nextSpd;
        }
      }

      // 3. Word-by-word uppercase promise + animated pills
      p = getProgress(stW, hW);
      if (p >= 0) {
        const count = Math.floor(clamp(p * 1.45, 0, 1) * wordSpans.length);
        if (count !== lastWordsCount) {
          lastWordsCount = count;
          wordSpans.forEach((span, idx) => {
            span.classList.toggle('l', idx < count);
            span.classList.toggle(
              'a',
              idx < count &&
                idx >= count - 3 &&
                /fares|cars|drivers|time|journey|responsibility/i.test(span.textContent)
            );
          });
        }
        stWbar.style.transform = `scaleX(${clamp(p * 1.25, 0, 1).toFixed(4)})`;
        wpills.forEach((pill, idx) => {
          pill.classList.toggle('on', p > 0.15 + idx * 0.16);
        });
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      syncHeights();
      update();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    update();

    const onCtaClick = (e) => {
      e.preventDefault();
      navigate('/book');
      window.scrollTo(0, 0);
    };
    stActa.addEventListener('click', onCtaClick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      stActa.removeEventListener('click', onCtaClick);
    };
  }, [navigate]);

  return <div ref={containerRef} />;
}
