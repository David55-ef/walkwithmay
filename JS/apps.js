document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Navigation Toggle for Mobile ---
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      mainNav.classList.toggle("active");
      // Accessibility best practice
      const isExpanded =
        navToggle.getAttribute("aria-expanded") === "true" || false;
      navToggle.setAttribute("aria-expanded", !isExpanded);
    });
  }

  // --- 2. Hero Slideshow Logic ---
  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.querySelector(".slide-dots");
  let currentIndex = 0;
  const slideInterval = 5000; // 5 seconds

  if (slides.length > 0) {
    // Create navigation dots
    slides.forEach((_, index) => {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
    const dots = document.querySelectorAll(".dot");

    const goToSlide = (index) => {
      slides.forEach((slide) => slide.classList.remove("active"));
      dots.forEach((dot) => dot.classList.remove("active"));

      slides[index].classList.add("active");
      dots[index].classList.add("active");
      currentIndex = index;
    };

    const nextSlide = () => {
      let nextIndex = (currentIndex + 1) % slides.length;
      goToSlide(nextIndex);
    };

    // Start the automatic slideshow
    let autoSlide = setInterval(nextSlide, slideInterval);

    // Optional: Pause slideshow on user interaction (e.g., hover)
    const slideshowContainer = document.querySelector(".hero-slideshow");
    slideshowContainer.addEventListener("mouseenter", () =>
      clearInterval(autoSlide)
    );
    slideshowContainer.addEventListener(
      "mouseleave",
      () => (autoSlide = setInterval(nextSlide, slideInterval))
    );

    // Initialize the first slide
    goToSlide(0);
  }

  // --- 3. Contact Form Submission (Placeholder for Backend) ---
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // In a real application, we would use fetch() or XMLHttpRequest
      // to send data to a server API endpoint here.
      alert(
        "Message Sent! Thank you for contacting Walk with May. We will be in touch shortly."
      );
      contactForm.reset();
    });
  }
});

// Note: Logic for 3D Model Viewer and AR/AI on shop.html
// will be in a separate, specialized JS file (e.g., 'shop-logic.js')
// and will require external libraries (Three.js, WebXR polyfills, etc.)
