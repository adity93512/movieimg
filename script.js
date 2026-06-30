/* =====================================================
   MOVIE HUB — script.js
   ===================================================== */

/* =====================================================
   1. CARD ENTRANCE — Intersection Observer stagger
   ===================================================== */
(function initCardAnimations() {
  const cards = document.querySelectorAll('.movie-card');

  // IntersectionObserver: trigger animation when card enters viewport
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const index = parseInt(card.dataset.index, 10) || 0;

          // Stagger delay: each card offset by 80ms
          setTimeout(() => {
            card.style.animation = 'cardSlideUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards';
          }, index * 80);

          observer.unobserve(card); // animate once
        }
      });
    },
    { threshold: 0.1 }
  );

  // Assign index and start observing
  cards.forEach((card, i) => {
    card.dataset.index = i;
    observer.observe(card);
  });
})();


/* =====================================================
   2. DOWNLOAD BUTTON — inject icon + redirect
   ===================================================== */
// (function initDownloadButtons() {
//   const buttons = document.querySelectorAll('.btn-download');

//   // Inject download arrow SVG icon into each button
//   const iconSVG = `
//     <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13"
//          viewBox="0 0 24 24" fill="none"
//          stroke="currentColor" stroke-width="2.2"
//          stroke-linecap="round" stroke-linejoin="round"
//          aria-hidden="true">
//       <path d="M12 5v14M5 12l7 7 7-7"/>
//     </svg>`;

//   buttons.forEach((btn) => {
//     // Wrap existing text in a span so z-index over ::before works
//     const label = btn.textContent.trim();
//     btn.innerHTML = `<span>${label}</span>${iconSVG}`;

//     // Click handler — redirect to the download link
//     btn.addEventListener('click', () => {
//       const link = btn.dataset.link || 'link';
//       window.location.href ="";
//     });
//   });
// })();

(function initDownloadButtons() {
  const buttons = document.querySelectorAll('.btn-download');

  const iconSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13"
         viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2.2"
         stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true">
      <path d="M12 5v14M5 12l7 7 7-7"/>
    </svg>`;

  buttons.forEach((btn) => {
    const label = btn.textContent.trim();
    btn.innerHTML = `<span>${label}</span>${iconSVG}`;

    btn.addEventListener('click', () => {
      const link = btn.dataset.link;

      if (!link) {
        console.warn('Is button par data-link set nahi hai:', btn);
        return;
      }

      window.location.href = link; // ✅ ab dynamic link use ho raha hai
    });
  });
})();
/* =====================================================
   3. HEADER — active nav link highlight
   ===================================================== */
(function initNavHighlight() {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach((link) => {
    link.addEventListener('click', function () {
      navLinks.forEach((l) => l.removeAttribute('aria-current'));
      this.setAttribute('aria-current', 'page');
      this.style.color = 'var(--neon)';

      // Reset others
      navLinks.forEach((l) => {
        if (l !== this) {
          l.style.color = '';
        }
      });
    });
  });
})();


/* =====================================================
   4. CARD POSTER — broken image placeholder styling
      When src="img" fails to load, show a styled fallback
   ===================================================== */
(function initPosterFallbacks() {
  const posters = document.querySelectorAll('.card-poster img');
  const titles = document.querySelectorAll('.card-title');

  // Gradient palettes for variety
  const gradients = [
    ['#0d2240', '#091830'],
    ['#1a0d2e', '#0d0820'],
    ['#0d2028', '#081418'],
    ['#1a1a0d', '#0e0e08'],
    ['#0d1a3a', '#080e28'],
    ['#2a0d1a', '#180810'],
    ['#0d2a1a', '#081810'],
    ['#1a0d2a', '#0e0818'],
  ];

  posters.forEach((img, i) => {
    const [c1, c2] = gradients[i % gradients.length];

    // Style the img element itself as a colored block when broken
    img.style.background = `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`;
    img.style.minHeight = '100%';

    img.addEventListener('error', function () {
      // Replace broken img with a canvas-style div fallback
      const fallback = document.createElement('div');
      fallback.classList.add('poster-fallback');
      fallback.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(145deg, ${c1} 0%, ${c2} 100%);
        flex-direction: column;
        gap: 12px;
      `;

      // Film icon
      const icon = document.createElement('span');
      icon.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"
             viewBox="0 0 24 24" fill="none"
             stroke="rgba(59,158,255,0.4)" stroke-width="1.5"
             stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18"/>
          <line x1="7" y1="2" x2="7" y2="22"/>
          <line x1="17" y1="2" x2="17" y2="22"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <line x1="2" y1="7" x2="7" y2="7"/>
          <line x1="2" y1="17" x2="7" y2="17"/>
          <line x1="17" y1="17" x2="22" y2="17"/>
          <line x1="17" y1="7" x2="22" y2="7"/>
        </svg>`;

      // Movie title label inside poster
      const titleEl = document.createElement('span');
      titleEl.textContent = titles[i] ? titles[i].textContent : '';
      titleEl.style.cssText = `
        font-family: 'Syne', sans-serif;
        font-size: 13px;
        font-weight: 700;
        color: rgba(59,158,255,0.5);
        text-align: center;
        padding: 0 16px;
        letter-spacing: 0.3px;
      `;

      fallback.appendChild(icon);
      fallback.appendChild(titleEl);

      this.parentNode.insertBefore(fallback, this);
      this.style.display = 'none';
    });
  });
})();


/* =====================================================
   5. SCROLL-BASED HEADER opacity refinement
   ===================================================== */
(function initHeaderScroll() {
  const header = document.querySelector('.site-header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.borderBottomColor = 'rgba(100,180,255,0.18)';
    } else {
      header.style.borderBottomColor = '';
    }
  }, { passive: true });
})();
(function () {
  var PASSWORD = "professional123321";
  var STORAGE_KEY = "site_access";
  var EXPIRY_HOURS = 24;

  function isUnlocked() {
    var data = sessionStorage.getItem(STORAGE_KEY);
    if (!data) return false;
    var parsed = JSON.parse(data);
    return Date.now() < parsed.expiry;
  }

  function showLock() {
    document.body.style.display = "none";
    var overlay = document.createElement("div");
    overlay.id = "lock-overlay";
    overlay.innerHTML = `
      <div style="position:fixed;inset:0;background:#f5f5f0;
        display:flex;align-items:center;justify-content:center;
        font-family:sans-serif;z-index:9999">
        <div style="text-align:center;max-width:300px;width:90%">
          <div style="font-size:40px">🔒</div>
          <h2 style="margin:12px 0 4px">Protected</h2>
          <p style="color:#888;margin:0 0 16px">Password daalo</p>
          <input id="pass-input" type="password"
            placeholder="Password..."
            style="width:100%;box-sizing:border-box;padding:10px;
              border:1px solid #ccc;border-radius:8px;font-size:15px">
          <button onclick="window._unlock()"
            style="margin-top:10px;width:100%;padding:10px;
              background:#333;color:#fff;border:none;
              border-radius:8px;font-size:15px;cursor:pointer">
            Enter →
          </button>
          <p id="pass-err" style="color:red;font-size:13px;
            margin-top:8px;min-height:18px"></p>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    document.body.style.display = "";
    document.getElementById("pass-input")
      .addEventListener("keydown", function(e) {
        if (e.key === "Enter") window._unlock();
      });
  }

  window._unlock = function () {
    var val = document.getElementById("pass-input").value;
    if (val === PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        expiry: Date.now() + EXPIRY_HOURS * 3600000
      }));
      document.getElementById("lock-overlay").remove();
    } else {
      document.getElementById("pass-err")
        .textContent = "❌ Galat password!";
    }
  };

  if (!isUnlocked()) showLock();
})();