
document.addEventListener("DOMContentLoaded", () => {
  // Current page navigation state.
  const currentFile = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(link => {
    if (link.getAttribute("href") === currentFile) link.classList.add("active");
  });

  // Mobile navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "✕" : "☰";
    });
  }

  // Footer year.
  document.querySelectorAll(".year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Gallery category filtering.
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      const category = button.dataset.filter;
      galleryItems.forEach(item => {
        const show = category === "all" || item.dataset.category === category;
        item.classList.toggle("hidden", !show);
      });
    });
  });

  // Demo contact form. No data is sent or stored.
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const visitorName = document.querySelector("#name").value.trim();
      const message = document.querySelector("#form-message");
      if (!visitorName) {
        message.textContent = "Please enter your name.";
        return;
      }
      message.textContent = `Thanks, ${visitorName}! This demo form does not send messages yet.`;
      form.reset();
    });
  }

  // Subtle reveal animation for content sections.
  const revealTargets = document.querySelectorAll(
    ".destination-detail, .experience-feature, .gallery-item, .experience-list a"
  );
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(target => {
      target.classList.add("reveal");
      observer.observe(target);
    });
  }
});


const heroSlides = document.querySelectorAll(".hero-slide");

if (heroSlides.length > 0) {
    let currentSlide = 0;

    setInterval(() => {
        // Hide the current image.
        heroSlides[currentSlide].classList.remove("active");

        // Move to the next image.
        currentSlide = (currentSlide + 1) % heroSlides.length;

        // Show the next image.
        heroSlides[currentSlide].classList.add("active");

    }, 5000);
}


// DARK MODE TOGGLE

  // DARK MODE TOGGLE
  const themeToggle = document.getElementById("theme-toggle");

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
      document.body.classList.add("dark-mode");
  }

  // Update button text
  function updateThemeButton() {
      if (!themeToggle) return;

      const isDarkMode = document.body.classList.contains("dark-mode");

      themeToggle.textContent = isDarkMode ? "Light Mode" : "Dark Mode";
  }

  // Initialize and handle button clicks
  if (themeToggle) {
      updateThemeButton();

      
themeToggle.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark-mode");

    localStorage.setItem("theme", isDarkMode ? "dark" : "light");

    // Fade in when switching back to Light Mode
    if (!isDarkMode) {
        document.body.classList.remove("light-mode-fade");

        // Restart the animation
        void document.body.offsetWidth;

        document.body.classList.add("light-mode-fade");
    }

    updateThemeButton();
});

// Remove the animation class after it finishes
document.body.addEventListener("animationend", (event) => {
    if (event.animationName === "lightModeFadeIn") {
        document.body.classList.remove("light-mode-fade");
    }
});

  }
