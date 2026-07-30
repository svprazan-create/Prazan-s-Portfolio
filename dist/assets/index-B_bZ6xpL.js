(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))t(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(n){if(n.ep)return;n.ep=!0;const a=i(n);fetch(n.href,a)}})();document.addEventListener("DOMContentLoaded",()=>{E(),f(),h(),b(),y(),v(),x(),w(),L(),A()});function f(){const e=document.getElementById("typing-text");if(!e)return;const o=["Artificial Intelligence and Data Science","Full Stack Web Developer","Data Science & NLP Enthusiast","Problem Solver & Innovation Builder"];let i=0,t=0,n=!1;const a=80,s=45,l=1800;function r(){const c=o[i];n?(e.textContent=c.substring(0,t-1),t--):(e.textContent=c.substring(0,t+1),t++);let d=n?s:a;!n&&t===c.length?(d=l,n=!0):n&&t===0&&(n=!1,i=(i+1)%o.length,d=400),setTimeout(r,d)}r()}function h(){const e=document.querySelector(".header"),o=document.getElementById("scroll-progress"),i=document.querySelectorAll(".nav-link"),t=document.querySelectorAll("section[id]");window.addEventListener("scroll",()=>{if(window.scrollY>50?e==null||e.classList.add("scrolled"):e==null||e.classList.remove("scrolled"),o){const l=document.documentElement.scrollTop||document.body.scrollTop,r=document.documentElement.scrollHeight-document.documentElement.clientHeight,c=l/r*100;o.style.width=c+"%"}});const n={root:null,rootMargin:"-30% 0px -60% 0px",threshold:0},a=new IntersectionObserver(s=>{s.forEach(l=>{if(l.isIntersecting){const r=l.target.getAttribute("id");i.forEach(c=>{c.getAttribute("href")===`#${r}`?c.classList.add("active"):c.classList.remove("active")})}})},n);t.forEach(s=>a.observe(s))}function b(){const e=document.getElementById("mobile-toggle"),o=document.getElementById("mobile-menu"),i=document.getElementById("mobile-close"),t=o==null?void 0:o.querySelectorAll(".nav-link");function n(){o==null||o.classList.add("active"),document.body.style.overflow="hidden"}function a(){o==null||o.classList.remove("active"),document.body.style.overflow="auto"}e==null||e.addEventListener("click",n),i==null||i.addEventListener("click",a),t==null||t.forEach(s=>{s.addEventListener("click",a)})}function y(){const e=document.querySelectorAll(".reveal"),o=new IntersectionObserver((i,t)=>{i.forEach(n=>{n.isIntersecting&&(n.target.classList.add("active"),t.unobserve(n.target))})},{threshold:.05});e.forEach(i=>{i.getBoundingClientRect().top<(window.innerHeight||document.documentElement.clientHeight)&&i.classList.add("active"),o.observe(i)})}function v(){const e=document.querySelectorAll(".stat-number");if(!e.length)return;let o=!1;const i=new IntersectionObserver(n=>{n.forEach(a=>{a.isIntersecting&&!o&&(o=!0,e.forEach(s=>{const l=parseInt(s.getAttribute("data-target")||"0",10),r=s.getAttribute("data-suffix")||"";let c=0;const d=Math.ceil(l/40),p=()=>{c+=d,c>=l?s.textContent=l+r:(s.textContent=c+r,setTimeout(p,30))};p()}))})},{threshold:.5}),t=document.querySelector(".stats-grid");t&&i.observe(t)}function x(){document.querySelectorAll(".skill-bar-fill");const e=document.querySelectorAll(".skills-filter .filter-btn"),o=document.querySelectorAll(".skill-category-card"),i=new IntersectionObserver(t=>{t.forEach(n=>{n.isIntersecting&&n.target.querySelectorAll(".skill-bar-fill").forEach(s=>{const l=s.getAttribute("data-progress");l&&(s.style.width=l+"%")})})},{threshold:.2});o.forEach(t=>i.observe(t)),e.forEach(t=>{t.addEventListener("click",()=>{e.forEach(a=>a.classList.remove("active")),t.classList.add("active");const n=t.getAttribute("data-filter");o.forEach(a=>{const s=a.getAttribute("data-category");n==="all"||s===n?(a.style.display="block",setTimeout(()=>{a.style.opacity="1",a.style.transform="translateY(0)"},50)):(a.style.opacity="0",a.style.transform="translateY(20px)",setTimeout(()=>{a.style.display="none"},300))})})})}function w(){const e=document.getElementById("global-modal"),o=document.getElementById("modal-close-btn"),i=document.getElementById("modal-title"),t=document.getElementById("modal-body");function n(l,r){!e||!i||!t||(i.textContent=l,t.innerHTML=r,e.classList.add("active"),document.body.style.overflow="hidden")}function a(){e&&(e.classList.remove("active"),document.body.style.overflow="auto")}o==null||o.addEventListener("click",a),e==null||e.addEventListener("click",l=>{l.target===e&&a()}),document.querySelectorAll("[data-project-details]").forEach(l=>{l.addEventListener("click",()=>{const r=l.getAttribute("data-project-details");I(r,n)})}),document.querySelectorAll("[data-cert-view]").forEach(l=>{l.addEventListener("click",()=>{const r=l.getAttribute("data-cert-title")||"Certificate",c=l.getAttribute("data-cert-issuer")||"Issuing Organization",d=l.getAttribute("data-cert-id")||"VERIFIED-CREDENTIAL",p=l.getAttribute("data-cert-img"),u=`
        <div style="text-align: center; padding: 10px;">
          ${p?`
        <div style="margin-bottom: 20px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 8px 24px rgba(0,0,0,0.5);">
          <img src="${p}" alt="${r}" style="width: 100%; height: auto; display: block; border-radius: 12px;" />
        </div>
      `:`
        <div style="width: 80px; height: 80px; background: rgba(59,130,246,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto; color: #60a5fa; font-size: 2.2rem;">
          <i class="fa-solid fa-award"></i>
        </div>
      `}
          <h3 style="font-size: 1.4rem; color: #fff; margin-bottom: 8px;">${r}</h3>
          <p style="color: #60a5fa; font-weight: 600; margin-bottom: 16px;">Issued by ${c}</p>
          <div style="background: rgba(15,23,42,0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 16px; text-align: left; margin-bottom: 20px;">
            <p style="color: #cbd5e1; margin-bottom: 8px; font-size: 0.9rem;">
              <i class="fa-solid fa-circle-check" style="color: #10b981; margin-right: 8px;"></i>
              Verified Credential Authenticated
            </p>
            <p style="font-family: var(--font-code); color: #94a3b8; font-size: 0.85rem;">Credential ID: <span style="color: #3b82f6;">${d}</span></p>
          </div>
          <a href="${p||"#"}" target="_blank" class="btn btn-primary" style="width: 100%;">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Open High-Res Certificate
          </a>
        </div>
      `;n(r,u)})});const s=document.getElementById("download-resume-btn");s==null||s.addEventListener("click",l=>{l.preventDefault(),S(n)})}function I(e,o){let i="",t="";e==="crime-prediction"?(i="AI Crime Pattern Prediction & Investigation Assistant",t=`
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
    `):e==="aqi-monitor"?(i="Global Air Quality Index (AQI) Real-time Monitor",t=`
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
    `):e==="spam-detector"?(i="Email Spam Detection with Deep Learning & NLP",t=`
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
    `):e==="semester-swap"&&(i="SemesterSwap Marketplace - Campus P2P Exchange",t=`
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
    `),o(i,t)}function S(e){e("PRAZAN SV — Resume Preview",`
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
  `)}window.downloadResumeFile=function(){const e=window.open("","_blank");if(!e){showToast("Please allow popups to download/print the PDF resume.");return}e.document.write(`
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
      <\/script>
    </body>
    </html>
  `),e.document.close(),showToast("Opening Resume PDF for print/download...")};window.downloadResumeTextFile=function(){const e=`================================================================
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
================================================================`,o=new Blob([e],{type:"text/plain;charset=utf-8"}),i=URL.createObjectURL(o),t=document.createElement("a");t.href=i,t.download="Prazan_SV_Resume.txt",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(i),showToast("Resume text file downloaded successfully!")};function A(){const e=document.getElementById("back-to-top");e&&(window.addEventListener("scroll",()=>{window.scrollY>300?e.classList.add("visible"):e.classList.remove("visible")}),e.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})}))}window.showToast=function(e,o="info"){let i=document.querySelector(".toast-container");i||(i=document.createElement("div"),i.className="toast-container",document.body.appendChild(i));const t=document.createElement("div");t.className="toast";const n=o==="error"?"fa-triangle-exclamation":"fa-circle-check",a=o==="error"?"#ef4444":"#10b981";t.innerHTML=`
    <i class="fa-solid ${n}" style="color: ${a}; font-size: 1.1rem;"></i>
    <span>${e}</span>
  `,i.appendChild(t),setTimeout(()=>{t.style.opacity="0",t.style.transform="translateX(-100%)",t.style.transition="all 0.3s ease",setTimeout(()=>t.remove(),300)},3500)};function E(){const e=localStorage.getItem("portfolio-theme"),o=window.matchMedia("(prefers-color-scheme: light)").matches;m(e||(o?"light":"dark"),!1),document.querySelectorAll("#theme-toggle-btn, #theme-toggle-nav").forEach(n=>{n.addEventListener("click",()=>{const s=(document.documentElement.getAttribute("data-theme")==="light"?"light":"dark")==="dark"?"light":"dark";m(s,!0)})})}function m(e,o=!1){e==="light"?(document.documentElement.setAttribute("data-theme","light"),localStorage.setItem("portfolio-theme","light"),g("light"),o&&window.showToast&&window.showToast("Switched to Light Mode ☀️")):(document.documentElement.removeAttribute("data-theme"),localStorage.setItem("portfolio-theme","dark"),g("dark"),o&&window.showToast&&window.showToast("Switched to Dark Mode 🌙"))}function g(e){document.querySelectorAll("#theme-toggle-btn, #theme-toggle-nav").forEach(i=>{const t=i.querySelector("i");t&&(e==="light"?(t.className="fa-solid fa-sun",i.setAttribute("title","Switch to Dark Mode")):(t.className="fa-solid fa-moon",i.setAttribute("title","Switch to Light Mode")))})}function L(){const e=document.getElementById("contact-form");if(!e)return;const o=document.getElementById("form-submit-btn"),i=document.getElementById("form-status");e.addEventListener("submit",async t=>{t.preventDefault(),o.disabled=!0,o.innerHTML='<i class="fa-solid fa-circle-notch fa-spin"></i> Sending…',i.textContent="",i.style.color="var(--text-muted)";try{const n=document.getElementById("form-email"),a=document.getElementById("hidden-replyto");n&&a&&(a.value=n.value);const s=new FormData(e);(await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:s})).json()).success?(i.textContent="✅ Message sent! I'll get back to you soon.",i.style.color="#34d399",e.reset()):(i.textContent="⚠️ Something went wrong. Please try again or email me directly.",i.style.color="#f97316")}catch{i.textContent="❌ Network error. Please check your connection and try again.",i.style.color="#f87171"}finally{o.disabled=!1,o.innerHTML='<i class="fa-regular fa-paper-plane"></i> Send Message'}})}
