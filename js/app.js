/**
 * ============================================================================
 * Publicidad, Spots y Jingles MX — Edición Año Nuevo 2027
 * ============================================================================
 *  1. Catálogo interactivo real conectado directamente a los archivos en
 *     `demos/audio/` (sin placeholders ni audio sintetizado).
 *  2. Pestañas de filtro por categoría + búsqueda en vivo + vista compacta/total.
 *  3. Reproductores HTML5 `<audio preload="metadata">` con duración dinámica
 *     (`audio.duration`), exclusión mutua automática entre los 40 reproductores
 *     (consola destacada + 39 demos) y el video promocional, scrubber táctil
 *     para móvil/escritorio y visualizador de ondas reactivo.
 *  4. Canvas minimalista de chispas y destellos Año Nuevo 2027 (ligero, respeta
 *     `prefers-reduced-motion` y se pausa al ocultar la pestaña).
 *  5. Lightbox accesible, navbar compactable, menú móvil, scroll reveal y FAQ.
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. CATÁLOGO REAL DE DEMOS (39 audios únicos verificados en demos/audio/)
     Los primeros 12 elementos combinan todas las categorías para la vista inicial.
     ========================================================================== */
  const CATEGORY_META = {
    todos: { label: 'Todos' },
    perifoneo: { label: 'Perifoneo y Ofertas' },
    comida: { label: 'Comida y Restaurantes' },
    servicios: { label: 'Belleza, Salud y Servicios' },
    eventos: { label: 'Eventos, Bailes y Radio' },
    jingles: { label: 'Jingles y Demos Oficiales' },
  };

  const COMPACT_INITIAL_COUNT = 12;

  const DEMO_CATALOG = [
    // --- 12 Destacados (Vista inicial variada en "Todos") ---
    {
      id: 'spot-ads-oficial',
      file: 'spot-ads-oficial.mp3',
      title: 'Spot Demo Oficial — Publicidad, Spots y Jingles MX',
      description: 'Locución comercial persuasiva, música licenciada y masterización de estudio.',
      category: 'jingles',
      duration: 60.05,
      accent: 'gold',
    },
    {
      id: 'spot-gi-a-joe',
      file: 'spot-gi-a-joe.mp3',
      title: 'Spot Comercial: GI A JOE',
      description: 'Locución enérgica y vendedora para tienda, ofertas y perifoneo callejero.',
      category: 'perifoneo',
      duration: 55.22,
      accent: 'cyan',
    },
    {
      id: 'spot-churros',
      file: 'spot-churros.mp3',
      title: 'Spot Churros y Postres',
      description: 'Dinámico, alegre y antojable para churrerías, postres y negocios locales.',
      category: 'comida',
      duration: 82.34,
      accent: 'cyan',
    },
    {
      id: 'spot-beauty',
      file: 'spot beauty.mp3',
      title: 'Beauty Salon — Imagen y Estilo',
      description: 'Locución elegante y moderna para salones de belleza, uñas y cuidado personal.',
      category: 'servicios',
      duration: 228.26,
      accent: 'cyan',
    },
    {
      id: 'baile-22-nov',
      file: 'baile-22-nov-mezcla.mp3',
      title: 'Gran Baile 22 de Noviembre',
      description: 'Impactante mezcla con efectos de cabina y potencia para bailes de feria y sonideros.',
      category: 'eventos',
      duration: 64.25,
      accent: 'cyan',
    },
    {
      id: 'spot-taqueria-promo',
      file: 'spot taqueria promo.mp3',
      title: 'Taquería — Promoción Especial',
      description: 'Comercial con gran apetito visual-sonoro para taquerías y ofertas del día.',
      category: 'comida',
      duration: 185.86,
      accent: 'cyan',
    },
    {
      id: 'spot-afore',
      file: 'spot afore_3.mp3',
      title: 'Asesoría AFORE — Finanzas y Trámites',
      description: 'Tono serio y confiable para asesores financieros, AFORE y servicios profesionales.',
      category: 'servicios',
      duration: 59.72,
      accent: 'cyan',
    },
    {
      id: 'spot-luchas',
      file: 'spot luchas.mp3',
      title: 'Función de Lucha Libre',
      description: 'Locución explosiva de arena con efectos épicos para funciones y carteleras de lucha libre.',
      category: 'eventos',
      duration: 48.09,
      accent: 'cyan',
    },
    {
      id: 'spot-radio-la-atrevida',
      file: 'spot-radio-la-atrevida.mp3',
      title: 'Spot Radio La Atrevida',
      description: 'Presencia profesional para estaciones de radio, programas y marcas consolidadas.',
      category: 'eventos',
      duration: 53.93,
      accent: 'cyan',
    },
    {
      id: 'cortinilla-reventon-grupero',
      file: 'cortinilla-reventon-grupero.mp3',
      title: 'Cortinilla Reventón Grupero',
      description: 'Identificador con pegada, efectos de cabina y ritmo para programas y cabinas.',
      category: 'eventos',
      duration: 18.58,
      accent: 'gold',
    },
    {
      id: 'spot-estacion-juguetera-navidad',
      file: 'spot la estacion juguetera navidad.mp3',
      title: 'La Estación Juguetera — Temporada',
      description: 'Spot festivo lleno de magia para jugueterías, promociones navideñas y Día de Reyes.',
      category: 'perifoneo',
      duration: 84.98,
      accent: 'gold',
    },
    {
      id: 'spot-vg-audio',
      file: 'spot vg audio bien.mp3',
      title: 'Spot Comercial: VG Audio',
      description: 'Producción con pegada para marcas de audio, sonido profesional y servicios técnicos.',
      category: 'jingles',
      duration: 55.56,
      accent: 'gold',
    },

    // --- Resto de Perifoneo y Ofertas (11 adicionales -> 13 total) ---
    {
      id: 'spot-chucherias',
      file: 'spot chucherias.mp3',
      title: 'Tienda de Chucherías y Novedades',
      description: 'Spot alegre y dinámico ideal para tiendas de novedades, regalos y perifoneo local.',
      category: 'perifoneo',
      duration: 178.08,
      accent: 'cyan',
    },
    {
      id: 'spot-cortinas',
      file: 'spot cortinas.mp3',
      title: 'Cortinas y Decoración para el Hogar',
      description: 'Comercial persuasivo para ventas de cortinas, blancos y artículos del hogar.',
      category: 'perifoneo',
      duration: 166.45,
      accent: 'cyan',
    },
    {
      id: 'spot-hules-2',
      file: 'spot hules 2.mp3',
      title: 'Hules y Plásticos — Promoción',
      description: 'Spot de alto alcance para venta de hules, plásticos y artículos prácticos.',
      category: 'perifoneo',
      duration: 119.07,
      accent: 'cyan',
    },
    {
      id: 'spot-hules-navidad',
      file: 'spot hules navidad.mp3',
      title: 'Hules y Plásticos — Edición Temporada',
      description: 'Campaña festiva con ambiente de temporada para impulsar ventas comerciales.',
      category: 'perifoneo',
      duration: 189.1,
      accent: 'gold',
    },
    {
      id: 'spot-jarcieria',
      file: 'spot jarcieria.mp3',
      title: 'Jarciería y Artículos de Limpieza',
      description: 'Locución clara y vendedora para jarcierías, productos de limpieza y perifoneo.',
      category: 'perifoneo',
      duration: 254.8,
      accent: 'cyan',
    },
    {
      id: 'spot-mochilas',
      file: 'spot mochilas.mp3',
      title: 'Venta de Mochilas y Regreso a Clases',
      description: 'Comercial directo y dinámico para papelerías, mochilas y ofertas de temporada.',
      category: 'perifoneo',
      duration: 77.35,
      accent: 'cyan',
    },
    {
      id: 'spot-la-biznaga',
      file: 'spot la biznaga.mp3',
      title: 'Comercial: La Biznaga',
      description: 'Producción llamativa para posicionar tu comercio local en perifoneo y redes.',
      category: 'perifoneo',
      duration: 185.6,
      accent: 'cyan',
    },
    {
      id: 'spot-los-dos-carnales-2',
      file: 'spot los dos carnales 2.mp3',
      title: 'Comercial: Los Dos Carnales',
      description: 'Spot vendedor con locución profesional para negocio local y promociones.',
      category: 'perifoneo',
      duration: 126.56,
      accent: 'cyan',
    },
    {
      id: 'spot-los-dos-carnales-navideno',
      file: 'spot los dos carnales navideño.mp3',
      title: 'Los Dos Carnales — Especial Temporada',
      description: 'Spot festivo de temporada diseñado para atraer más clientes a tu negocio.',
      category: 'perifoneo',
      duration: 228.08,
      accent: 'gold',
    },
    {
      id: 'spot-carmelitas',
      file: 'spot carmelitas bien.mp3',
      title: 'Comercial: Carmelitas',
      description: 'Spot cálido y cercano listo para perifoneo local, WhatsApp y redes sociales.',
      category: 'perifoneo',
      duration: 221.91,
      accent: 'cyan',
    },
    {
      id: 'spot-alisson',
      file: 'Spot Alisson.mp3',
      title: 'Comercial: Alisson',
      description: 'Locución fresca y atractiva pensada para negocios locales y promociones.',
      category: 'perifoneo',
      duration: 169.09,
      accent: 'cyan',
    },

    // --- Resto de Comida y Restaurantes (6 adicionales -> 8 total) ---
    {
      id: 'spot-elotes',
      file: 'SPOT ELOTES.mp3',
      title: 'Elotes y Esquites — Spot Tradicional',
      description: 'Locución sabrosa y llamativa para puestos de elotes, esquites y antojitos.',
      category: 'comida',
      duration: 211.8,
      accent: 'cyan',
    },
    {
      id: 'spot-elotes-fresco',
      file: 'spot elotes fresco.mp3',
      title: 'Elotes Frescos — Perifoneo Antojable',
      description: 'Versión fresca y rítmica ideal para perifoneo vespertino de elotes y antojitos.',
      category: 'comida',
      duration: 204.09,
      accent: 'cyan',
    },
    {
      id: 'spot-comida',
      file: 'spot comida.mp3',
      title: 'Cocina Económica y Comida Corrida',
      description: 'Spot cálido y apetitoso para fondas, restaurantes y venta de comida diaria.',
      category: 'comida',
      duration: 142.39,
      accent: 'cyan',
    },
    {
      id: 'spot-tortilleria',
      file: 'spot tortilleria.mp3',
      title: 'Tortillería — Calidad y Sabor',
      description: 'Comercial cercano para tortillerías, molinos y venta de maíz tradicional.',
      category: 'comida',
      duration: 178.65,
      accent: 'cyan',
    },
    {
      id: 'spot-quesos',
      file: 'spot quesos arreglado.mp3',
      title: 'Quesos Artesanales y Lácteos',
      description: 'Spot fresco y persuasivo para cremerías, queserías y productos de rancho.',
      category: 'comida',
      duration: 196.86,
      accent: 'cyan',
    },
    {
      id: 'spot-hydro-lechugas',
      file: 'spot hydro lechugas.mp3',
      title: 'Hydro Lechugas — Frescura Hidropónica',
      description: 'Comercial limpio y moderno para verduras frescas y productos hidropónicos.',
      category: 'comida',
      duration: 54.99,
      accent: 'cyan',
    },

    // --- Resto de Belleza, Salud y Servicios (5 adicionales -> 7 total) ---
    {
      id: 'spot-estetica',
      file: 'spot estetica bien.mp3',
      title: 'Estética Profesional — Belleza Integral',
      description: 'Spot armonioso para estéticas, cortes, tintes y promociones de belleza.',
      category: 'servicios',
      duration: 161.38,
      accent: 'cyan',
    },
    {
      id: 'spot-estudio-minely',
      file: 'spot estudio minely.mp3',
      title: 'Estudio Minely — Belleza y Cuidado',
      description: 'Comercial profesional con estilo premium para estudios de belleza y servicios.',
      category: 'servicios',
      duration: 131.5,
      accent: 'cyan',
    },
    {
      id: 'spot-minely-fem',
      file: 'spot minely fem.mp3',
      title: 'Estudio Minely — Voz Femenina',
      description: 'Versión con locución femenina cercana, ideal para marcas de belleza y estética.',
      category: 'servicios',
      duration: 164.36,
      accent: 'cyan',
    },
    {
      id: 'spot-fujikura',
      file: 'SPOT FUJIKURA arreg.mp3',
      title: 'Spot Institucional: Fujikura',
      description: 'Locución corporativa y clara para empresas, industria y campañas de reclutamiento.',
      category: 'servicios',
      duration: 83.1,
      accent: 'cyan',
    },
    {
      id: 'spot-cristiano',
      file: 'spot cristiano.mp3',
      title: 'Mensaje y Comunidad Cristiana',
      description: 'Producción cálida y respetuosa para iglesias, campañas comunitarias y mensajes de fe.',
      category: 'servicios',
      duration: 40.78,
      accent: 'cyan',
    },

    // --- Resto de Eventos, Bailes y Radio (4 adicionales -> 8 total) ---
    {
      id: 'presentacion-bad-boy',
      file: 'Presentacion bad boy bien.mp3',
      title: 'Presentación Oficial: Bad Boy',
      description: 'Intro de alto impacto con efectos de cabina para agrupaciones y sonidos.',
      category: 'eventos',
      duration: 45.58,
      accent: 'cyan',
    },
    {
      id: 'spot-grupo-norteno',
      file: 'spot grupo norteño bien.mp3',
      title: 'Spot Grupo Norteño',
      description: 'Comercial con sabor regional mexicano para contrataciones y presentaciones en vivo.',
      category: 'eventos',
      duration: 57.34,
      accent: 'cyan',
    },
    {
      id: 'intro-transformistas-show',
      file: 'intro transformistas show.mp3',
      title: 'Intro Espectáculo: Transformistas Show',
      description: 'Apertura teatral y vibrante con ambientación de escenario para shows en vivo.',
      category: 'eventos',
      duration: 97.1,
      accent: 'cyan',
    },
    {
      id: 'cuna-radio',
      file: 'cuña radio.mp3',
      title: 'Cuña e Identificador de Radio',
      description: 'Cuña breve y contundente lista para vestir estaciones, podcasts y transmisiones.',
      category: 'eventos',
      duration: 18.42,
      accent: 'gold',
    },

    // --- Resto de Jingles y Demos Oficiales (1 adicional -> 3 total) ---
    {
      id: 'minely-cuna',
      file: 'minely cuña.mp3',
      title: 'Cuña Cantada / Identificador Minely',
      description: 'Cápsula corta y memorable ideal para abrir o cerrar videos, estados y promos.',
      category: 'jingles',
      duration: 4.52,
      accent: 'gold',
    },
  ];

  /* ==========================================================================
     UTILIDADES
     ========================================================================== */
  const formatTime = (seconds) => {
    const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const normalizeSearch = (str) =>
    String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  const escapeHtml = (str) =>
    String(str || '').replace(/[&<>"']/g, (ch) => {
      const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };
      return map[ch];
    });

  /* ==========================================================================
     2. RENDERIZADO DEL CATÁLOGO DE 39 DEMOS REALES
     ========================================================================== */
  function renderDemoCatalog() {
    const grid = document.getElementById('audio-demos-grid');
    if (!grid) return;

    const fragment = document.createDocumentFragment();

    DEMO_CATALOG.forEach((track) => {
      const isGold = track.accent === 'gold';
      const catLabel = CATEGORY_META[track.category]?.label || track.category;
      const srcUrl = `demos/audio/${encodeURIComponent(track.file)}`;
      const safeTitle = escapeHtml(track.title);
      const safeDesc = escapeHtml(track.description);
      const safeCatLabel = escapeHtml(catLabel);
      const initialDur = formatTime(track.duration);

      const badgeClasses = isGold
        ? 'bg-goldWarm/15 border-champagne/40 text-champagne'
        : 'bg-cyanElectric/12 border-cyanElectric/30 text-cyanElectric';

      const playBtnClasses = isGold
        ? 'play-btn play-btn-gold w-12 h-12 shrink-0 bg-goldWarm/15 border border-champagne/55 text-champagne hover:bg-goldWarm hover:text-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne'
        : 'play-btn w-12 h-12 shrink-0 bg-cyanElectric/15 border border-cyanElectric/50 text-cyanElectric hover:bg-cyanElectric hover:text-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanElectric';

      const currentTimeClass = isGold ? 'text-champagne' : 'text-cyanElectric';
      const eqClass = isGold ? 'eq-bars eq-gold is-idle mb-3' : 'eq-bars is-idle mb-3';

      const card = document.createElement('article');
      card.className = `studio-card demo-audio-card ${isGold ? 'card-gold ' : ''}rounded-2xl p-5 flex flex-col justify-between`;
      card.setAttribute('data-audio-player', track.id);
      card.setAttribute('data-track-title', track.title);
      card.setAttribute('data-category', track.category);
      card.setAttribute('data-search', normalizeSearch(`${track.title} ${track.description} ${catLabel} ${track.file}`));

      card.innerHTML = `
        <audio preload="metadata" data-src="${srcUrl}" data-audio-el></audio>
        <div>
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <span class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold truncate ${badgeClasses}">
              ${safeCatLabel}
            </span>
            <span data-duration-badge class="shrink-0 text-[11px] font-mono text-slate-300 bg-obsidian/75 px-2 py-0.5 rounded-md border border-slate-800">
              ${initialDur}
            </span>
          </div>
          <h3 class="font-display font-bold text-base sm:text-lg text-white leading-snug">
            ${safeTitle}
          </h3>
          <p class="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
            ${safeDesc}
          </p>
        </div>

        <div class="mt-4 pt-3.5 border-t border-slate-800/80">
          <div class="${eqClass}" data-eq data-bars="16" aria-hidden="true"></div>
          <div class="flex items-center gap-3">
            <button
              id="play-${track.id}"
              type="button"
              data-play-btn
              aria-label="Reproducir ${safeTitle}"
              aria-pressed="false"
              class="${playBtnClasses}"
            >
              <svg data-icon-play class="w-5 h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.6-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z" />
              </svg>
              <svg data-icon-pause class="w-5 h-5 hidden" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4" width="4.5" height="16" rx="1.5" />
                <rect x="13.5" y="4" width="4.5" height="16" rx="1.5" />
              </svg>
            </button>
            <div class="flex-1 min-w-0">
              <div
                role="slider"
                tabindex="0"
                aria-label="Progreso de ${safeTitle}"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow="0"
                data-scrubber
                class="scrubber-track"
              >
                <div class="scrubber-rail">
                  <div data-scrubber-fill class="scrubber-fill"></div>
                  <div data-scrubber-thumb class="scrubber-thumb"></div>
                </div>
              </div>
              <div class="flex justify-between text-[11px] font-mono text-slate-400">
                <span data-time-current class="${currentTimeClass}">0:00</span>
                <span data-time-total>${initialDur}</span>
              </div>
            </div>
          </div>
          <p data-audio-error class="hidden mt-2 text-xs text-amber-300">
            No se pudo cargar este audio en este momento.
          </p>
        </div>
      `;

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  /* ==========================================================================
     3. MOTOR DE AUDIO REAL (HTML5 <audio> + Web Audio AnalyserNode opcional)
     ========================================================================== */
  class StudioAudioEngine {
    constructor() {
      this.ctx = null;
      this.analyser = null;
      this.masterGain = null;
      this.freqData = null;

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

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        try {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = 1.0;

          this.analyser = this.ctx.createAnalyser();
          this.analyser.fftSize = 128;
          this.analyser.smoothingTimeConstant = 0.78;

          this.masterGain.connect(this.analyser);
          this.analyser.connect(this.ctx.destination);
          this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
        } catch (_) {
          this.ctx = null;
          return false;
        }
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    registerPlayer(id, elements, fallbackDuration, title) {
      const audioEl = elements.audioEl;
      const st = {
        title: title || id,
        currentTime: 0,
        duration: fallbackDuration || 0,
        isPlaying: false,
        audioEl,
        mediaSource: null,
        hasError: false,
      };

      this.state.set(id, st);
      this.players.set(id, elements);

      if (audioEl) {
        const syncDuration = () => {
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            st.duration = audioEl.duration;
            this.renderPlayerUI(id);
          }
        };

        if (audioEl.readyState >= 1) {
          syncDuration();
        }
        audioEl.addEventListener('loadedmetadata', syncDuration);
        audioEl.addEventListener('durationchange', syncDuration);

        audioEl.addEventListener('ended', () => {
          st.currentTime = 0;
          audioEl.currentTime = 0;
          this.pause(id);
        });

        audioEl.addEventListener('error', () => {
          st.hasError = true;
          st.isPlaying = false;
          if (this.activeId === id) {
            this.activeId = null;
          }
          this.renderPlayerUI(id);
        });

        audioEl.addEventListener('pause', () => {
          if (st.isPlaying && audioEl.ended) {
            st.currentTime = 0;
            this.pause(id);
          }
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

    ensureAudioSource(id) {
      const st = this.state.get(id);
      if (!st || !st.audioEl) return;
      const audio = st.audioEl;
      const dataSrc = audio.getAttribute('data-src');
      if (!audio.getAttribute('src') && dataSrc) {
        audio.src = dataSrc;
      } else if (st.hasError || audio.error) {
        st.hasError = false;
        if (dataSrc && !audio.getAttribute('src')) {
          audio.src = dataSrc;
        }
        audio.load();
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

      this.ensureAudioSource(id);
      st.hasError = false;
      const audio = st.audioEl;

      if (st.duration > 0 && st.currentTime >= st.duration - 0.25) {
        st.currentTime = 0;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          try {
            audio.currentTime = 0;
          } catch (_) {}
        }
      }

      // Conectar AnalyserNode solo en el primer Play sobre HTTP/HTTPS mismo origen
      if (!st.mediaSource && window.location.protocol !== 'file:') {
        const hasAudioCtx = this.ensureContext();
        if (hasAudioCtx) {
          try {
            st.mediaSource = this.ctx.createMediaElementSource(audio);
            st.mediaSource.connect(this.masterGain);
          } catch (_) {
            // Reproducción directa HTML5 si el navegador restringe MediaElementSource
          }
        }
      } else if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      this.activeId = id;
      st.isPlaying = true;
      this.renderPlayerUI(id);
      this.startAnimationLoop();

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Si autoplay es bloqueado, mantener la UI sincronizada sin romper la app
          if (audio.error) {
            st.hasError = true;
            st.isPlaying = false;
            if (this.activeId === id) {
              this.activeId = null;
            }
            this.renderPlayerUI(id);
          }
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

      this.ensureAudioSource(id);
      const clamped = Math.max(0, Math.min(1, ratio));
      const newTime = clamped * st.duration;
      st.currentTime = newTime;

      if (st.audioEl && Number.isFinite(st.audioEl.duration) && st.audioEl.duration > 0) {
        try {
          st.audioEl.currentTime = Math.min(newTime, st.audioEl.duration);
        } catch (_) {}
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

      let hasLiveFreq = false;
      if (this.analyser && this.freqData) {
        this.analyser.getByteFrequencyData(this.freqData);
        for (let i = 0; i < 16; i++) {
          if (this.freqData[i] > 4) {
            hasLiveFreq = true;
            break;
          }
        }
      }

      const count = ui.bars.length;
      for (let i = 0; i < count; i++) {
        let pct;
        if (hasLiveFreq) {
          const binIndex = Math.min(
            this.freqData.length - 1,
            Math.floor((i / count) * (this.freqData.length * 0.65)) + 1
          );
          const raw = this.freqData[binIndex] / 255;
          pct = Math.max(16, Math.min(100, Math.round(raw * 115 + 14)));
        } else {
          const wave = Math.sin(now * 0.009 + i * 0.7) * 0.5 + 0.5;
          const wave2 = Math.cos(now * 0.015 - i * 0.4) * 0.5 + 0.5;
          pct = Math.round(22 + wave * 45 + wave2 * 28);
        }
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
        if (id === 'hero-spot-oficial') {
          ui.durationBadge.textContent = `EDICIÓN 2027 • ${totalStr}`;
        } else {
          ui.durationBadge.textContent = totalStr;
        }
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
    const durationById = new Map(DEMO_CATALOG.map((t) => [t.id, t.duration]));
    durationById.set('hero-spot-oficial', 60.05);

    document.querySelectorAll('[data-audio-player]').forEach((root) => {
      const id = root.getAttribute('data-audio-player');
      const title = root.getAttribute('data-track-title') || id;
      const audioEl = root.querySelector('[data-audio-el]');
      if (!audioEl) return;

      const eqContainer = root.querySelector('[data-eq]');
      const barCount = Number(eqContainer?.getAttribute('data-bars') || 16);
      const bars = [];

      if (eqContainer) {
        eqContainer.innerHTML = '';
        for (let i = 0; i < barCount; i++) {
          const bar = document.createElement('span');
          bar.className = 'eq-bar';
          bar.style.setProperty('--i', i);
          const resting = 22 + ((i * 17) % 38);
          bar.style.height = `${resting}%`;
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
        durationById.get(id) || 0,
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
     4. FILTROS POR CATEGORÍA, BÚSQUEDA EN VIVO Y EXPANSIÓN DEL CATÁLOGO
     ========================================================================== */
  function initCatalogFilters(engine) {
    const grid = document.getElementById('audio-demos-grid');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.demo-audio-card'));
    const tabs = Array.from(document.querySelectorAll('[data-filter]'));
    const searchInput = document.getElementById('demo-search-input');
    const searchClear = document.getElementById('demo-search-clear');
    const summaryEl = document.getElementById('demo-results-summary');
    const emptyEl = document.getElementById('demo-empty-state');
    const resetBtn = document.getElementById('demo-reset-filters-btn');
    const toggleWrap = document.getElementById('toggle-all-demos-wrap');
    const toggleBtn = document.getElementById('toggle-all-demos-btn');
    const toggleLabel = toggleBtn?.querySelector('[data-toggle-label]');
    const toggleIcon = toggleBtn?.querySelector('[data-toggle-icon]');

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

    let activeCategory = 'todos';
    let searchQuery = '';
    let showAllInTodos = false;

    const applyFilter = (animate = false) => {
      const q = normalizeSearch(searchQuery);
      const isCompact = activeCategory === 'todos' && !q && !showAllInTodos;

      const matching = [];
      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const haystack = card.getAttribute('data-search') || '';
        const catMatch = activeCategory === 'todos' || cat === activeCategory;
        const textMatch = !q || haystack.includes(q);
        const matched = catMatch && textMatch;
        if (matched) matching.push(card);

        const shouldShow = matched && (!isCompact || matching.length <= COMPACT_INITIAL_COUNT);
        const wasHidden = card.classList.contains('hidden');

        if (shouldShow) {
          card.classList.remove('hidden');
          if (animate && wasHidden) {
            card.classList.remove('demo-fade-in');
            void card.offsetWidth;
            card.classList.add('demo-fade-in');
          }
        } else {
          // Pausar si el audio activo queda oculto por filtro/búsqueda
          const playerId = card.getAttribute('data-audio-player');
          if (engine && engine.activeId === playerId) {
            engine.pause(playerId);
          }
          card.classList.add('hidden');
        }
      });

      const visibleCount = isCompact ? Math.min(matching.length, COMPACT_INITIAL_COUNT) : matching.length;
      const totalInCat = activeCategory === 'todos' ? cards.length : (counts[activeCategory] || 0);

      if (summaryEl) {
        if (matching.length === 0) {
          summaryEl.textContent = '0 demos encontrados';
        } else if (isCompact && matching.length > COMPACT_INITIAL_COUNT) {
          summaryEl.textContent = `Mostrando ${visibleCount} de ${cards.length} demos reales`;
        } else if (q) {
          summaryEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'resultado' : 'resultados'} para "${searchQuery.trim()}"`;
        } else if (activeCategory === 'todos') {
          summaryEl.textContent = `Mostrando todos los ${cards.length} demos reales`;
        } else {
          const catLabel = CATEGORY_META[activeCategory]?.label || activeCategory;
          summaryEl.textContent = `${totalInCat} demos en ${catLabel}`;
        }
      }

      if (emptyEl) {
        emptyEl.classList.toggle('hidden', matching.length > 0);
      }

      if (toggleWrap && toggleBtn) {
        const showToggle = activeCategory === 'todos' && !q && cards.length > COMPACT_INITIAL_COUNT;
        toggleWrap.classList.toggle('hidden', !showToggle);
        if (showToggle) {
          toggleBtn.setAttribute('aria-expanded', showAllInTodos ? 'true' : 'false');
          if (toggleLabel) {
            toggleLabel.textContent = showAllInTodos
              ? `Mostrar vista compacta (${COMPACT_INITIAL_COUNT})`
              : `Ver todos los demos (${cards.length})`;
          }
          if (toggleIcon) {
            toggleIcon.style.transform = showAllInTodos ? 'rotate(180deg)' : 'rotate(0deg)';
          }
        }
      }

      if (searchClear) {
        searchClear.classList.toggle('hidden', !searchQuery);
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCategory = tab.getAttribute('data-filter') || 'todos';
        tabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle('is-active', isActive);
          t.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        applyFilter(true);
      });
    });

    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      applyFilter(true);
    });

    searchClear?.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      applyFilter(true);
    });

    resetBtn?.addEventListener('click', () => {
      activeCategory = 'todos';
      searchQuery = '';
      showAllInTodos = false;
      if (searchInput) searchInput.value = '';
      tabs.forEach((t) => {
        const isAll = t.getAttribute('data-filter') === 'todos';
        t.classList.toggle('is-active', isAll);
        t.setAttribute('aria-selected', isAll ? 'true' : 'false');
      });
      applyFilter(true);
    });

    toggleBtn?.addEventListener('click', () => {
      showAllInTodos = !showAllInTodos;
      applyFilter(true);
      if (!showAllInTodos) {
        document.getElementById('demos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    applyFilter(false);
  }

  /* ==========================================================================
     5. CANVAS LIGERO DE CHISPAS Y DESTELLOS — AÑO NUEVO 2027
     ========================================================================== */
  function initNewYearCanvas() {
    const canvas = document.getElementById('ny-celebration-canvas');
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    const isMobile = window.innerWidth < 768;
    const SPARK_COUNT = isMobile ? 22 : 40;
    const PALETTE = [
      '253, 230, 138', // champagne
      '245, 158, 11',  // gold warm
      '234, 179, 8',   // gold metallic
      '0, 210, 255',   // cyan electric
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

      // Chispas flotantes suaves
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

      // Destellos radiales minimalistas ocasionales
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
     6. LIGHTBOX MODAL PARA FLYER Y PARTITURA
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
     7. NAVBAR FIJA COMPACTABLE Y MENÚ MÓVIL HAMBURGUESA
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
     8. SCROLL REVEAL ESCALONADO (Intersection Observer)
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
     9. ACORDEÓN DE PREGUNTAS FRECUENTES (FAQ)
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
     10. MICRO-INTERACCIÓN: BRILLO DINÁMICO EN TARJETAS AL PASAR EL CURSOR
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
    renderDemoCatalog();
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
