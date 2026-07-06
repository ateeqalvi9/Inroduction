const loadingScreen = document.getElementById("loadingScreen");
const progressBar = document.getElementById("progressBar");
const themeToggle = document.getElementById("themeToggle");
const mobileNavToggle = document.getElementById("mobileNavToggle");
const navLinks = document.getElementById("navLinks");
const scrollTopBtn = document.getElementById("scrollTop");
const cursorGlow = document.getElementById("cursorGlow");
const typingEl = document.getElementById("typing");
const particles = document.getElementById("particles");

const phrases = [
  "Muhammad Attique Alvi",
  "Computer Science Student",
  "Game Developer",
  "Full Stack Developer",
  "Unity Developer",
  "Cloud Computing Enthusiast",
  "Problem Solver",
  "Continuous Learner"
];

function initLoading() {
  window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 600);
  });
}

function createParticles() {
  const count = 45;
  particles.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "particle";
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDuration = `${8 + Math.random() * 8}s`;
    dot.style.animationDelay = `${Math.random() * 5}s`;
    particles.appendChild(dot);
  }
}

function typeText() {
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentPhrase = phrases[phraseIndex];
    typingEl.textContent = currentPhrase.slice(0, charIndex);

    if (!isDeleting && charIndex < currentPhrase.length) {
      charIndex += 1;
    } else if (isDeleting && charIndex > 0) {
      charIndex -= 1;
    } else if (!isDeleting) {
      isDeleting = true;
      setTimeout(tick, 900);
      return;
    } else {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    const speed = isDeleting ? 55 : 95;
    setTimeout(tick, speed);
  }

  tick();
}

function initTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light");
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    themeToggle.textContent = isLight ? "🌙" : "☀️";
  });
}

function initNav() {
  mobileNavToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

function initScrollEffects() {
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const pct = height > 0 ? (scrollTop / height) * 100 : 0;
    progressBar.style.width = `${pct}%`;

    scrollTopBtn.classList.toggle("show", scrollTop > 500);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach((item) => observer.observe(item));
}

function initCounters() {
  const counters = document.querySelectorAll(".counter");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.getAttribute("data-target"));
      let count = 0;
      const duration = 1200;
      const step = Math.ceil(target / (duration / 16));

      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = count;
        }
      }, 16);

      observer.unobserve(el);
    });
  }, { threshold: 0.7 });

  counters.forEach((counter) => observer.observe(counter));
}

function initSkillBars() {
  const bars = document.querySelectorAll(".bar span");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = `${entry.target.getAttribute("data-width")}%`;
      }
    });
  }, { threshold: 0.5 });

  bars.forEach((bar) => observer.observe(bar));
}

function initCursorGlow() {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

initLoading();
createParticles();
typeText();
initTheme();
initNav();
initScrollEffects();
initReveal();
initCounters();
initSkillBars();
initCursorGlow();
