(() => {
  const FRAME_COUNT = 300;
  const canvas = document.getElementById("sequence-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });
  const loader = document.getElementById("loader");
  const loaderProgress = document.getElementById("loader-progress");
  const loaderText = document.getElementById("loader-text");
  const header = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navMenu = document.querySelector(".nav-menu");

  const images = [];
  let loadedCount = 0;
  let currentFrame = 0;
  let targetFrame = 0;
  let lastDrawnFrame = -1;
  let isInitialDrawn = false;
  let lenisInstance = null;

  // Generate frame file path: ezgif-frame-001.png to ezgif-frame-300.png
  function getFramePath(index) {
    const frameNumber = String(index + 1).padStart(3, "0");
    return `frames/ezgif-frame-${frameNumber}.png`;
  }

  // Handle high-DPI canvas resizing
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    lastDrawnFrame = -1;
    drawFrame(Math.round(currentFrame));
  }

  // Draw frame ensuring face/head at the top is always 100% visible
  function drawFrame(frameIndex) {
    const clampedIndex = Math.min(FRAME_COUNT - 1, Math.max(0, frameIndex));
    const img = images[clampedIndex];

    if (!img || !img.complete || img.naturalWidth === 0) {
      return;
    }

    if (clampedIndex === lastDrawnFrame) {
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    let scale, renderWidth, renderHeight, offsetX, offsetY;

    if (window.innerWidth >= 992) {
      // Desktop / Widescreen:
      // Fit height so the full subject (face, head, torso) is in frame,
      // positioned to the right side like the reference image.
      scale = (canvasHeight / imgHeight) * 1.05;
      renderWidth = imgWidth * scale;
      renderHeight = imgHeight * scale;

      // Position subject on the right half so text on left has clear space
      offsetX = Math.max(
        canvasWidth * 0.42,
        canvasWidth - renderWidth - canvasWidth * 0.04,
      );
      // Top anchor ensures head & face are NEVER pushed off-screen
      offsetY = 0;
    } else {
      // Mobile / Tablet:
      // Fill width or height, center horizontally, anchor top so face is always visible
      scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      renderWidth = imgWidth * scale;
      renderHeight = imgHeight * scale;

      offsetX = (canvasWidth - renderWidth) / 2;
      // Top anchor ensures head & face are NEVER pushed off-screen
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);

    // Soft-fade the frame edges so the photo backdrop melts into the page gradient
    ctx.save();
    ctx.globalCompositeOperation = "destination-in";
    const fadeCx = offsetX + renderWidth * 0.58;
    const fadeCy = offsetY + renderHeight * 0.32;
    const fadeInner = Math.min(renderWidth, renderHeight) * 0.38;
    const fadeOuter = Math.max(renderWidth, renderHeight) * 0.82;
    const edgeFade = ctx.createRadialGradient(
      fadeCx,
      fadeCy,
      fadeInner,
      fadeCx,
      fadeCy,
      fadeOuter,
    );
    edgeFade.addColorStop(0, "rgba(0,0,0,1)");
    edgeFade.addColorStop(0.58, "rgba(0,0,0,1)");
    edgeFade.addColorStop(0.82, "rgba(0,0,0,0.5)");
    edgeFade.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = edgeFade;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.restore();

    lastDrawnFrame = clampedIndex;
  }

  // Calculate target frame from scroll position
  function updateScrollTarget() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      targetFrame = 0;
      return;
    }
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
    targetFrame = progress * (FRAME_COUNT - 1);

    // Update header style
    if (header) {
      header.classList.toggle("scrolled", scrollY > 40);
    }

    // Update active nav link based on scroll section
    updateActiveNavLink(scrollY);
  }

  // Active navigation link tracking
  function updateActiveNavLink(scrollY) {
    const sections = document.querySelectorAll(".section");
    const scrollMiddle = scrollY + window.innerHeight * 0.4;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollMiddle >= top && scrollMiddle < top + height) {
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }

  // Preload all 300 frames
  function preloadImages() {
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);

      img.onload = () => {
        loadedCount++;
        const percent = Math.round((loadedCount / FRAME_COUNT) * 100);

        if (loaderProgress) loaderProgress.style.width = `${percent}%`;
        if (loaderText) loaderText.textContent = `${percent}%`;

        // Render first frame immediately
        if (i === 0 && !isInitialDrawn) {
          isInitialDrawn = true;
          drawFrame(0);
        }

        if (loadedCount >= FRAME_COUNT) {
          onAllImagesLoaded();
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= FRAME_COUNT) {
          onAllImagesLoaded();
        }
      };

      images.push(img);
    }
  }

  function onAllImagesLoaded() {
    setTimeout(() => {
      if (loader) {
        loader.classList.add("loaded");
      }
    }, 200);
  }

  // Smooth lerp animation loop
  function animate() {
    const diff = targetFrame - currentFrame;

    if (Math.abs(diff) > 0.001) {
      currentFrame += diff * 0.1;
    } else {
      currentFrame = targetFrame;
    }

    drawFrame(Math.round(currentFrame));
    requestAnimationFrame(animate);
  }

  // Initialize Lenis smooth scroll
  function initLenis() {
    if (typeof Lenis !== "undefined") {
      lenisInstance = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });

      lenisInstance.on("scroll", () => {
        updateScrollTarget();
      });

      function lenisRaf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(lenisRaf);
      }
      requestAnimationFrame(lenisRaf);
    } else {
      window.addEventListener("scroll", updateScrollTarget, { passive: true });
    }
  }

  // Smooth scroll click handler for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          if (lenisInstance) {
            lenisInstance.scrollTo(targetElement);
          } else {
            targetElement.scrollIntoView({ behavior: "smooth" });
          }
          if (navMenu) navMenu.classList.remove("open");
        }
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // Close button inside mobile nav drawer
  const navCloseBtn = document.querySelector(".nav-close-btn");
  if (navCloseBtn && navMenu) {
    navCloseBtn.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  }

  // Handle WhatsApp Contact Form Submission
  const contactForm = document.getElementById("whatsapp-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      const textLines = [
        `*New Message from Portfolio Website*`,
        ``,
        `👤 *Name:* ${name}`,
        `📧 *Email:* ${email}`,
        `📌 *Subject:* ${subject}`,
        ``,
        `💬 *Message:*`,
        `${message}`,
      ];

      const fullMessage = textLines.join("\n");
      const whatsappUrl = `https://wa.me/923161701096?text=${encodeURIComponent(fullMessage)}`;
      window.open(whatsappUrl, "_blank");
    });
  }

  // Event Listeners
  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener("orientationchange", resizeCanvas, { passive: true });

  // Init
  resizeCanvas();
  preloadImages();
  initLenis();
  animate();
})();
