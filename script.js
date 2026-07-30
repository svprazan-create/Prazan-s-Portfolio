/**
 * ==========================================================================
 * Prazan S V - Personal Portfolio JavaScript (Vanilla JS ES6+)
 * Hand-crafted with smooth scroll, typing effects, filters & glass modals
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive features
  initThemeToggle();
  initTypingEffect();
  initNavbarAndScrollProgress();
  initMobileMenu();
  initScrollReveal();
  initStatCounters();
  initSkillBarsAndFilter();
  initModalsAndLightboxes();
  initContactForm();
  initBackToTop();
});

/* -------------------------------------------------------------------------- */
/* 1. Typing Animation in Hero Section                                         */
/* -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = [
    'Artificial Intelligence and Data Science',
    'Full Stack Web Developer',
    'Data Science & NLP Enthusiast',
    'Problem Solver & Innovation Builder'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 45;
  const pauseTime = 1800;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let currentSpeed = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      currentSpeed = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      currentSpeed = 400;
    }

    setTimeout(type, currentSpeed);
  }

  type();
}

/* -------------------------------------------------------------------------- */
/* 2. Sticky Navbar, Scroll Progress & Active Section Observer                 */
/* -------------------------------------------------------------------------- */
function initNavbarAndScrollProgress() {
  const header = document.querySelector('.header');
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header blur background on scroll
    if (scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    // Scroll progress bar width
    if (progressBar) {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      progressBar.style.width = scrolled + '%';
    }
  });

  // Active section observer
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* -------------------------------------------------------------------------- */
/* 3. Mobile Navigation Drawer Toggle                                         */
/* -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const overlay = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('mobile-close');
  const mobileLinks = overlay?.querySelectorAll('.nav-link');

  function openMenu() {
    overlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay?.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  toggleBtn?.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);

  mobileLinks?.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* -------------------------------------------------------------------------- */
/* 4. Scroll Reveal Animations                                                */
/* -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* -------------------------------------------------------------------------- */
/* 5. Stat Counter Numbers Animation                                          */
/* -------------------------------------------------------------------------- */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let counted = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target') || '0', 10);
          const suffix = stat.getAttribute('data-suffix') || '';
          let count = 0;
          const speed = Math.ceil(target / 40);

          const updateCount = () => {
            count += speed;
            if (count >= target) {
              stat.textContent = target + suffix;
            } else {
              stat.textContent = count + suffix;
              setTimeout(updateCount, 30);
            }
          };

          updateCount();
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats-grid');
  if (statsSection) observer.observe(statsSection);
}

/* -------------------------------------------------------------------------- */
/* 6. Skills Progress Bars & Category Filter                                   */
/* -------------------------------------------------------------------------- */
function initSkillBarsAndFilter() {
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const filterBtns = document.querySelectorAll('.skills-filter .filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  // Skill Bar Animation Observer
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.skill-bar-fill');
        bars.forEach(bar => {
          const progress = bar.getAttribute('data-progress');
          if (progress) {
            bar.style.width = progress + '%';
          }
        });
      }
    });
  }, { threshold: 0.2 });

  skillCards.forEach(card => skillObserver.observe(card));

  // Category Filter Handling
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 7. Modals (Projects, Certificates & Resume)                                */
/* -------------------------------------------------------------------------- */
function initModalsAndLightboxes() {
  const modalOverlay = document.getElementById('global-modal');
  const modalClose = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  function openModal(title, contentHTML) {
    if (!modalOverlay || !modalTitle || !modalBody) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = contentHTML;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Project Details Triggers
  document.querySelectorAll('[data-project-details]').forEach(button => {
    button.addEventListener('click', () => {
      const projectId = button.getAttribute('data-project-details');
      showProjectDetailsModal(projectId, openModal);
    });
  });

  // Certificate Lightbox Triggers
  document.querySelectorAll('[data-cert-view]').forEach(button => {
    button.addEventListener('click', () => {
      const certTitle = button.getAttribute('data-cert-title') || 'Certificate';
      const certIssuer = button.getAttribute('data-cert-issuer') || 'Issuing Organization';
      const certId = button.getAttribute('data-cert-id') || 'VERIFIED-CREDENTIAL';
      const certImg = button.getAttribute('data-cert-img');

      const imageHtml = certImg ? `
        <div style="margin-bottom: 20px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 8px 24px rgba(0,0,0,0.5);">
          <img src="${certImg}" alt="${certTitle}" style="width: 100%; height: auto; display: block; border-radius: 12px;" />
        </div>
      ` : `
        <div style="width: 80px; height: 80px; background: rgba(59,130,246,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto; color: #60a5fa; font-size: 2.2rem;">
          <i class="fa-solid fa-award"></i>
        </div>
      `;

      const html = `
        <div style="text-align: center; padding: 10px;">
          ${imageHtml}
          <h3 style="font-size: 1.4rem; color: #fff; margin-bottom: 8px;">${certTitle}</h3>
          <p style="color: #60a5fa; font-weight: 600; margin-bottom: 16px;">Issued by ${certIssuer}</p>
          <div style="background: rgba(15,23,42,0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 16px; text-align: left; margin-bottom: 20px;">
            <p style="color: #cbd5e1; margin-bottom: 8px; font-size: 0.9rem;">
              <i class="fa-solid fa-circle-check" style="color: #10b981; margin-right: 8px;"></i>
              Verified Credential Authenticated
            </p>
            <p style="font-family: var(--font-code); color: #94a3b8; font-size: 0.85rem;">Credential ID: <span style="color: #3b82f6;">${certId}</span></p>
          </div>
          <a href="${certImg || '#'}" target="_blank" class="btn btn-primary" style="width: 100%;">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Open High-Res Certificate
          </a>
        </div>
      `;
      openModal(certTitle, html);
    });
  });

  // Resume Download Button Trigger
  const resumeBtn = document.getElementById('download-resume-btn');
  resumeBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    triggerResumeDownloadModal(openModal);
  });
}

/* Project Details Modal Content Generator */
function showProjectDetailsModal(projectId, openModal) {
  let title = '';
  let html = '';

  if (projectId === 'crime-prediction') {
    title = 'AI Crime Pattern Prediction & Investigation Assistant';
    html = `
      <div>
        <p style="color: #cbd5e1; line-height: 1.7; margin-bottom: 20px;">
          An advanced machine learning decision support platform built to assist law enforcement agencies in identifying crime hotspots, analyzing incident textual reports using NLP, and forecasting spatial-temporal crime occurrences.
        </p>
        <h4 style="color: #60a5fa; font-size: 1.1rem; margin-bottom: 12px;">Key Highlights & Architecture</h4>
        <ul style="color: #94a3b8; padding-left: 20px; line-height: 1.8; margin-bottom: 20px; list-style: disc;">
          <li>Trained Random Forest & XGBoost classifiers on 500,000+ incident logs with 91.2% prediction precision.</li>
          <li>Integrated TF-IDF & BERT NLP transformers to parse unstructured officer reports into structured crime taxonomies.</li>
          <li>Built interactive spatial Leaflet maps with real-time heatmaps for predictive patrol planning.</li>
          <li>Backend REST APIs powered by FastAPI with async query execution.</li>
        </ul>
        <div style="display: flex; gap: 12px; margin-top: 24px;">
          <a href="https://github.com/prazansv" target="_blank" class="btn btn-secondary" style="flex: 1;">
            <i class="fa-brands fa-github"></i> GitHub Code
          </a>
          <button onclick="showToast('Simulating AI Crime Live Playground...');" class="btn btn-primary" style="flex: 1;">
            <i class="fa-solid fa-play"></i> Launch Demo
          </button>
        </div>
      </div>
    `;
  } else if (projectId === 'aqi-monitor') {
    title = 'Global Air Quality Index (AQI) Real-time Monitor';
    html = `
      <div>
        <p style="color: #cbd5e1; line-height: 1.7; margin-bottom: 20px;">
          Comprehensive environmental telemetry platform delivering real-time AQI metrics, PM2.5/PM10 particle distribution analysis, and 7-day predictive AI health advisory trends for over 1,000 cities worldwide.
        </p>
        <h4 style="color: #60a5fa; font-size: 1.1rem; margin-bottom: 12px;">Core Capabilities</h4>
        <ul style="color: #94a3b8; padding-left: 20px; line-height: 1.8; margin-bottom: 20px; list-style: disc;">
          <li>Real-time weather & pollution API integration with automated caching layer.</li>
          <li>Chart.js multi-axis charts visualizing pollutant trends vs air quality standards.</li>
          <li>Automated health alert system categorizing AQI levels (Good, Moderate, Unhealthy, Hazardous).</li>
          <li>Responsive glassmorphic UI optimized for mobile touch interaction.</li>
        </ul>
        <div style="display: flex; gap: 12px; margin-top: 24px;">
          <a href="https://github.com/prazansv" target="_blank" class="btn btn-secondary" style="flex: 1;">
            <i class="fa-brands fa-github"></i> Repository
          </a>
          <button onclick="showToast('Fetching Live City AQI Data...');" class="btn btn-primary" style="flex: 1;">
            <i class="fa-solid fa-globe"></i> Open Live App
          </button>
        </div>
      </div>
    `;
  } else if (projectId === 'spam-detector') {
    title = 'Email Spam Detection with Deep Learning & NLP';
    html = `
      <div>
        <p style="color: #cbd5e1; line-height: 1.7; margin-bottom: 20px;">
          Intelligent cybersecurity application utilizing deep neural networks to detect phishing attempts, spam emails, and malicious URL attachments with real-time classification speed.
        </p>
        <h4 style="color: #60a5fa; font-size: 1.1rem; margin-bottom: 12px;">Technical Specs</h4>
        <ul style="color: #94a3b8; padding-left: 20px; line-height: 1.8; margin-bottom: 20px; list-style: disc;">
          <li>Compared Naive Bayes, Support Vector Machines, and LSTM Neural Networks.</li>
          <li>Achieved 98.4% test set accuracy with minimal false positive rates.</li>
          <li>Custom pre-processing pipeline: Lemmatization, Stop-word removal, TF-IDF vectorization.</li>
          <li>Simple web interface allowing users to paste email headers/content for instant prediction.</li>
        </ul>
        <div style="display: flex; gap: 12px; margin-top: 24px;">
          <a href="https://github.com/prazansv" target="_blank" class="btn btn-secondary" style="flex: 1;">
            <i class="fa-brands fa-github"></i> Source Code
          </a>
          <button onclick="showToast('Live Classifier Demo Ready');" class="btn btn-primary" style="flex: 1;">
            <i class="fa-solid fa-shield-halved"></i> Test Model
          </button>
        </div>
      </div>
    `;
  } else if (projectId === 'semester-swap') {
    title = 'SemesterSwap Marketplace - Campus P2P Exchange';
    html = `
      <div>
        <p style="color: #cbd5e1; line-height: 1.7; margin-bottom: 20px;">
          Peer-to-peer university campus marketplace designed for college students to trade, buy, and sell textbooks, electronics, and study resources safely within verified student networks.
        </p>
        <h4 style="color: #60a5fa; font-size: 1.1rem; margin-bottom: 12px;">Platform Architecture</h4>
        <ul style="color: #94a3b8; padding-left: 20px; line-height: 1.8; margin-bottom: 20px; list-style: disc;">
          <li>Node.js & Express RESTful API backend with JWT student domain authentication.</li>
          <li>MongoDB & Supabase database schema for real-time listings, categories, and messaging.</li>
          <li>Client-side search with multi-parameter filtering (course code, price, condition).</li>
          <li>Clean mobile-first web interface designed with Vanilla JS and CSS Grid.</li>
        </ul>
        <div style="display: flex; gap: 12px; margin-top: 24px;">
          <a href="https://github.com/prazansv" target="_blank" class="btn btn-secondary" style="flex: 1;">
            <i class="fa-brands fa-github"></i> GitHub Repo
          </a>
          <button onclick="showToast('Campus Marketplace Loaded');" class="btn btn-primary" style="flex: 1;">
            <i class="fa-solid fa-store"></i> Visit Platform
          </button>
        </div>
      </div>
    `;
  }

  openModal(title, html);
}

/* Resume Download Generator Modal */
function triggerResumeDownloadModal(openModal) {
  const resumeContent = `
    <div style="color: #cbd5e1; max-height: 70vh; overflow-y: auto; padding-right: 8px;">
      <div style="background: rgba(15,23,42,0.9); border: 1px solid rgba(59,130,246,0.3); border-radius: 12px; padding: 24px; margin-bottom: 20px;">
        <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 12px; margin-bottom: 16px;">
          <h3 style="color: #fff; font-size: 1.6rem; margin-bottom: 4px; letter-spacing: 1px;">PRAZAN SV</h3>
          <p style="color: #60a5fa; font-size: 0.88rem; font-weight: 500;">
            <i class="fa-solid fa-phone"></i> +91-8778254339 &nbsp;|&nbsp; 
            <i class="fa-solid fa-envelope"></i> svprazan@gmail.com &nbsp;|&nbsp; 
            <i class="fa-solid fa-location-dot"></i> Coimbatore, Tamil Nadu &nbsp;|&nbsp; 
            <i class="fa-brands fa-linkedin"></i> linkedin.com/in/prazan-s-v &nbsp;|&nbsp; 
            <i class="fa-brands fa-github"></i> github.com/prazansv
          </p>
        </div>

        <div style="margin-bottom: 16px;">
          <h4 style="color: #38bdf8; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px dashed rgba(56,189,248,0.3); padding-bottom: 4px; margin-bottom: 8px;">Summary</h4>
          <p style="font-size: 0.88rem; line-height: 1.5; color: #e2e8f0;">
            AI & Data Science undergraduate building scalable, production-ready applications with Java, Python, and modern full-stack technologies (React, Node.js, FastAPI). Proven ability to design secure APIs, integrate AI capabilities, and ship deployed applications from concept to production.
          </p>
        </div>

        <div style="margin-bottom: 16px;">
          <h4 style="color: #38bdf8; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px dashed rgba(56,189,248,0.3); padding-bottom: 4px; margin-bottom: 8px;">Education</h4>
          <p style="font-size: 0.88rem; color: #fff; font-weight: 600; margin-bottom: 2px;">KPR Institute of Engineering and Technology, Coimbatore <span style="float: right; color: #94a3b8; font-weight: normal;">2024 - 2028</span></p>
          <p style="font-size: 0.85rem; color: #94a3b8;">B.Tech - Artificial Intelligence and Data Science <span style="float: right;">CGPA: 7.8</span></p>
        </div>

        <div style="margin-bottom: 16px;">
          <h4 style="color: #38bdf8; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px dashed rgba(56,189,248,0.3); padding-bottom: 4px; margin-bottom: 8px;">Skills Summary</h4>
          <ul style="font-size: 0.85rem; color: #cbd5e1; padding-left: 18px; margin: 0; line-height: 1.6;">
            <li><strong>Generative AI:</strong> RAG, LangChain, LLM Integration (Claude, Gemini, Groq), Semantic Search, OCR</li>
            <li><strong>Frontend Development:</strong> HTML, CSS (Bootstrap), React, TypeScript</li>
            <li><strong>Backend Development:</strong> Node.js, Express.js</li>
            <li><strong>Programming Languages:</strong> Java, Python, JavaScript</li>
            <li><strong>Version Control / Tools:</strong> Git, GitHub, Vercel</li>
            <li><strong>Databases:</strong> MySQL, MongoDB</li>
          </ul>
        </div>

        <div style="margin-bottom: 16px;">
          <h4 style="color: #38bdf8; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px dashed rgba(56,189,248,0.3); padding-bottom: 4px; margin-bottom: 8px;">Professional Experience</h4>
          <p style="font-size: 0.88rem; color: #fff; font-weight: 600; margin-bottom: 2px;">CodSoft — Artificial Intelligence Intern <span style="float: right; color: #94a3b8; font-weight: normal;">Nov 2025 – Dec 2025</span></p>
          <ul style="font-size: 0.84rem; color: #cbd5e1; padding-left: 18px; margin: 4px 0 0 0; line-height: 1.5;">
            <li>Practical experience designing AI applications using Python & machine learning libraries.</li>
            <li>Data preprocessing, feature engineering, supervised learning algorithms & complete ML lifecycle.</li>
            <li>Built predictive models and intelligent automation solutions with Pandas, NumPy, Scikit-learn, and Matplotlib.</li>
          </ul>
        </div>

        <div style="margin-bottom: 16px;">
          <h4 style="color: #38bdf8; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px dashed rgba(56,189,248,0.3); padding-bottom: 4px; margin-bottom: 8px;">Projects</h4>
          <p style="font-size: 0.86rem; color: #fff; font-weight: 600; margin-bottom: 2px;">1. Email Spam Detection</p>
          <p style="font-size: 0.83rem; color: #cbd5e1; margin-bottom: 6px;">NLP & ML application built with Python, Scikit-learn, Pandas, Streamlit & TF-IDF vectorization for real-time and batch spam classification.</p>
          <p style="font-size: 0.86rem; color: #fff; font-weight: 600; margin-bottom: 2px;">2. Global Air Quality Index</p>
          <p style="font-size: 0.83rem; color: #cbd5e1;">Full-stack web application monitoring & predicting air quality built with FastAPI, React, and Supabase featuring interactive AQI dashboards.</p>
        </div>

        <div>
          <h4 style="color: #38bdf8; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px dashed rgba(56,189,248,0.3); padding-bottom: 4px; margin-bottom: 8px;">Certifications</h4>
          <ul style="font-size: 0.84rem; color: #cbd5e1; padding-left: 18px; margin: 0; line-height: 1.5;">
            <li>Practical Cyber Security for Cyber Security Practitioners (ELITE) – NPTEL (IIT Kanpur)</li>
            <li>Business Intelligence Analytics (ELITE) – NPTEL (IIT Roorkee)</li>
          </ul>
        </div>
      </div>

      <div style="display: flex; gap: 12px;">
        <button onclick="downloadResumeFile();" class="btn btn-primary" style="flex: 1;">
          <i class="fa-solid fa-file-pdf"></i> Save / Print PDF Resume
        </button>
        <button onclick="downloadResumeTextFile();" class="btn btn-secondary">
          <i class="fa-solid fa-download"></i> Download Text
        </button>
      </div>
    </div>
  `;

  openModal('PRAZAN SV — Resume Preview', resumeContent);
}

// Function to print / download PDF Resume
window.downloadResumeFile = function() {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    showToast('Please allow popups to download/print the PDF resume.');
    return;
  }

  const printableHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>PRAZAN SV - Resume</title>
      <style>
        @page { size: A4; margin: 15mm; }
        body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #1e293b; line-height: 1.45; margin: 0; padding: 10px; font-size: 10.5pt; }
        h1 { text-align: center; font-size: 22pt; margin: 0 0 6px 0; color: #0f172a; text-transform: uppercase; letter-spacing: 1px; }
        .contact-info { text-align: center; font-size: 9.5pt; color: #475569; margin-bottom: 14px; }
        .contact-info a { color: #0284c7; text-decoration: none; }
        h2 { font-size: 11pt; text-transform: uppercase; color: #0369a1; border-bottom: 1.5px solid #0284c7; padding-bottom: 3px; margin: 14px 0 8px 0; letter-spacing: 0.5px; }
        .flex-row { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 2px; }
        .sub-text { font-size: 9.5pt; color: #475569; margin-bottom: 6px; }
        ul { margin: 4px 0 8px 0; padding-left: 18px; }
        li { margin-bottom: 3px; }
        p { margin: 4px 0; }
      </style>
    </head>
    <body>
      <h1>PRAZAN SV</h1>
      <div class="contact-info">
        +91-8778254339 &nbsp;|&nbsp; svprazan@gmail.com &nbsp;|&nbsp; Coimbatore, Tamil Nadu &nbsp;|&nbsp; linkedin.com/in/prazan-s-v &nbsp;|&nbsp; github.com/prazansv
      </div>

      <h2>SUMMARY</h2>
      <p>AI & Data Science undergraduate building scalable, production-ready applications with Java, Python, and modern full-stack technologies (React, Node.js, FastAPI). Proven ability to design secure APIs, integrate AI capabilities, and ship deployed applications from concept to production.</p>

      <h2>EDUCATION</h2>
      <div class="flex-row">
        <span>KPR Institute of Engineering and Technology, Coimbatore</span>
        <span>2024 - 2028</span>
      </div>
      <div class="sub-text">B.Tech - Artificial Intelligence and Data Science <span style="float: right;">CGPA: 7.8</span></div>

      <h2>SKILLS SUMMARY</h2>
      <ul>
        <li><strong>Generative AI:</strong> RAG, LangChain, LLM Integration (Claude, Gemini, Groq), Semantic Search, OCR</li>
        <li><strong>Frontend Development:</strong> HTML, CSS (Bootstrap), React, TypeScript</li>
        <li><strong>Backend Development:</strong> Node.js, Express.js</li>
        <li><strong>Programming Languages:</strong> Java, Python, JavaScript</li>
        <li><strong>Version Control / Tools:</strong> Git, GitHub, Vercel</li>
        <li><strong>Databases:</strong> MySQL, MongoDB</li>
      </ul>

      <h2>PROFESSIONAL EXPERIENCE</h2>
      <div class="flex-row">
        <span>CodSoft — Artificial Intelligence Intern</span>
        <span>Nov 2025 – Dec 2025</span>
      </div>
      <ul>
        <li>Gained practical experience in designing and developing AI-based applications using Python and popular machine learning libraries.</li>
        <li>Worked on tasks involving data preprocessing, feature engineering, model training, and performance evaluation to strengthen understanding of supervised learning algorithms and complete ML lifecycle.</li>
        <li>Implemented AI projects such as predictive models and intelligent automation solutions using Python, Pandas, NumPy, Scikit-learn, and Matplotlib.</li>
        <li>Enhanced problem-solving abilities, analytical thinking, debugging, and model optimization within project deadlines.</li>
      </ul>

      <h2>PROJECTS</h2>
      <div class="flex-row">
        <span>Email Spam Detection</span>
      </div>
      <ul>
        <li>Intelligent machine learning application classifying emails as spam or ham using NLP, built with Python, Scikit-learn, Pandas, and Streamlit.</li>
        <li>Preprocesses email text and extracts features using TF-IDF Vectorization for real-time classification, precision/recall evaluation, and batch processing.</li>
      </ul>

      <div class="flex-row" style="margin-top: 6px;">
        <span>Global Air Quality Index</span>
      </div>
      <ul>
        <li>Full-stack web application monitoring and forecasting real-time air quality data worldwide using FastAPI, React, and Supabase.</li>
        <li>Features interactive AQI dashboards, pollutant trend analysis, historical data visualization, and AI-powered pollution alerts.</li>
      </ul>

      <h2>CERTIFICATIONS</h2>
      <ul>
        <li><strong>Practical Cyber Security for Cyber Security Practitioners (ELITE)</strong> – NPTEL (IIT Kanpur)</li>
        <li><strong>Business Intelligence Analytics (ELITE)</strong> – NPTEL (IIT Roorkee)</li>
      </ul>

      <script>
        window.onload = function() {
          window.print();
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(printableHTML);
  printWindow.document.close();
  showToast('Opening Resume PDF for print/download...');
};

// Text resume fallback helper
window.downloadResumeTextFile = function() {
  const resumeText = `================================================================
PRAZAN SV — CURRICULUM VITAE
+91-8778254339 | svprazan@gmail.com | Location: Coimbatore, Tamil Nadu
LinkedIn: linkedin.com/in/prazan-s-v | GitHub: github.com/prazansv
================================================================

SUMMARY:
AI & Data Science undergraduate building scalable, production-ready applications with Java, Python, and modern full-stack technologies (React, Node.js, FastAPI). Proven ability to design secure APIs, integrate AI capabilities, and ship deployed applications from concept to production.

EDUCATION:
KPR Institute of Engineering and Technology, Coimbatore (2024 - 2028)
B.Tech - Artificial Intelligence and Data Science | CGPA: 7.8

SKILLS SUMMARY:
- Generative AI: RAG, LangChain, LLM Integration (Claude, Gemini, Groq), Semantic Search, OCR
- Frontend Development: HTML, CSS (Bootstrap), React, TypeScript
- Backend Development: Node.js, Express.js
- Programming Languages: Java, Python, JavaScript
- Version Control/Tools: Git, GitHub, Vercel
- Databases: MySQL, MongoDB

PROFESSIONAL EXPERIENCE:
CodSoft — Artificial Intelligence Intern (Nov 2025 – Dec 2025)
- Practical experience designing and developing AI-based applications using Python and machine learning libraries.
- Handled data preprocessing, feature engineering, model training, and performance evaluation for ML lifecycle.
- Implemented predictive models and intelligent automation solutions using Python, Pandas, NumPy, Scikit-learn, and Matplotlib.

PROJECTS:
1. Email Spam Detection
   - Intelligent ML application that classifies emails as spam or ham using NLP (Python, Scikit-learn, Pandas, Streamlit).
   - Features TF-IDF vectorization, real-time prediction, accuracy/precision evaluation, and batch email classification.
2. Global Air Quality Index
   - Full-stack web application monitoring and visualizing real-time air quality data worldwide using FastAPI, React, and Supabase.
   - Includes interactive AQI dashboards, pollutant trend analysis, and AI-powered pollution alerts.

CERTIFICATIONS:
- Practical Cyber Security for Cyber Security Practitioners (ELITE) – NPTEL (IIT Kanpur)
- Business Intelligence Analytics (ELITE) – NPTEL (IIT Roorkee)
================================================================`;

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Prazan_SV_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast('Resume text file downloaded successfully!');
};

/* -------------------------------------------------------------------------- */
/* 8. Contact Form Handling & Validation                                      */
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name')?.value.trim();
    const email = document.getElementById('form-email')?.value.trim();
    const subject = document.getElementById('form-subject')?.value.trim();
    const message = document.getElementById('form-message')?.value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
        showToast('Thank you, ' + name + '! Your message has been sent successfully.');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 3000);
      }, 1200);
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 9. Back to Top Floating Button                                             */
/* -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* Helper Toast Notification System */
window.showToast = function(message, type = 'info') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === 'error' ? 'fa-triangle-exclamation' : 'fa-circle-check';
  const iconColor = type === 'error' ? '#ef4444' : '#10b981';

  toast.innerHTML = `
    <i class="fa-solid ${icon}" style="color: ${iconColor}; font-size: 1.1rem;"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

/* -------------------------------------------------------------------------- */
/* 10. Dark & Light Theme Switcher                                           */
/* -------------------------------------------------------------------------- */
function initThemeToggle() {
  const storedTheme = localStorage.getItem('portfolio-theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = storedTheme || (systemPrefersLight ? 'light' : 'dark');

  applyTheme(initialTheme, false);

  const themeBtns = document.querySelectorAll('#theme-toggle-btn, #theme-toggle-nav');
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme, true);
    });
  });
}

function applyTheme(theme, showNotice = false) {
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('portfolio-theme', 'light');
    updateThemeIcons('light');
    if (showNotice && window.showToast) window.showToast('Switched to Light Mode ☀️');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('portfolio-theme', 'dark');
    updateThemeIcons('dark');
    if (showNotice && window.showToast) window.showToast('Switched to Dark Mode 🌙');
  }
}

function updateThemeIcons(theme) {
  const themeBtns = document.querySelectorAll('#theme-toggle-btn, #theme-toggle-nav');
  themeBtns.forEach(btn => {
    const icon = btn.querySelector('i');
    if (icon) {
      if (theme === 'light') {
        icon.className = 'fa-solid fa-sun';
        btn.setAttribute('title', 'Switch to Dark Mode');
      } else {
        icon.className = 'fa-solid fa-moon';
        btn.setAttribute('title', 'Switch to Light Mode');
      }
    }
  });
}

/* -------------------------------------------------------------------------- */
/* Contact Form — Web3Forms Integration                                        */
/* Sends messages to svprazan@gmail.com via the Web3Forms API                 */
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = document.getElementById('form-submit-btn');
  const statusEl  = document.getElementById('form-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // --- Loading state ---
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending…';
    statusEl.textContent = '';
    statusEl.style.color = 'var(--text-muted)';

    try {
      // Sync replyto hidden field so Reply-To header matches the sender
      const emailInput = document.getElementById('form-email');
      const replytoInput = document.getElementById('hidden-replyto');
      if (emailInput && replytoInput) {
        replytoInput.value = emailInput.value;
      }

      const formData = new FormData(form);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        // --- Success ---
        statusEl.textContent = "✅ Message sent! I'll get back to you soon.";
        statusEl.style.color = '#34d399';
        form.reset();
      } else {
        // --- API-level error ---
        statusEl.textContent = '⚠️ Something went wrong. Please try again or email me directly.';
        statusEl.style.color = '#f97316';
      }
    } catch (err) {
      // --- Network error ---
      statusEl.textContent = '❌ Network error. Please check your connection and try again.';
      statusEl.style.color = '#f87171';
    } finally {
      // --- Restore button ---
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> Send Message';
    }
  });
}
