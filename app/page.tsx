"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

const FRAME_COUNT = 300;

const skills = [
  { label: "HTML5", percent: 90, dashoffset: 36.44 },
  { label: "CSS3", percent: 80, dashoffset: 72.88 },
  { label: "Tailwind CSS", percent: 85, dashoffset: 50.55 },
  { label: "JavaScript", percent: 95, dashoffset: 18.22 },
  { label: "REACT", percent: 85, dashoffset: 50.55 },
];

const services = [
  {
    title: "Web Application Development",
    desc: "Building performant, responsive, and secure web applications using React, HTML5, CSS3, Tailwind CSS, and clean component architectures.",
    tags: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "REACT"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="service-icon"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
  },
  {
    title: "Backend & API Architecture",
    desc: "Developing robust server-side APIs, RESTful services, database schemas, authentication workflows, and seamless integrations.",
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT",
      "bcrypt",
      "crypto",
      "nodemailer",
    ],
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="service-icon"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    ),
  },
  {
    title: "UI/UX & Frontend Engineering",
    desc: "Creating intuitive, accessible, and visually stunning digital products with micro-interactions, smooth canvas animations, and design system fidelity.",
    tags: ["Figma", "Design Systems", "Animations"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="service-icon"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
        <path d="M2 2l7.586 7.586"></path>
        <circle cx="11" cy="11" r="2"></circle>
      </svg>
    ),
  },
  {
    title: "Mobile App Development",
    desc: "Designing and crafting cross-platform mobile apps with Flutter, Firebase, and responsive mobile interfaces.",
    tags: ["Flutter", "Firebase", "Mobile UI"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="service-icon"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
    ),
  },
];

const projects = [
  {
    title: "Toothpedia",
    desc: "JavaScript and REACT based Dental Clinic Website with Google Maps embedment and a Contact Form leading directly to the clinic's WhatsApp.",
    tags: [
      "REACT",
      "JavaScript",
      "Google Maps",
      "WhatsApp Integration",
      "Booking System",
    ],
  },
  {
    title: "Aftab Associates",
    desc: "REACT-based architectural business website designed for professional portfolios and client engagement with Google Maps embedment and a Contact Form leading directly to their Official WhatsApp Number.",
    tags: [
      "REACT",
      "UI/UX",
      "JavaScript",
      "Google Maps",
      "WhatsApp Integration",
      "Form as an E-mail",
    ],
  },
  {
    title: "ORA Dental",
    desc: "Complete website & Flutter mobile app featuring Firebase backend, Google Maps integration, and appointment booking with Google Maps embedment and a Contact Form leading directly to the clinic's WhatsApp.",
    tags: [
      "REACT",
      "JavaScript",
      "Google Maps",
      "WhatsApp Integration",
      "Booking System",
      "Flutter",
      "Firebase",
    ],
  },
  {
    title: "SH Real Estate",
    desc: "Responsive Real Estate website built using HTML5, CSS3, JavaScript and REACT with Google Maps embedment and a Contact Form leading directly to their Official WhatsApp Number.",
    tags: [
      "HTML5",
      "CSS3",
      "REACT",
      "JavaScript",
      "Google Maps",
      "WhatsApp Integration",
    ],
  },
  {
    title: "Shopify Stores",
    desc: "Custom e-commerce solutions built for brands including Fitna-tural, BMSK, Renee Riviera, and Helmet Hair.",
    tags: ["Shopify", "E-commerce", "Theme Customization"],
  },
  {
    title: "ApkaDasterkhawan",
    desc: "Donation website platform built to facilitate charitable contributions and community support initiatives.",
    tags: ["Donation Platform", "Web Dev", "Community"],
  },
];

const sectionIds = [
  "hero",
  "about",
  "what-i-do",
  "projects",
  "resume",
  "contact",
];

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const loaderProgressRef = useRef<HTMLDivElement | null>(null);
  const loaderTextRef = useRef<HTMLDivElement | null>(null);
  const navMenuRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getFramePath = (index: number) => {
    const frameNumber = String(index + 1).padStart(3, "0");
    return `/frames/ezgif-frame-${frameNumber}.png`;
  };

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    lastDrawnFrameRef.current = -1;
    drawFrame(Math.round(currentFrameRef.current));
  };

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const clampedIndex = Math.min(FRAME_COUNT - 1, Math.max(0, frameIndex));
    const img = imagesRef.current[clampedIndex];

    if (!img || !img.complete || img.naturalWidth === 0) {
      return;
    }

    if (clampedIndex === lastDrawnFrameRef.current) {
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    let scale: number,
      renderWidth: number,
      renderHeight: number,
      offsetX: number,
      offsetY: number;

    if (window.innerWidth >= 992) {
      scale = (canvasHeight / imgHeight) * 1.05;
      renderWidth = imgWidth * scale;
      renderHeight = imgHeight * scale;
      offsetX = Math.max(
        canvasWidth * 0.42,
        canvasWidth - renderWidth - canvasWidth * 0.04,
      );
      offsetY = 0;
    } else {
      scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      renderWidth = imgWidth * scale;
      renderHeight = imgHeight * scale;
      offsetX = (canvasWidth - renderWidth) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);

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

    lastDrawnFrameRef.current = clampedIndex;
  };

  const updateActiveNavLink = (scrollY: number) => {
    const sections = document.querySelectorAll<HTMLElement>(".section");
    const scrollMiddle = scrollY + window.innerHeight * 0.4;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (id && scrollMiddle >= top && scrollMiddle < top + height) {
        setActiveSection(id);
      }
    });
  };

  const updateScrollTarget = () => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      targetFrameRef.current = 0;
      return;
    }
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
    targetFrameRef.current = progress * (FRAME_COUNT - 1);

    if (headerRef.current) {
      headerRef.current.classList.toggle("scrolled", scrollY > 40);
    }

    updateActiveNavLink(scrollY);
  };

  const animate = () => {
    const diff = targetFrameRef.current - currentFrameRef.current;

    if (Math.abs(diff) > 0.001) {
      currentFrameRef.current += diff * 0.1;
    } else {
      currentFrameRef.current = targetFrameRef.current;
    }

    drawFrame(Math.round(currentFrameRef.current));
    requestAnimationFrame(animate);
  };

  const preloadImages = () => {
    let loadedCount = 0;
    let isInitialDrawn = false;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);

      img.onload = () => {
        loadedCount++;
        const percent = Math.round((loadedCount / FRAME_COUNT) * 100);

        if (loaderProgressRef.current) {
          loaderProgressRef.current.style.width = `${percent}%`;
        }
        if (loaderTextRef.current) {
          loaderTextRef.current.textContent = `${percent}%`;
        }

        if (i === 0 && !isInitialDrawn) {
          isInitialDrawn = true;
          drawFrame(0);
        }

        if (loadedCount >= FRAME_COUNT) {
          setTimeout(() => {
            if (loaderRef.current) {
              loaderRef.current.classList.add("loaded");
            }
          }, 200);
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= FRAME_COUNT) {
          setTimeout(() => {
            if (loaderRef.current) {
              loaderRef.current.classList.add("loaded");
            }
          }, 200);
        }
      };

      imagesRef.current.push(img);
    }
  };

  const initLenis = () => {
    try {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;

      lenis.on("scroll", () => {
        updateScrollTarget();
      });

      const lenisRaf = (time: number) => {
        lenis.raf(time);
        requestAnimationFrame(lenisRaf);
      };
      requestAnimationFrame(lenisRaf);
    } catch {
      window.addEventListener("scroll", updateScrollTarget, { passive: true });
    }
  };

  const scrollToSection = (targetId: string) => {
    if (targetId && targetId.startsWith("#")) {
      const targetElement = document.querySelector(
        targetId,
      ) as HTMLElement | null;
      if (targetElement) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetElement);
        } else {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
        setMobileMenuOpen(false);
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (
      form.querySelector("#contact-name") as HTMLInputElement
    ).value.trim();
    const email = (
      form.querySelector("#contact-email") as HTMLInputElement
    ).value.trim();
    const subject = (
      form.querySelector("#contact-subject") as HTMLInputElement
    ).value.trim();
    const message = (
      form.querySelector("#contact-message") as HTMLTextAreaElement
    ).value.trim();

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
  };

  useEffect(() => {
    resizeCanvas();
    preloadImages();
    initLenis();
    animate();

    const handleResize = () => resizeCanvas();
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("orientationchange", handleResize, {
      passive: true,
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      window.removeEventListener("scroll", updateScrollTarget);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="sequence-canvas"></canvas>
      <div className="canvas-overlay"></div>

      <div ref={loaderRef} id="loader" className="loader">
        <div className="loader-content">
          <div className="loader-bar-bg">
            <div
              ref={loaderProgressRef}
              id="loader-progress"
              className="loader-bar-fill"
            ></div>
          </div>
          <div ref={loaderTextRef} id="loader-text" className="loader-text">
            0%
          </div>
        </div>
      </div>

      <header ref={headerRef as any} className="header">
        <div className="header-container">
          <div className="logo">
            <button
              onClick={() => scrollToSection("#hero")}
              className="logo-link"
              style={{ border: "none", background: "none", cursor: "pointer" }}
            >
              <span className="logo-title">— Muhammad Ahmad —</span>
              <span className="logo-sub">
                Software Engineer & Web Developer
              </span>
            </button>
          </div>
          <nav
            ref={navMenuRef as any}
            className={`nav-menu ${mobileMenuOpen ? "open" : ""}`}
          >
            <button
              className="nav-close-btn"
              aria-label="Close Navigation"
              onClick={() => setMobileMenuOpen(false)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            {sectionIds.map((id) => {
              const labels: Record<string, string> = {
                hero: "Home",
                about: "About me",
                "what-i-do": "What I Do",
                projects: "Projects",
                resume: "My Resume",
                contact: "Contact Me",
              };
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(`#${id}`)}
                  className={`nav-link ${activeSection === id ? "active" : ""}`}
                >
                  {labels[id]}
                </button>
              );
            })}
          </nav>
          <button
            className="mobile-toggle"
            aria-label="Toggle Navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main className="content-layer">
        <section id="hero" className="section hero-section">
          <div className="container hero-content">
            <div className="hero-left">
              <span className="sub-heading">I am Muhammad Ahmad</span>
              <h1 className="main-heading">
                Software Engineer & Web Developer
                <span className="cursor">|</span>
              </h1>

              <div className="location-grid">
                <div className="location-item">
                  <h3 className="location-title">Islamabad</h3>
                  <p className="location-desc">Islamabad, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-indicator">
            <div className="mouse-icon">
              <div className="wheel"></div>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container about-content">
            <h2 className="section-title">About Me</h2>
            <div className="red-line"></div>

            <p className="about-description">
              I am a website designer and software engineer from Pakistan, with
              a strong focus in UI/UX design and modern application development.
              I love to get new experiences and always learn from my
              surroundings. I&apos;ve built scalable web and mobile applications
              with high attention to performance, clean architecture, and
              seamless user experiences. Looking forward to exciting
              opportunities and challenges.
            </p>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div key={skill.label} className="skill-item">
                  <div className="circle-progress">
                    <svg className="progress-ring" width="130" height="130">
                      <circle
                        className="progress-ring-bg"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="3"
                        fill="transparent"
                        r="58"
                        cx="65"
                        cy="65"
                      />
                      <circle
                        className="progress-ring-circle"
                        stroke="#ff2a2a"
                        strokeWidth="3"
                        strokeDasharray="364.42"
                        strokeDashoffset={skill.dashoffset}
                        strokeLinecap="round"
                        fill="transparent"
                        r="58"
                        cx="65"
                        cy="65"
                      />
                    </svg>
                    <div className="percent-value">{skill.percent}%</div>
                  </div>
                  <span className="skill-label">{skill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="what-i-do" className="section services-section">
          <div className="container services-content">
            <h2 className="section-title">What I Do</h2>
            <div className="red-line"></div>
            <p className="section-subtitle">
              Delivering high-quality, modern digital solutions tailored to
              solve complex problems and elevate user experiences.
            </p>

            <div className="services-grid">
              {services.map((service) => (
                <div key={service.title} className="service-card">
                  <div className="service-icon-box">{service.icon}</div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.desc}</p>
                  <ul className="service-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container projects-content">
            <h2 className="section-title">Projects</h2>
            <div className="red-line"></div>
            <p className="section-subtitle">
              A showcase of my recent web applications, mobile apps, e-commerce
              stores, and digital platforms.
            </p>

            <div className="services-grid">
              {projects.map((project) => (
                <div key={project.title} className="service-card">
                  <h3 className="service-title">{project.title}</h3>
                  <p className="service-desc">{project.desc}</p>
                  <ul className="service-tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="section resume-section">
          <div className="container resume-content">
            <h2 className="section-title">My Resume</h2>
            <div className="red-line"></div>
            <p className="section-subtitle">
              A comprehensive summary of my professional experience, education,
              and technical qualifications.
            </p>

            <div className="resume-download-box">
              <a
                href="/Muhammad_Ahmad_Resume.pdf"
                download="Muhammad_Ahmad_Resume.pdf"
                className="btn-download-resume"
                title="Download Muhammad Ahmad Original Resume (PDF)"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="btn-download-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Download Original Resume (PDF)</span>
              </a>
            </div>

            <div className="resume-grid">
              <div className="resume-block">
                <div className="block-header">
                  <svg
                    viewBox="0 0 24 24"
                    className="block-icon"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="2"
                      y="7"
                      width="20"
                      height="14"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                  <h3 className="resume-category">Experience</h3>
                </div>

                <div className="timeline-item">
                  <span className="timeline-period">August 2026 — Present</span>
                  <h4 className="timeline-title">MERN Stack Intern</h4>
                  <span className="timeline-company">Internship</span>
                  <p className="timeline-desc">
                    Polished My Frontend and Backend Skills
                  </p>
                </div>

                <div className="timeline-item">
                  <span className="timeline-period">2023 — Present</span>
                  <h4 className="timeline-title">
                    Freelance Website & Mobile App Developer
                  </h4>
                  <span className="timeline-company">
                    Freelance / Full-Stack
                  </span>
                  <p className="timeline-desc">
                    Delivered 10+ client projects including websites, Shopify
                    stores, and Flutter apps. Focused on responsive UI,
                    performance, and client satisfaction.
                  </p>
                </div>

                <div className="timeline-item">
                  <span className="timeline-period">Jun 2024 — Sep 2024</span>
                  <h4 className="timeline-title">Shopify Intern</h4>
                  <span className="timeline-company">
                    Noor Ahmed E-commerce Solutions
                  </span>
                  <p className="timeline-desc">
                    Store setup, theme customization, and performance
                    optimization for e-commerce platforms.
                  </p>
                </div>
              </div>

              <div className="resume-block">
                <div className="block-header">
                  <svg
                    viewBox="0 0 24 24"
                    className="block-icon"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                  </svg>
                  <h3 className="resume-category">Education</h3>
                </div>

                <div className="timeline-item">
                  <span className="timeline-period">2021 — 2026</span>
                  <h4 className="timeline-title">
                    Bachelor of Science in Software Engineering
                  </h4>
                  <span className="timeline-company">
                    Sir Syed CASE Institute of Technology / Islamabad, Pakistan
                  </span>
                  <p className="timeline-desc">
                    Core competencies in Algorithms, Data Structures, Web
                    Technologies, Database Systems, and Software Architecture.
                  </p>
                </div>

                <div className="timeline-item">
                  <span className="timeline-period">Career Goal</span>
                  <h4 className="timeline-title">Full Stack Developer</h4>
                  <p className="timeline-desc">
                    To become a professional Full Stack Developer and build
                    scalable, high-quality web applications while continuously
                    improving software engineering skills.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="quote" className="section quote-section">
          <div className="container quote-content">
            <div className="quote-icon">”</div>
            <blockquote className="quote-text">
              It Seems Impossible Until You Do It!
            </blockquote>
            <div className="quote-author">
              <span className="author-line"></span>
              <span className="author-name">Muhammad Ahmad</span>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-content">
            <h2 className="section-title">Contact Me</h2>
            <div className="red-line"></div>
            <p className="section-subtitle">
              Have a project in mind or looking for a skilled software engineer?
              Let&apos;s connect on WhatsApp or send a message below.
            </p>

            <div className="contact-grid">
              <div className="contact-info-pane">
                <div className="info-card">
                  <div className="info-icon-wrapper">
                    <svg
                      viewBox="0 0 24 24"
                      className="info-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h4 className="info-label">Email</h4>
                    <a
                      href="mailto:muhammadahmad2002007@gmail.com"
                      className="info-val"
                    >
                      muhammadahmad2002007@gmail.com
                    </a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon-wrapper">
                    <svg
                      viewBox="0 0 24 24"
                      className="info-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="info-label">WhatsApp / Phone</h4>
                    <a
                      href="https://wa.me/923161701096"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="info-val"
                    >
                      0316-1701096
                    </a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon-wrapper">
                    <svg
                      viewBox="0 0 24 24"
                      className="info-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div>
                    <h4 className="info-label">Location</h4>
                    <p className="info-val">Islamabad, Pakistan</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon-wrapper">
                    <svg
                      viewBox="0 0 24 24"
                      className="info-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </div>
                  <div>
                    <h4 className="info-label">LinkedIn</h4>
                    <a
                      href="https://www.linkedin.com/in/muhammad-ahmad-41239829b/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="info-val"
                    >
                      linkedin.com/in/muhammad-ahmad
                    </a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon-wrapper">
                    <svg
                      viewBox="0 0 24 24"
                      className="info-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="2"
                        y="7"
                        width="20"
                        height="14"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="info-label">Portfolio</h4>
                    <a
                      href="https://muhammad-ahmad-portfolio-1096.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="info-val"
                    >
                      My Portfolio
                    </a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon-wrapper">
                    <svg
                      viewBox="0 0 24 24"
                      className="info-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h4 className="info-label">Status</h4>
                    <p className="info-val info-status">
                      <span className="status-dot"></span> Available for
                      Projects
                    </p>
                  </div>
                </div>
              </div>

              <div className="contact-form-pane">
                <form
                  id="whatsapp-contact-form"
                  className="contact-form"
                  onSubmit={handleFormSubmit}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        className="form-input"
                        placeholder="Enter your Name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        className="form-input"
                        placeholder="Enter your E-mail"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject" className="form-label">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      className="form-input"
                      placeholder="Enter Subject"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      className="form-textarea"
                      rows={5}
                      placeholder="Describe your project, goals, or questions..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-submit">
                    <span>Send to WhatsApp</span>
                    <svg
                      viewBox="0 0 24 24"
                      className="btn-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container footer-content">
            <p>© 2026 Muhammad Ahmad. All rights reserved.</p>
            <button
              onClick={() => scrollToSection("#hero")}
              className="back-to-top"
            >
              Back to Top ↑
            </button>
          </div>
        </footer>
      </main>
    </>
  );
}
