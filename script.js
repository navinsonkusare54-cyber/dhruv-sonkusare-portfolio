(() => {
  "use strict";

  const root = document.documentElement;
  const loader = document.getElementById("loader");
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  const themeToggle = document.getElementById("themeToggle");
  const year = document.getElementById("year");
  const glow = document.querySelector(".pointer-glow");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Intro screen
  window.addEventListener("load", () => {
    window.setTimeout(() => loader?.classList.add("is-hidden"), 450);
  });

  // Footer year
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation?.classList.toggle("is-open", !isOpen);
  });

  navigation?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open navigation");
    });
  });

  // Theme toggle (saved locally in this browser)
  const savedTheme = localStorage.getItem("dhruv-portfolio-theme");
  if (savedTheme === "light") root.classList.add("light");
  const updateThemeIcon = () => {
    const isLight = root.classList.contains("light");
    const icon = themeToggle?.querySelector(".theme-icon");
    if (icon) icon.textContent = isLight ? "☾" : "☼";
    themeToggle?.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  };
  updateThemeIcon();
  themeToggle?.addEventListener("click", () => {
    root.classList.toggle("light");
    localStorage.setItem("dhruv-portfolio-theme", root.classList.contains("light") ? "light" : "dark");
    updateThemeIcon();
  });

  // Scroll reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Subtle pointer glow
  if (glow && window.matchMedia("(hover:hover) and (pointer:fine)").matches && !reduceMotion) {
    window.addEventListener("pointermove", event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  // Lightweight ambient particles
  const canvas = document.getElementById("particles");
  const ctx = canvas?.getContext("2d");
  if (canvas && ctx && !reduceMotion) {
    let width = 0, height = 0, particles = [];
    const count = Math.min(48, Math.floor(window.innerWidth / 28));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.3 + .35,
        speed: Math.random() * .22 + .06,
        alpha: Math.random() * .38 + .12
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.y -= p.speed;
        if (p.y < -4) { p.y = height + 4; p.x = Math.random() * width; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(166, 139, 255, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    draw();
  }
})();
