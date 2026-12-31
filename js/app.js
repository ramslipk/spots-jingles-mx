/**
 * ============================================================================
 * Publicidad, Spots y Jingles MX — Edición Año Nuevo 2027
 * ============================================================================
 *  1. Tarjetas de los 39 demos renderizadas directamente en HTML con etiquetas
 *     nativas `<audio preload="metadata" src="demos/audio/...">`.
 *  2. Motor 100% nativo HTML5 `<audio>` (sin `AudioContext` ni
 *     `createMediaElementSource`) para garantizar audio real en móvil/Safari/
 *     Chrome sin silencios ni bloqueos.
 *  3. Exclusión mutua automática entre los 40 reproductores (consola Hero +
 *     39 demos) y el video promocional (`#demo-video-player`).
 *  4. Pestañas de filtro únicamente por categoría (sin buscador de texto).
 *  5. Canvas ligero de chispas y destellos Año Nuevo 2027, Lightbox, Navbar
 *     compactable, menú móvil, Scroll Reveal y acordeón FAQ.
 */

(function () {
  'use strict';

  const CATEGORY_LABELS = {
    todos: 'Todos',
    perifoneo: 'Perifoneo y Ofertas',
    comida: 'Comida y Restaurantes',
    servicios: 'Belleza, Salud y Servicios',
    eventos: 'Eventos, Bailes y Radio',
    jingles: 'Jingles y Demos Oficiales',
  };

  const formatTime = (seconds) => {
    const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  /* ==========================================================================
     1. MOTOR DE AUDIO 100% NATIVO HTML5
     ========================================================================== */
  class StudioAudioEngine {
    constructor() {
      this.activeId = null;
      this.players = new Map();
      this.state = new Map();
      this.rafId = null;
      this.videoEl = null;
    }

    attachVideo(videoEl) {
      if (!videoEl) return;
      this.videoEl = videoEl;
      videoEl.addEventListener('play', () => {
        if (this.activeId) {
          this.pause(this.activeId);
        }
      });
    }

    registerPlayer(id, elements, fallbackDuration, title) {
      const audioEl = elements.audioEl;
      const st = {
        title: title || id,
        currentTime: 0,
        duration: Number.isFinite(fallbackDuration) && fallbackDuration > 0 ? fallbackDuration : 0,
        pendingSeekTime: null,
        isPlaying: false,
        audioEl,
        hasError: false,
      };

      this.state.set(id, st);
      this.players.set(id, elements);

      if (audioEl) {
        const syncDuration = () => {
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            st.duration = audioEl.duration;
            if (st.pendingSeekTime !== null) {
              try {
                audioEl.currentTime = Math.min(st.pendingSeekTime, audioEl.duration);
              } catch (_) {}
              st.pendingSeekTime = null;
            }
            this.renderPlayerUI(id);
          }
        };

        if (audioEl.readyState >= 1) {
          syncDuration();
        }
        audioEl.addEventListener('loadedmetadata', syncDuration);
        audioEl.addEventListener('durationchange', syncDuration);

        audioEl.addEventListener('timeupdate', () => {
          if (Number.isFinite(audioEl.currentTime)) {
            st.currentTime = audioEl.currentTime;
          }
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            st.duration = audioEl.duration;
          }
          this.renderPlayerUI(id);
        });

        audioEl.addEventListener('playing', () => {
          st.hasError = false;
          st.isPlaying = true;
          this.activeId = id;
          this.renderPlayerUI(id);
          this.startAnimationLoop();
        });

        audioEl.addEventListener('ended', () => {
          st.currentTime = 0;
          try {
            audioEl.currentTime = 0;
          } catch (_) {}
          this.pause(id);
        });

        audioEl.addEventListener('pause', () => {
          if (audioEl.ended) {
            st.currentTime = 0;
            this.pause(id);
          } else if (st.isPlaying && this.activeId === id) {
            st.isPlaying = false;
            this.activeId = null;
            this.resetEqualizerBars(id);
            this.renderPlayerUI(id);
          }
        });

        audioEl.addEventListener('error', () => {
          st.hasError = true;
          st.isPlaying = false;
          if (this.activeId === id) {
            this.activeId = null;
          }
          this.resetEqualizerBars(id);
          this.renderPlayerUI(id);
        });
      }

      this.renderPlayerUI(id);
    }

    toggle(id) {
      const st = this.state.get(id);
      if (!st) return;
      if (this.activeId === id && st.isPlaying) {
        this.pause(id);
      } else {
        this.play(id);
      }
    }

    play(id) {
      const st = this.state.get(id);
      if (!st || !st.audioEl) return;

      // Exclusión mutua: pausar cualquier otro audio o video activo
      if (this.activeId && this.activeId !== id) {
        this.pause(this.activeId);
      }
      if (this.videoEl && !this.videoEl.paused) {
        this.videoEl.pause();
      }

      const audio = st.audioEl;
      if (st.hasError || audio.error) {
        st.hasError = false;
        audio.load();
      }

      if (st.duration > 0 && st.currentTime >= st.duration - 0.25) {
        st.currentTime = 0;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          try {
            audio.currentTime = 0;
          } catch (_) {}
        }
      }

      this.activeId = id;
      st.isPlaying = true;
      this.renderPlayerUI(id);
      this.startAnimationLoop();

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (audio.error) {
            st.hasError = true;
          }
          st.isPlaying = false;
          if (this.activeId === id) {
            this.activeId = null;
          }
          this.resetEqualizerBars(id);
          this.renderPlayerUI(id);
        });
      }
    }

    pause(id) {
      const st = this.state.get(id);
      if (!st) return;

      st.isPlaying = false;
      if (st.audioEl && !st.audioEl.paused) {
        st.audioEl.pause();
      }
      if (this.activeId === id) {
        this.activeId = null;
      }

      this.resetEqualizerBars(id);
      this.renderPlayerUI(id);
    }

    seek(id, ratio) {
      const st = this.state.get(id);
      if (!st || !st.duration) return;

      const clamped = Math.max(0, Math.min(1, ratio));
      const newTime = clamped * st.duration;
      st.currentTime = newTime;

      const audio = st.audioEl;
      if (audio) {
        if (audio.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > 0) {
          try {
            audio.currentTime = Math.min(newTime, audio.duration);
          } catch (_) {}
          st.pendingSeekTime = null;
        } else {
          st.pendingSeekTime = newTime;
        }
      }

      this.renderPlayerUI(id);
    }

    startAnimationLoop() {
      if (this.rafId) return;

      const tick = (now) => {
        if (!this.activeId) {
          this.rafId = null;
          return;
        }

        const id = this.activeId;
        const st = this.state.get(id);
        if (!st || !st.isPlaying) {
          this.rafId = null;
          return;
        }

        const audio = st.audioEl;
        if (audio) {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            st.duration = audio.duration;
          }
          if (!audio.paused || audio.readyState >= 1) {
            st.currentTime = audio.currentTime;
          }
        }

        this.renderPlayerUI(id);
        this.updateEqualizer(id, now);
        this.rafId = window.requestAnimationFrame(tick);
      };

      this.rafId = window.requestAnimationFrame(tick);
    }

    updateEqualizer(id, now) {
      const ui = this.players.get(id);
      if (!ui || !ui.bars || ui.bars.length === 0) return;

      const count = ui.bars.length;
      for (let i = 0; i < count; i++) {
        const wave = Math.sin(now * 0.009 + i * 0.7) * 0.5 + 0.5;
        const wave2 = Math.cos(now * 0.015 - i * 0.4) * 0.5 + 0.5;
        const pct = Math.round(22 + wave * 45 + wave2 * 28);
        ui.bars[i].style.height = `${pct}%`;
      }
    }

    resetEqualizerBars(id) {
      const ui = this.players.get(id);
      if (!ui || !ui.bars) return;
      ui.bars.forEach((bar, idx) => {
        const resting = 22 + ((idx * 17) % 38);
        bar.style.height = `${resting}%`;
      });
    }

    renderPlayerUI(id) {
      const ui = this.players.get(id);
      const st = this.state.get(id);
      if (!ui || !st) return;

      const pct = st.duration > 0 ? Math.min(100, (st.currentTime / st.duration) * 100) : 0;
      const totalStr = formatTime(st.duration);

      if (ui.fill) ui.fill.style.width = `${pct}%`;
      if (ui.thumb) ui.thumb.style.left = `${pct}%`;
      if (ui.currentEl) ui.currentEl.textContent = formatTime(st.currentTime);
      if (ui.durationEl) ui.durationEl.textContent = totalStr;

      if (ui.durationBadge) {
        ui.durationBadge.textContent = id === 'hero-spot-oficial'
          ? `EDICIÓN 2027 • ${totalStr}`
          : totalStr;
      }

      if (ui.scrubber) {
        ui.scrubber.setAttribute('aria-valuenow', Math.round(pct));
        ui.scrubber.setAttribute('aria-valuetext', `${formatTime(st.currentTime)} de ${totalStr}`);
      }

      if (ui.playBtn) {
        ui.playBtn.classList.toggle('is-playing', st.isPlaying);
        ui.playBtn.setAttribute('aria-pressed', st.isPlaying ? 'true' : 'false');
        ui.playBtn.setAttribute(
          'aria-label',
          st.isPlaying ? `Pausar ${st.title}` : `Reproducir ${st.title}`
        );
      }

      if (ui.iconPlay) ui.iconPlay.classList.toggle('hidden', st.isPlaying);
      if (ui.iconPause) ui.iconPause.classList.toggle('hidden', !st.isPlaying);

      if (ui.eqContainer) {
        ui.eqContainer.classList.toggle('is-playing', st.isPlaying);
        ui.eqContainer.classList.toggle('is-idle', !st.isPlaying);
      }

      if (ui.card) {
        ui.card.classList.toggle('is-playing', st.isPlaying);
      }

      if (ui.statusLabel) {
        ui.statusLabel.textContent = st.isPlaying ? 'REPRODUCIENDO' : 'LISTO PARA ESCUCHAR';
      }

      if (ui.errorEl) {
        ui.errorEl.classList.toggle('hidden', !st.hasError);
      }
    }
  }

  function initAudioPlayers() {
    const engine = new StudioAudioEngine();

    document.querySelectorAll('[data-audio-player]').forEach((root) => {
      const id = root.getAttribute('data-audio-player');
      const title = root.getAttribute('data-track-title') || id;
      const fallbackDuration = Number(root.getAttribute('data-duration') || 0);
      const audioEl = root.querySelector('[data-audio-el]');
      if (!audioEl) return;

      const eqContainer = root.querySelector('[data-eq]');
      const barCount = Number(eqContainer?.getAttribute('data-bars') || 16);
      let bars = eqContainer ? Array.from(eqContainer.querySelectorAll('.eq-bar')) : [];

      if (eqContainer && bars.length === 0) {
        for (let i = 0; i < barCount; i++) {
          const bar = document.createElement('span');
          bar.className = 'eq-bar';
          bar.style.setProperty('--i', i);
          bar.style.height = `${22 + ((i * 17) % 38)}%`;
          eqContainer.appendChild(bar);
          bars.push(bar);
        }
      }

      const playBtn = root.querySelector('[data-play-btn]');
      const scrubber = root.querySelector('[data-scrubber]');

      engine.registerPlayer(
        id,
        {
          card: root,
          audioEl,
          playBtn,
          iconPlay: root.querySelector('[data-icon-play]'),
          iconPause: root.querySelector('[data-icon-pause]'),
          scrubber,
          fill: root.querySelector('[data-scrubber-fill]'),
          thumb: root.querySelector('[data-scrubber-thumb]'),
          currentEl: root.querySelector('[data-time-current]'),
          durationEl: root.querySelector('[data-time-total]'),
          durationBadge: root.querySelector('[data-duration-badge]'),
          errorEl: root.querySelector('[data-audio-error]'),
          eqContainer,
          bars,
          statusLabel: root.querySelector('[data-player-status]'),
        },
        fallbackDuration,
        title
      );

      playBtn?.addEventListener('click', () => engine.toggle(id));

      if (scrubber) {
        let isDragging = false;

        const updateFromPointer = (clientX) => {
          const rect = scrubber.getBoundingClientRect();
          if (rect.width <= 0) return;
          const ratio = (clientX - rect.left) / rect.width;
          engine.seek(id, ratio);
        };

        scrubber.addEventListener('pointerdown', (e) => {
          isDragging = true;
          scrubber.setPointerCapture?.(e.pointerId);
          updateFromPointer(e.clientX);
        });

        scrubber.addEventListener('pointermove', (e) => {
          if (!isDragging) return;
          updateFromPointer(e.clientX);
        });

        const endDrag = () => {
          isDragging = false;
        };
        scrubber.addEventListener('pointerup', endDrag);
        scrubber.addEventListener('pointercancel', endDrag);

        scrubber.addEventListener('keydown', (e) => {
          const st = engine.state.get(id);
          if (!st || !st.duration) return;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            engine.seek(id, (st.currentTime + 3) / st.duration);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            engine.seek(id, (st.currentTime - 3) / st.duration);
          }
        });
      }
    });

    const videoEl = document.getElementById('demo-video-player');
    engine.attachVideo(videoEl);

    window.__studioAudio = engine;
    return engine;
  }

  /* ==========================================================================
     2. FILTROS POR CATEGORÍA (SOLO PESTAÑAS, SIN BUSCADOR)
     ========================================================================== */
  function initCatalogFilters(engine) {
    const grid = document.getElementById('audio-demos-grid');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.demo-audio-card'));
    const tabs = Array.from(document.querySelectorAll('[data-filter]'));
    const summaryEl = document.getElementById('demo-results-summary');

    // Sincronizar conteos reales en cada pestaña
    const counts = { todos: cards.length };
    cards.forEach((c) => {
      const cat = c.getAttribute('data-category');
      counts[cat] = (counts[cat] || 0) + 1;
    });
    tabs.forEach((tab) => {
      const cat = tab.getAttribute('data-filter');
      const countEl = tab.querySelector('[data-filter-count]');
      if (countEl) countEl.textContent = counts[cat] || 0;
    });

    const applyFilter = (activeCategory, animate = false) => {
      let visibleCount = 0;

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const shouldShow = activeCategory === 'todos' || cat === activeCategory;
        const wasHidden = card.classList.contains('hidden');

        if (shouldShow) {
          visibleCount += 1;
          card.classList.remove('hidden');
          if (animate && wasHidden) {
            card.classList.remove('demo-fade-in');
            void card.offsetWidth;
            card.classList.add('demo-fade-in');
          }
        } else {
          const playerId = card.getAttribute('data-audio-player');
          if (engine && engine.activeId === playerId) {
            engine.pause(playerId);
          }
          card.classList.add('hidden');
        }
      });

      if (summaryEl) {
        if (activeCategory === 'todos') {
          summaryEl.textContent = `Mostrando los ${cards.length} demos reales`;
        } else {
          const label = CATEGORY_LABELS[activeCategory] || activeCategory;
          summaryEl.textContent = `${visibleCount} demos en ${label}`;
        }
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.getAttribute('data-filter') || 'todos';
        tabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle('is-active', isActive);
          t.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        applyFilter(cat, true);
      });
    });

    applyFilter('todos', false);
  }

  /* ==========================================================================
     3. CANVAS LIGERO DE CHISPAS Y DESTELLOS — AÑO NUEVO 2027
     ========================================================================== */
  function initNewYearCanvas() {
    const canvas = document.getElementById('ny-celebration-canvas');
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    const isMobile = window.innerWidth < 768;
    const SPARK_COUNT = isMobile ? 22 : 40;
    const PALETTE = [
      '253, 230, 138',
      '245, 158, 11',
      '234, 179, 8',
      '0, 210, 255',
    ];

    let width = 0;
    let height = 0;
    let rafId = null;
    let lastTime = 0;
    let nextBurstAt = 2400;

    const sparks = [];
    const bursts = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedSparks = () => {
      sparks.length = 0;
      for (let i = 0; i < SPARK_COUNT; i++) {
        sparks.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + Math.random() * 1.9,
          vy: -(0.12 + Math.random() * 0.24),
          vx: (Math.random() - 0.5) * 0.14,
          phase: Math.random() * Math.PI * 2,
          speed: 0.0012 + Math.random() * 0.0018,
          rgb: PALETTE[i % 4 === 3 ? 3 : i % 3],
        });
      }
    };

    const spawnBurst = () => {
      const cx = width * (0.14 + Math.random() * 0.72);
      const cy = height * (0.1 + Math.random() * 0.3);
      const rgb = PALETTE[Math.random() < 0.78 ? (Math.random() < 0.5 ? 0 : 1) : 3];
      const count = isMobile ? 12 : 18;
      const particles = [];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 0.38 + Math.random() * 0.7;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.0 + Math.random() * 1.4,
        });
      }

      bursts.push({
        particles,
        age: 0,
        maxAge: 1450,
        rgb,
      });
    };

    const draw = (now) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const dt = lastTime ? Math.min(50, now - lastTime) : 16;
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.x += s.vx * (dt * 0.06);
        s.y += s.vy * (dt * 0.06);
        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;

        const twinkle = 0.18 + (Math.sin(now * s.speed + s.phase) * 0.5 + 0.5) * 0.36;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.rgb}, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }

      if (now >= nextBurstAt) {
        spawnBurst();
        nextBurstAt = now + 3800 + Math.random() * 1800;
      }

      for (let b = bursts.length - 1; b >= 0; b--) {
        const burst = bursts[b];
        burst.age += dt;
        if (burst.age >= burst.maxAge) {
          bursts.splice(b, 1);
          continue;
        }
        const progress = burst.age / burst.maxAge;
        const alpha = (1 - progress) * 0.42;

        for (let p = 0; p < burst.particles.length; p++) {
          const pt = burst.particles[p];
          pt.x += pt.vx * (dt * 0.06);
          pt.y += pt.vy * (dt * 0.06);
          pt.vx *= 0.985;
          pt.vy = pt.vy * 0.985 + 0.008;

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * (1 - progress * 0.4), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${burst.rgb}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    seedSparks();
    rafId = window.requestAnimationFrame(draw);

    window.addEventListener('resize', () => {
      resize();
      seedSparks();
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(draw);
      }
    });
  }

  /* ==========================================================================
     4. LIGHTBOX MODAL PARA FLYER Y PARTITURA
     ========================================================================== */
  function initMediaLightbox() {
    const modal = document.getElementById('media-lightbox');
    if (!modal) return;

    const modalImg = document.getElementById('lightbox-img');
    const modalTitle = document.getElementById('lightbox-title');
    const modalSubtitle = document.getElementById('lightbox-subtitle');
    const modalPdfLink = document.getElementById('lightbox-pdf-link');
    const closeBtn = document.getElementById('lightbox-close');

    const openModal = ({ src, alt, title, subtitle, pdfUrl }) => {
      if (modalImg) {
        modalImg.src = src;
        modalImg.alt = alt || title || 'Vista previa';
      }
      if (modalTitle) modalTitle.textContent = title || '';
      if (modalSubtitle) modalSubtitle.textContent = subtitle || '';
      if (modalPdfLink) {
        if (pdfUrl) {
          modalPdfLink.href = pdfUrl;
          modalPdfLink.classList.remove('hidden');
        } else {
          modalPdfLink.classList.add('hidden');
        }
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openModal({
          src: trigger.getAttribute('data-lightbox-src'),
          alt: trigger.getAttribute('data-lightbox-alt'),
          title: trigger.getAttribute('data-lightbox-title'),
          subtitle: trigger.getAttribute('data-lightbox-subtitle'),
          pdfUrl: trigger.getAttribute('data-lightbox-pdf'),
        });
      });
    });

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ==========================================================================
     5. NAVBAR FIJA COMPACTABLE Y MENÚ MÓVIL HAMBURGUESA
     ========================================================================== */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const floatingWa = document.getElementById('floating-whatsapp-btn');
    const mobileLinks = drawer ? drawer.querySelectorAll('a') : [];

    const onScroll = () => {
      if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 24);
      }
      if (floatingWa) {
        floatingWa.classList.toggle('is-hidden-at-top', window.scrollY < 240);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setMenuOpen = (open) => {
      if (!menuBtn || !drawer) return;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    };

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const currentlyOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!currentlyOpen);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) setMenuOpen(false);
      });
    }
  }

  /* ==========================================================================
     6. SCROLL REVEAL ESCALONADO (Intersection Observer)
     ========================================================================== */
  function initScrollReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    items.forEach((el) => {
      const delay = el.getAttribute('data-reveal-delay');
      if (delay) {
        el.style.setProperty('--reveal-delay', `${delay}ms`);
      }
      observer.observe(el);
    });
  }

  /* ==========================================================================
     7. ACORDEÓN DE PREGUNTAS FRECUENTES (FAQ)
     ========================================================================== */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.getAttribute('data-open') === 'true';

        faqItems.forEach((other) => {
          if (other !== item) {
            other.setAttribute('data-open', 'false');
            other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
          }
        });

        item.setAttribute('data-open', isOpen ? 'false' : 'true');
        trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      });
    });
  }

  /* ==========================================================================
     8. MICRO-INTERACCIÓN: BRILLO DINÁMICO EN TARJETAS AL PASAR EL CURSOR
     ========================================================================== */
  function initCardSpotlight() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.studio-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x.toFixed(1)}%`);
        card.style.setProperty('--mouse-y', `${y.toFixed(1)}%`);
      });
    });
  }

  /* ==========================================================================
     ARRANQUE
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    const audioEngine = initAudioPlayers();
    initCatalogFilters(audioEngine);
    initMediaLightbox();
    initNavigation();
    initScrollReveal();
    initFaqAccordion();
    initCardSpotlight();
    initNewYearCanvas();
  });
})();
