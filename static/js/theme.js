// Standalone theme toggle — runs independently
(function () {
  const btn      = document.getElementById('themeToggle');
  const iconMoon = document.querySelector('.icon-moon');
  const iconSun  = document.querySelector('.icon-sun');
  const html     = document.documentElement;

  if (!btn) return;

  // Apply saved theme on load
  const saved = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', saved);
  iconMoon.style.display = saved === 'dark' ? 'block' : 'none';
  iconSun.style.display  = saved === 'dark' ? 'none'  : 'block';

  btn.addEventListener('click', function () {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next   = isDark ? 'light' : 'dark';

    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);

    iconMoon.style.display = next === 'dark' ? 'block' : 'none';
    iconSun.style.display  = next === 'dark' ? 'none'  : 'block';

    // spin animation without GSAP
    btn.style.transition = 'transform 0.5s ease';
    btn.style.transform  = 'rotate(360deg)';
    setTimeout(function () {
      btn.style.transition = '';
      btn.style.transform  = '';
    }, 500);
  });
})();
