// Robust left-panel slider
(function () {
  const slider = document.getElementById('mediaSlider');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('img'));
  const total  = slides.length;
  let index = 0;
  const INTERVAL_MS = 5000;

  // Ensure the track is the right width (not strictly required,
  // but avoids oddities in some browsers)
  slider.style.width = `${total * 100}%`;

  function go(i) {
    index = (i + total) % total;
    slider.style.transform = `translateX(-${index * (100 / total) * total}%)`;
    // simplified to -index*100% because each slide is flex:0 0 100%
    slider.style.transform = `translateX(-${index * 100}%)`;
  }

  // Start
  go(0);

  // Auto-advance
  let timer = setInterval(() => go(index + 1), INTERVAL_MS);

  // Pause on hover (desktop UX)
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), INTERVAL_MS);
  });

  // Basic swipe gestures for touch
  let startX = 0, dx = 0, touching = false;
  slider.addEventListener('touchstart', (e) => {
    touching = true;
    startX = e.touches[0].clientX;
    clearInterval(timer);
  }, {passive:true});

  slider.addEventListener('touchmove', (e) => {
    if (!touching) return;
    dx = e.touches[0].clientX - startX;
  }, {passive:true});

  slider.addEventListener('touchend', () => {
    if (touching) {
      if (Math.abs(dx) > 40) {
        go(index + (dx < 0 ? 1 : -1));
      } else {
        go(index); // snap back
      }
    }
    touching = false;
    dx = 0;
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), INTERVAL_MS);
  });
})();
