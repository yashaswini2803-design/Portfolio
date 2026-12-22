/* ==========================================================================
   YASHASWINI S — PORTFOLIO INTERACTIONS & MOTION SYSTEM
   Beginner-friendly, modular Vanilla JavaScript.
   Edit the DATA arrays below to easily add, remove, or update content.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. EDITABLE PORTFOLIO DATA
     ------------------------------------------------------------------------ */
  const SKILLS_DATA = [
    { name: 'Python', category: 'programming', categoryLabel: 'Programming Languages', status: 'Currently Learning' },
    { name: 'C Programming', category: 'programming', categoryLabel: 'Programming Languages', status: 'Learned' },
    { name: 'Java', category: 'programming', categoryLabel: 'Programming Languages', status: 'Learned' },
    { name: 'MySQL', category: 'database', categoryLabel: 'Database Technologies', status: 'Core Skill' },
    { name: 'SQL', category: 'database', categoryLabel: 'Database Technologies', status: 'Core Skill' },
    { name: 'Artificial Intelligence', category: 'ai', categoryLabel: 'AI & Data', status: 'Focus Area' },
    { name: 'Generative AI', category: 'ai', categoryLabel: 'AI & Data', status: 'Focus Area' },
    { name: 'Data Analytics', category: 'ai', categoryLabel: 'AI & Data', status: 'Focus Area' },
    { name: 'Prompt Engineering', category: 'ai', categoryLabel: 'AI & Data', status: 'Focus Area' },
  ];

  // Add your real projects here when ready (no fictional projects included)
  const PROJECTS_DATA = [
    {
      title: 'Smart Lizt — Smart Shopping Assistant',
      description: 'Helps you discover, organize, and remember everything you need to buy with space-based shopping checklists, priority tags, and progress tracking.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
      iconSrc: 'assets/images/smart-lizt-icon.jpg',
      imageSrc: 'assets/images/smart-lizt-preview.svg',
      imageAlt: 'Smart Lizt — Smart Shopping Assistant front preview',
      githubUrl: 'https://github.com/yashaswini2803-design/Check-Lizt',
      demoUrl: 'https://yashaswini2803-design.github.io/Check-Lizt/',
    },
    {
      title: 'Frosty Aim — Snowball Shooter',
      description: 'An interactive winter arcade snowball shooter built with HTML5 Canvas, frosty glassmorphism HUD, combo scoring, and procedural Tone.js sound effects.',
      tags: ['HTML5 Canvas', 'JavaScript', 'Tailwind CSS', 'Tone.js'],
      imageSrc: 'assets/images/frosty-aim-preview.svg',
      imageAlt: 'Frosty Aim: Snowball Shooter arcade game preview',
      githubUrl: '',
      demoUrl: 'https://frostyaim.tiiny.site',
    },
    {
      title: 'Project 03 — Title Placeholder',
      description: 'Reserved slot for future engineering coursework, hackathon builds, or collaborative projects.',
      tags: ['Tech Stack Placeholder', 'Future Build'],
      imageSrc: '',
      githubUrl: '',
      demoUrl: '',
    },
  ];

  // Add your real certificates and image paths here when ready
  const CERTIFICATIONS_DATA = [
    {
      title: 'Certificate 01 — Title Placeholder',
      platform: 'Issuing Platform Placeholder',
      date: 'Completion Date Placeholder',
      credentialUrl: '',
      imageSrc: '',
    },
    {
      title: 'Certificate 02 — Title Placeholder',
      platform: 'Issuing Platform Placeholder',
      date: 'Completion Date Placeholder',
      credentialUrl: '',
      imageSrc: '',
    },
    {
      title: 'Certificate 03 — Title Placeholder',
      platform: 'Issuing Platform Placeholder',
      date: 'Completion Date Placeholder',
      credentialUrl: '',
      imageSrc: '',
    },
    {
      title: 'Certificate 04 — Title Placeholder',
      platform: 'Issuing Platform Placeholder',
      date: 'Completion Date Placeholder',
      credentialUrl: '',
      imageSrc: '',
    },
  ];

  /* ------------------------------------------------------------------------
     2. TOAST NOTIFICATION HELPER
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE GLASS REFLECTION & SUBTLE 3D TILT
     ------------------------------------------------------------------------ */
  function attachGlassInteractions(root = document) {
    if (prefersReducedMotion) return;

    root.querySelectorAll('.interactive-glass').forEach((card) => {
      if (card.dataset.glassBound === 'true') return;
      card.dataset.glassBound = 'true';

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);

        if (card.classList.contains('tilt-card')) {
          const rotateY = ((x - 50) / 50) * 5;
          const rotateX = ((50 - y) / 50) * 5;
          card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        }
      });

      card.addEventListener('pointerleave', () => {
        if (card.classList.contains('tilt-card')) {
          card.style.transform = '';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. TECHNICAL SKILLS RENDERER & FILTERING
     ------------------------------------------------------------------------ */
  const skillsGrid = document.getElementById('skillsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function getSkillIcon(category) {
    if (category === 'programming') {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
    }
    if (category === 'database') {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>';
    }
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a4 4 0 0 1 4 4v2h2a4 4 0 0 1 0 8h-2v2a4 4 0 0 1-8 0v-2H6a4 4 0 0 1 0-8h2V6a4 4 0 0 1 4-4z"/></svg>';
  }

  function renderSkills(filter = 'all') {
    if (!skillsGrid) return;
    const filtered = filter === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === filter);

    skillsGrid.innerHTML = filtered
      .map((skill) => {
        const isLearning = skill.status.toLowerCase().includes('learning');
        return `
          <article class="glass-panel interactive-glass tilt-card skill-card">
            <div class="skill-card__top">
              <span class="skill-card__icon" aria-hidden="true">${getSkillIcon(skill.category)}</span>
              <span class="skill-card__category">${skill.categoryLabel}</span>
            </div>
            <h3 class="skill-card__name">${skill.name}</h3>
            <span class="skill-badge ${isLearning ? 'skill-badge--learning' : ''}">${skill.status}</span>
          </article>
        `;
      })
      .join('');

    attachGlassInteractions(skillsGrid);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderSkills(btn.dataset.filter);
    });
  });

  renderSkills('all');

  /* ------------------------------------------------------------------------
     5. REUSABLE CAROUSEL CONTROLLER (Projects & Certifications)
     ------------------------------------------------------------------------ */
  class Carousel {
    constructor({ viewport, track, prevBtn, nextBtn, dotsContainer }) {
      this.viewport = viewport;
      this.track = track;
      this.prevBtn = prevBtn;
      this.nextBtn = nextBtn;
      this.dotsContainer = dotsContainer;
      this.index = 0;
      this.startX = 0;
      this.deltaX = 0;
      this.isDragging = false;

      if (!this.viewport || !this.track) return;
      this.bindEvents();
      this.update();
    }

    getSlides() {
      return Array.from(this.track.children);
    }

    getVisibleCount() {
      const slides = this.getSlides();
      if (!slides.length) return 1;
      const slideWidth = slides[0].getBoundingClientRect().width;
      if (!slideWidth) return 1;
      return Math.max(1, Math.round(this.viewport.clientWidth / slideWidth));
    }

    getMaxIndex() {
      return Math.max(0, this.getSlides().length - this.getVisibleCount());
    }

    goTo(targetIndex) {
      const maxIndex = this.getMaxIndex();
      this.index = Math.max(0, Math.min(targetIndex, maxIndex));
      this.update();
    }

    update() {
      const slides = this.getSlides();
      if (!slides.length) return;

      const maxIndex = this.getMaxIndex();
      if (this.index > maxIndex) this.index = maxIndex;

      const gap = parseFloat(getComputedStyle(this.track).gap) || 24;
      const slideWidth = slides[0].getBoundingClientRect().width;
      const offset = this.index * (slideWidth + gap);
      this.track.style.transform = `translate3d(-${offset}px, 0, 0)`;

      if (this.prevBtn) this.prevBtn.disabled = this.index === 0;
      if (this.nextBtn) this.nextBtn.disabled = this.index >= maxIndex;

      this.renderDots(maxIndex + 1);
    }

    renderDots(totalPages) {
      if (!this.dotsContainer) return;
      if (this.dotsContainer.childElementCount !== totalPages) {
        this.dotsContainer.innerHTML = Array.from({ length: totalPages }, (_, i) =>
          `<button class="carousel-dot ${i === this.index ? 'is-active' : ''}" type="button" role="tab" aria-label="Go to slide ${i + 1}" data-index="${i}"></button>`
        ).join('');

        this.dotsContainer.querySelectorAll('.carousel-dot').forEach((dot) => {
          dot.addEventListener('click', () => this.goTo(Number(dot.dataset.index)));
        });
      } else {
        this.dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
          dot.classList.toggle('is-active', i === this.index);
        });
      }
    }

    bindEvents() {
      this.prevBtn?.addEventListener('click', () => this.goTo(this.index - 1));
      this.nextBtn?.addEventListener('click', () => this.goTo(this.index + 1));

      // Touch / Pointer swipe support
      this.viewport.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a')) return;
        this.isDragging = true;
        this.startX = e.clientX;
        this.deltaX = 0;
      });

      window.addEventListener('pointermove', (e) => {
        if (!this.isDragging) return;
        this.deltaX = e.clientX - this.startX;
      });

      window.addEventListener('pointerup', () => {
        if (!this.isDragging) return;
        this.isDragging = false;
        if (Math.abs(this.deltaX) > 48) {
          this.goTo(this.deltaX < 0 ? this.index + 1 : this.index - 1);
        }
      });

      window.addEventListener('resize', () => this.update());
    }
  }

  /* ------------------------------------------------------------------------
     6. RENDER PROJECTS & CERTIFICATIONS CAROUSELS
     ------------------------------------------------------------------------ */
  const projectTrack = document.getElementById('projectTrack');
  if (projectTrack) {
    projectTrack.innerHTML = PROJECTS_DATA.map((project, idx) => `
      <article class="glass-panel interactive-glass project-slide">
        ${
          project.imageSrc
            ? `
              <div class="project-media-wrap">
                <img src="${project.imageSrc}" alt="${project.imageAlt || project.title}" class="project-media-img" loading="lazy" />
              </div>
            `
            : `
              <div class="project-media-placeholder">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span>Project ${String(idx + 1).padStart(2, '0')} Preview Placeholder</span>
              </div>
            `
        }
        <div class="project-slide__header">
          ${
            project.iconSrc
              ? `<img src="${project.iconSrc}" alt="${project.title} icon" class="project-slide__icon" loading="lazy" />`
              : ''
          }
          <h3 class="project-slide__title">${project.title}</h3>
        </div>
        <p class="project-slide__desc">${project.description}</p>
        <div class="tag-row">
          ${project.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join('')}
        </div>
        <div class="project-slide__actions">
          ${
            project.githubUrl
              ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--glass btn--sm">GitHub</a>`
              : `<button type="button" class="btn btn--glass btn--sm" data-placeholder="GitHub link placeholder — add your repository URL in js/main.js">GitHub (Pending)</button>`
          }
          ${
            project.demoUrl
              ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Live Demo</a>`
              : `<button type="button" class="btn btn--primary btn--sm" data-placeholder="Live Demo placeholder — add your deployment URL in js/main.js">Live Demo (Pending)</button>`
          }
        </div>
      </article>
    `).join('');

    new Carousel({
      viewport: document.getElementById('projectCarousel'),
      track: projectTrack,
      prevBtn: document.getElementById('projectPrev'),
      nextBtn: document.getElementById('projectNext'),
      dotsContainer: document.getElementById('projectDots'),
    });
  }

  const certTrack = document.getElementById('certTrack');
  const certModal = document.getElementById('certModal');
  const certModalMedia = document.getElementById('certModalMedia');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalSubtitle = document.getElementById('certModalSubtitle');
  const certModalClose = document.getElementById('certModalClose');

  function openCertModal(cert) {
    if (!certModal) return;
    certModalTitle.textContent = cert.title;
    certModalSubtitle.textContent = `${cert.platform} • ${cert.date}`;
    certModalMedia.innerHTML = cert.imageSrc
      ? `<img src="${cert.imageSrc}" alt="${cert.title}" style="max-height:100%; object-fit:contain;" />`
      : `<p>Certificate image placeholder. Add your certificate image path in <code>CERTIFICATIONS_DATA</code> inside <code>js/main.js</code> to display it here in full resolution.</p>`;
    certModal.hidden = false;
    certModal.setAttribute('aria-hidden', 'false');
    certModalClose?.focus();
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.hidden = true;
    certModal.setAttribute('aria-hidden', 'true');
  }

  certModalClose?.addEventListener('click', closeCertModal);
  certModal?.addEventListener('click', (e) => {
    if (e.target === certModal) closeCertModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal && !certModal.hidden) closeCertModal();
  });

  if (certTrack) {
    certTrack.innerHTML = CERTIFICATIONS_DATA.map((cert, idx) => `
      <article class="glass-panel interactive-glass cert-slide">
        <button type="button" class="cert-preview-btn" data-cert-index="${idx}" aria-label="Enlarge ${cert.title}">
          ${
            cert.imageSrc
              ? `<img src="${cert.imageSrc}" alt="${cert.title}" loading="lazy" />`
              : `
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="14" rx="2" />
                  <path d="M8 21h8M12 18v3" />
                </svg>
                <span>Certificate Image Slot ${String(idx + 1).padStart(2, '0')}</span>
                <small>Click to enlarge</small>
              `
          }
        </button>
        <h3 class="cert-slide__title">${cert.title}</h3>
        <p class="cert-slide__meta">${cert.platform} • ${cert.date}</p>
        ${
          cert.credentialUrl
            ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--glass btn--sm">View Credential</a>`
            : `<button type="button" class="btn btn--glass btn--sm" data-placeholder="Credential link placeholder — add your verification URL in js/main.js">Credential Link (Pending)</button>`
        }
      </article>
    `).join('');

    certTrack.querySelectorAll('.cert-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cert = CERTIFICATIONS_DATA[Number(btn.dataset.certIndex)];
        if (cert) openCertModal(cert);
      });
    });

    new Carousel({
      viewport: document.getElementById('certCarousel'),
      track: certTrack,
      prevBtn: document.getElementById('certPrev'),
      nextBtn: document.getElementById('certNext'),
      dotsContainer: document.getElementById('certDots'),
    });
  }

  attachGlassInteractions(document);

  // Placeholder button feedback (so no button feels broken)
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-placeholder]');
    if (target) {
      showToast(target.dataset.placeholder);
    }
  });

  /* ------------------------------------------------------------------------
     7. NAVIGATION, SCROLL PROGRESS & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');
  const scrollProgressBar = document.getElementById('scrollProgressBar');

  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('is-open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll Progress Bar + Subtle Hero Parallax
  const heroPortraitWrap = document.getElementById('heroPortraitWrap');
  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (scrollProgressBar) {
        scrollProgressBar.style.width = `${progress}%`;
      }

      if (!prefersReducedMotion && heroPortraitWrap && scrollTop < window.innerHeight) {
        heroPortraitWrap.style.transform = `translate3d(0, ${scrollTop * 0.08}px, 0)`;
      }
    },
    { passive: true }
  );

  // Active Navigation Highlight
  const sections = document.querySelectorAll('main section[id]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navItems.forEach((item) => {
          item.classList.toggle('is-active', item.dataset.section === entry.target.id);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((sec) => navObserver.observe(sec));

  // Scroll Reveal Animation
  const revealElements = document.querySelectorAll('.reveal');
  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. CONTACT FORM HANDLER & FOOTER YEAR
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please complete all fields before sending.';
      return;
    }

    formStatus.textContent = `Thank you, ${name}! Your message preview was validated (connect a form endpoint when deploying).`;
    contactForm.reset();
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     9. LIGHTWEIGHT AMBIENT PARTICLE NETWORK
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('particleCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    const particleCount = window.innerWidth < 768 ? 24 : 44;
    let particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initParticles() {
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8,
      }));
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(247, 241, 227, 0.7)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(30, 43, 34, ${0.14 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    initParticles();
    drawParticles();
    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });
  }
})();
