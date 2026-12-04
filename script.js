(() => {
  'use strict';

  const SCENES = [
    {
      id: 1,
      label: '01 — ETERNAL ROSES',
      headlinePrefix: 'LOVE IN FULL',
      headlineItalic: 'bloom.',
      name: 'Red Rose & Lavender Bouquet',
      desc: 'Velvet crimson garden roses woven with dried French lavender and hand-dyed silk.',
      price: 2499,
      darkInk: false,
      src: 'clips/clip1.mp4',
      altSrc: 'assets/clips/clip1.mp4',
      poster: 'assets/clips/clip1.jpg',
      thumb: 'assets/clips/thumb1.jpg',
      bg: '#250406',
      petals: ['#8b0f23', '#c21f3a', '#e8a0b0'],
      ribbon: '#e8b4c0',
      fallbackDir: 'Frames/flower_clip_frames_30fps',
      fallbackCount: 235,
    },
    {
      id: 2,
      label: '02 — LILY & TULIP',
      headlinePrefix: 'PURITY IN EVERY',
      headlineItalic: 'petal.',
      name: 'White Lily & Tulip Bouquet',
      desc: 'Luminous oriental lilies paired with coral and blush Dutch tulips in morning light.',
      price: 2199,
      darkInk: true,
      src: 'clips/clip2.mp4',
      altSrc: 'assets/clips/clip2.mp4',
      poster: 'assets/clips/clip2.jpg',
      thumb: 'assets/clips/thumb2.jpg',
      bg: '#627451',
      petals: ['#f4efe6', '#ffffff', '#f08a4b'],
      ribbon: '#f6f1e7',
      fallbackDir: 'Frames/website_hero_scene_frames_jpg',
      fallbackCount: 238,
    },
    {
      id: 3,
      label: '03 — SUNFLOWER',
      headlinePrefix: 'SEND A LITTLE',
      headlineItalic: 'sunshine.',
      name: 'Sunflower Bouquet',
      desc: 'Radiant golden sunflowers arranged with wild chamomile and warm satin ribbon.',
      price: 1799,
      darkInk: true,
      src: 'clips/clip3.mp4',
      altSrc: 'assets/clips/clip3.mp4',
      poster: 'assets/clips/clip3.jpg',
      thumb: 'assets/clips/thumb3.jpg',
      bg: '#947a53',
      petals: ['#f7c600', '#ffdc3a', '#e8a800'],
      ribbon: '#ffe27a',
      fallbackDir: 'Frames/frames_30fps_1',
      fallbackCount: 240,
    },
    {
      id: 4,
      label: '04 — PEONY DREAMS',
      headlinePrefix: 'SOFTNESS IN EVERY',
      headlineItalic: 'petal.',
      name: 'Blush Peony Bouquet',
      desc: 'Layered blush garden peonies wrapped in unbleached linen and champagne ribbon.',
      price: 2999,
      darkInk: true,
      src: 'clips/clip4.mp4',
      altSrc: 'assets/clips/clip4.mp4',
      poster: 'assets/clips/clip4.jpg',
      thumb: 'assets/clips/thumb4.jpg',
      bg: '#95765f',
      petals: ['#f4b6c6', '#f7d1da', '#e58aa5'],
      ribbon: '#f7c9d4',
      fallbackDir: 'Frames/hero_scene_frames_30fps_jpg',
      fallbackCount: 238,
    },
    {
      id: 5,
      label: '05 — THE COLLECTION',
      headlinePrefix: 'SIX FLOWERS. INFINITE',
      headlineItalic: 'feelings.',
      name: 'The Signature Bloom Box',
      desc: 'All signature blooms united in one architectural keepsake arrangement.',
      price: 4999,
      darkInk: false,
      src: 'clips/clip5.mp4',
      altSrc: 'assets/clips/clip5.mp4',
      poster: 'assets/clips/clip5.jpg',
      thumb: 'assets/clips/thumb5.jpg',
      bg: '#040505',
      petals: ['#c21f3a', '#f7c600', '#f4b6c6', '#ffffff'],
      ribbon: '#e8c36a',
      fallbackDir: 'Frames/frames_30fps_hero',
      fallbackCount: 237,
    },
  ];

  const FLOWERS = [
    { id: 'rose', label: 'Rose', price: 450 },
    { id: 'lily', label: 'Lily', price: 380 },
    { id: 'sunflower', label: 'Sunflower', price: 320 },
    { id: 'peony', label: 'Peony', price: 550 },
    { id: 'tulip', label: 'Tulip', price: 360 },
  ];

  const WRAPS = [
    { id: 'burgundy', label: 'Burgundy Silk', price: 250 },
    { id: 'sage', label: 'Sage Linen', price: 200 },
    { id: 'champagne', label: 'Champagne Gold', price: 350 },
    { id: 'blush', label: 'Blush Satin', price: 250 },
  ];

  const SIZE_MULTIPLIERS = { S: 0.85, M: 1, L: 1.35 };

  const TRANSITION_MS = 420;
  const REDUCED_MS = 300;
  const HOLD_FRAME0_MS = 100;
  const OVERLAY_DELAY_MS = 5600;
  const WHEEL_QUIET_MS = 110;
  const STAGE_SLIDE_MS = 900;
  const LOADER_MAX_MS = 7000;
  const PETAL_COUNT = 36;
  const SLIDE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const loaderEl = document.getElementById('loader');
  const siteHeaderEl = document.getElementById('siteHeader');
  const navBrandBtn = document.getElementById('navBrandBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenuEl = document.getElementById('mobileMenu');
  const headerBagCountEl = document.getElementById('headerBagCount');
  const stageWrapperEl = document.getElementById('stageWrapper');
  const contentScrollerEl = document.getElementById('contentScroller');

  const layersContainer = document.getElementById('layersContainer');
  const fxCanvas = document.getElementById('fxCanvas');
  const fxCtx = fxCanvas.getContext('2d');

  const sceneOverlayEl = document.getElementById('sceneOverlay');
  const ovLabelEl = document.getElementById('ovLabel');
  const ovHeadlineEl = document.getElementById('ovHeadline');
  const ovDescEl = document.getElementById('ovDesc');
  const ovBouquetNameEl = document.getElementById('ovBouquetName');
  const ovPriceEl = document.getElementById('ovPrice');
  const ovShopBtn = document.getElementById('ovShopBtn');

  const dotButtons = Array.from(document.querySelectorAll('.scene-dot'));

  const collectionsGridEl = document.getElementById('collectionsGrid');
  const flowerChipsEl = document.getElementById('flowerChips');
  const wrapChipsEl = document.getElementById('wrapChips');
  const builderSizeChipsEl = document.getElementById('builderSizeChips');
  const builderBreakdownEl = document.getElementById('builderBreakdown');
  const builderTotalEl = document.getElementById('builderTotal');
  const builderAddBtn = document.getElementById('builderAddBtn');
  const newsletterFormEl = document.getElementById('newsletterForm');
  const newsletterEmailEl = document.getElementById('newsletterEmail');
  const newsletterStatusEl = document.getElementById('newsletterStatus');

  const drawerBackdropEl = document.getElementById('drawerBackdrop');
  const productDrawerEl = document.getElementById('productDrawer');
  const bagDrawerEl = document.getElementById('bagDrawer');
  const searchDrawerEl = document.getElementById('searchDrawer');

  const prodLabelEl = document.getElementById('prodLabel');
  const prodThumbEl = document.getElementById('prodThumb');
  const prodNameEl = document.getElementById('prodName');
  const prodDescEl = document.getElementById('prodDesc');
  const prodPriceEl = document.getElementById('prodPrice');
  const prodQtyValEl = document.getElementById('prodQtyVal');
  const prodAddBtn = document.getElementById('prodAddBtn');

  const bagItemsEl = document.getElementById('bagItems');
  const bagSubtotalEl = document.getElementById('bagSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutStatusEl = document.getElementById('checkoutStatus');
  const searchInputEl = document.getElementById('searchInput');
  const searchResultsEl = document.getElementById('searchResults');
  const toastEl = document.getElementById('toast');

  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundWave1 = document.getElementById('soundWave1');
  const soundWave2 = document.getElementById('soundWave2');
  const soundMuteX = document.getElementById('soundMuteX');

  let viewMode = 'stage'; // 'stage' | 'content'
  let isModeSliding = false;
  let currentIndex = 0;
  let isTransitioning = false;
  let wheelLockedUntilQuiet = false;
  let wheelQuietTimer = null;
  let holdTimer = null;
  let overlayTimer = null;
  let toastTimer = null;
  let loaderDismissed = false;
  let autoplayBlocked = false;
  let fxRafId = null;
  let fxState = null;
  let activeDrawer = null;

  let activeProductIdx = 0;
  let activeProductSize = 'M';
  let activeProductQty = 1;

  const bag = []; // { id, name, thumb, meta, unitPrice, qty }

  const builderState = {
    flowers: new Set(['rose', 'peony']),
    wrap: 'burgundy',
    size: 'M',
  };

  function formatINR(num) {
    return `₹${Number(num).toLocaleString('en-IN')}`;
  }

  // ---------------------------------------------------------------------------
  // Pre-rendered petal sprite cache (silky organic petals, zero runtime blur)
  // ---------------------------------------------------------------------------
  const SPRITE_W = 80;
  const SPRITE_H = 110;
  const petalSpriteBank = SCENES.map((scene) =>
    scene.petals.map((color) =>
      [0, 1, 2, 3].map((variant) => {
        const c = document.createElement('canvas');
        c.width = SPRITE_W;
        c.height = SPRITE_H;
        const g = c.getContext('2d');

        const w = SPRITE_W * (0.68 + (variant % 3) * 0.1);
        const h = SPRITE_H * (0.86 - variant * 0.04);
        const cx = SPRITE_W * 0.5;
        const cy = SPRITE_H * 0.52;
        const skew = (variant - 1.5) * 0.15;

        g.save();
        g.translate(cx, cy);
        g.beginPath();
        g.moveTo(0, -h * 0.5);
        g.bezierCurveTo(w * (0.64 + skew), -h * 0.22, w * 0.52, h * 0.36, 0, h * 0.48);
        g.bezierCurveTo(-w * 0.52, h * 0.36, -w * (0.64 - skew), -h * 0.22, 0, -h * 0.5);
        g.closePath();

        const grad = g.createRadialGradient(-w * 0.12, -h * 0.1, w * 0.06, 0, 0, h * 0.56);
        grad.addColorStop(0, 'rgba(255, 252, 248, 0.9)');
        grad.addColorStop(0.32, color);
        grad.addColorStop(0.85, color);
        grad.addColorStop(1, 'rgba(255, 248, 240, 0.25)');
        g.fillStyle = grad;
        g.fill();

        g.beginPath();
        g.moveTo(0, -h * 0.36);
        g.quadraticCurveTo(w * 0.12, 0, 0, h * 0.34);
        g.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        g.lineWidth = 1.6;
        g.stroke();

        g.restore();
        return c;
      })
    )
  );

  function seededRand(seed) {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  const petals = Array.from({ length: PETAL_COUNT }, (_, i) => {
    const r1 = seededRand(i * 11 + 1);
    const r2 = seededRand(i * 11 + 2);
    const r3 = seededRand(i * 11 + 3);
    const r4 = seededRand(i * 11 + 4);
    const r5 = seededRand(i * 11 + 5);
    const r6 = seededRand(i * 11 + 6);
    const tier = i < 16 ? 'curtain' : i < 26 ? 'foreground' : 'trail';
    const baseScale =
      tier === 'foreground'
        ? 1.35 + r1 * 1.15
        : tier === 'curtain'
          ? 0.65 + r1 * 0.9
          : 0.38 + r1 * 0.6;
    return {
      variant: i % 4,
      colorOffset: i,
      tier,
      baseScale,
      yStart: tier === 'curtain' ? 0.02 + r2 * 0.96 : 0.08 + r2 * 0.84,
      yEnd: tier === 'curtain' ? 0.02 + r3 * 0.96 : (r3 - 0.18) * 1.25,
      arcLift: (r4 - 0.5) * (tier === 'curtain' ? 0.25 : 0.72),
      delay: tier === 'curtain' ? r5 * 0.08 : tier === 'foreground' ? 0.05 + r5 * 0.16 : 0.14 + r5 * 0.24,
      span: 0.58 + r6 * 0.22,
      rotStart: r1 * Math.PI * 2,
      rotSpeed: (r2 - 0.5) * Math.PI * 7.5,
    };
  });

  // ---------------------------------------------------------------------------
  // Layout positioning: solid top nav covering baked nav + counter pill over 01/04
  // ---------------------------------------------------------------------------
  function getRenderedMediaRect() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const contain = vw <= vh;
    const scale = contain ? Math.min(vw / 1920, vh / 1080) : Math.max(vw / 1920, vh / 1080);
    const width = 1920 * scale;
    const height = 1080 * scale;
    return {
      left: (vw - width) * 0.5,
      top: (vh - height) * 0.5,
      width,
      height,
    };
  }

  function positionChrome() {
    // Layout sizing kept for resize hooks
  }

  function updateUITheme(index) {
    const sc = SCENES[index];
    document.documentElement.style.setProperty('--scene-bg', sc.bg);
    dotButtons.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === index);
    });
  }

  // ---------------------------------------------------------------------------
  // Scene Content Overlay (shows after baked text dissolves, fades out on transition)
  // ---------------------------------------------------------------------------
  function populateSceneOverlay(index) {
    const sc = SCENES[index];
    ovLabelEl.textContent = sc.label;
    ovHeadlineEl.innerHTML = `${sc.headlinePrefix} <em>${sc.headlineItalic}</em>`;
    ovDescEl.textContent = sc.desc;
    ovBouquetNameEl.textContent = sc.name;
    ovPriceEl.textContent = formatINR(sc.price);
    sceneOverlayEl.classList.toggle('is-dark-ink', Boolean(sc.darkInk));
    sceneOverlayEl.classList.toggle('is-card-backdrop', index === SCENES.length - 1);
  }

  function hideSceneOverlay() {
    clearTimeout(overlayTimer);
    sceneOverlayEl.classList.remove('is-shown');
  }

  function showSceneOverlayNow(index) {
    if (viewMode !== 'stage' || isTransitioning || index !== currentIndex) return;
    populateSceneOverlay(index);
    sceneOverlayEl.classList.add('is-shown');
  }

  // ---------------------------------------------------------------------------
  // Unified global fallback frame loader (pauses during active transitions)
  // ---------------------------------------------------------------------------
  let globalActiveWorkers = 0;
  function kickGlobalFrameLoader() {
    if (isTransitioning) return;
    const MAX_GLOBAL_WORKERS = 4;
    while (globalActiveWorkers < MAX_GLOBAL_WORKERS) {
      const task = pickNextGlobalFrameTask();
      if (!task) break;
      globalActiveWorkers++;
      task.ctrl.fb.loadFrameAt(task.frameIdx).finally(() => {
        globalActiveWorkers--;
        if (!isTransitioning) kickGlobalFrameLoader();
      });
    }
  }

  function pickNextGlobalFrameTask() {
    const order = [currentIndex];
    for (let d = 1; d < SCENES.length; d++) {
      if (currentIndex + d < SCENES.length) order.push(currentIndex + d);
      if (currentIndex - d >= 0) order.push(currentIndex - d);
    }

    for (const idx of order) {
      const fb = sceneControllers[idx].fb;
      if (fb && !fb.hasFrame(0) && !fb.isLoading(0)) {
        return { ctrl: sceneControllers[idx], frameIdx: 0 };
      }
    }

    const curFb = sceneControllers[currentIndex].fb;
    if (curFb) {
      const f = curFb.pickNextBefore(60);
      if (f !== -1) return { ctrl: sceneControllers[currentIndex], frameIdx: f };
    }

    for (const idx of order) {
      const fb = sceneControllers[idx].fb;
      if (!fb) continue;
      const f = fb.pickNextFrame();
      if (f !== -1) return { ctrl: sceneControllers[idx], frameIdx: f };
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // Scene controllers (native <video> + JPG-frame fallback when MP4 absent)
  // ---------------------------------------------------------------------------
  const sceneControllers = SCENES.map((scene, index) => {
    const layer = document.createElement('div');
    layer.className = 'scene-layer';
    layer.dataset.scene = String(scene.id);

    const video = document.createElement('video');
    video.className = 'scene-video';
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.preload = 'auto';
    video.poster = scene.poster;
    video.controls = false;

    layer.appendChild(video);
    layersContainer.appendChild(layer);

    const ctrl = {
      index,
      scene,
      layer,
      video,
      mode: 'video',
      ready: false,
      readyCallbacks: [],
      fb: null,
    };

    function notifyReady() {
      if (ctrl.ready) return;
      ctrl.ready = true;
      ctrl.readyCallbacks.splice(0).forEach((cb) => cb());
    }

    function initFallbackPlayer() {
      if (ctrl.fb) return;
      ctrl.mode = 'frames';
      video.style.display = 'none';

      const canvas = document.createElement('canvas');
      canvas.className = 'scene-fallback-canvas';
      layer.appendChild(canvas);

      const ctx = canvas.getContext('2d', { alpha: false });
      const count = scene.fallbackCount;
      const images = new Array(count).fill(null);
      const loading = new Set();
      let currentFrame = 0;
      let playing = false;
      let playStartTime = 0;
      let playStartFrame = 0;
      let playRaf = null;
      let lastDrawn = -1;

      function frameUrl(i) {
        const n = String(i + 1).padStart(5, '0');
        return `${scene.fallbackDir}/frame_${n}.jpg`;
      }

      function drawImageFit(img, frameIdx) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        if (canvas.width !== vw || canvas.height !== vh) {
          canvas.width = vw;
          canvas.height = vh;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.imageSmoothingEnabled = true;

        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const cropY = Math.round(ih * 0.008);
        const sh = Math.max(1, ih - cropY * 2);
        const contain = vw <= vh;
        const scale = contain ? Math.min(vw / iw, vh / sh) : Math.max(vw / iw, vh / sh);
        const dw = iw * scale;
        const dh = sh * scale;
        const dx = (vw - dw) * 0.5;
        const dy = (vh - dh) * 0.5;

        if (contain) {
          ctx.fillStyle = scene.bg;
          ctx.fillRect(0, 0, vw, vh);
        }
        ctx.drawImage(img, 0, cropY, iw, sh, dx, dy, dw, dh);

        // Mask bottom-left "01 / 04" watermark cleanly
        ctx.drawImage(
          img,
          Math.round(iw * 0.018),
          Math.round(ih * 0.865),
          Math.round(iw * 0.066),
          Math.round(ih * 0.044),
          dx + dw * 0.018,
          dy + dh * 0.912,
          dw * 0.066,
          dh * 0.05
        );

        // Mask baked "SCROLL TO DISCOVER" + arrow while it is visible (frames 0..95 on clips 1-4, all frames on clip 5)
        if (index === 4 || frameIdx <= 95) {
          const scSx = Math.round(iw * 0.435);
          const scSw = Math.round(iw * 0.13);
          const scDx = dx + dw * 0.435;
          const scDw = dw * 0.13;
          const scTopSy = Math.round(ih * 0.855);
          const scBotSy = Math.round(ih * 0.962);
          const scStripH = Math.max(4, Math.round(ih * 0.015));

          ctx.drawImage(img, scSx, scTopSy, scSw, scStripH, scDx, dy + dh * 0.876, scDw, dh * 0.048);
          ctx.drawImage(img, scSx, scBotSy, scSw, scStripH, scDx, dy + dh * 0.916, scDw, dh * 0.048);
          ctx.save();
          ctx.globalAlpha = 0.5;
          ctx.drawImage(img, scSx, scTopSy, scSw, scStripH, scDx, dy + dh * 0.905, scDw, dh * 0.028);
          ctx.restore();
        }
      }

      function findNearest(idx) {
        if (images[idx]) return idx;
        for (let off = 1; off < count; off++) {
          if (idx + off < count && images[idx + off]) return idx + off;
          if (idx - off >= 0 && images[idx - off]) return idx - off;
        }
        return -1;
      }

      function renderFrame(idx, force) {
        const avail = findNearest(idx);
        if (avail === -1) return;
        if (!force && avail === lastDrawn) return;
        drawImageFit(images[avail], avail);
        lastDrawn = avail;
      }

      function loadOne(idx) {
        if (idx < 0 || idx >= count || images[idx] || loading.has(idx)) return Promise.resolve();
        loading.add(idx);
        return new Promise((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.src = frameUrl(idx);
          const done = () => {
            loading.delete(idx);
            images[idx] = img;
            if (idx === 0) {
              renderFrame(0, true);
              notifyReady();
            } else if (idx === currentFrame) {
              renderFrame(idx, true);
            }
            resolve();
          };
          img.onload = () => {
            if (typeof img.decode === 'function') img.decode().then(done, done);
            else done();
          };
          img.onerror = () => {
            loading.delete(idx);
            resolve();
          };
        });
      }

      let nextSequentialIdx = 0;

      function pickNextBefore(limit) {
        const cap = Math.min(limit, count);
        for (let i = 0; i < cap; i++) {
          if (!images[i] && !loading.has(i)) return i;
        }
        return -1;
      }

      function pickNextFallbackFrame() {
        while (nextSequentialIdx < count) {
          const i = nextSequentialIdx++;
          if (!images[i] && !loading.has(i)) return i;
        }
        return -1;
      }

      function stepPlay(now) {
        if (!playing) {
          playRaf = null;
          return;
        }
        const elapsedSec = (now - playStartTime) / 1000;
        const target = Math.min(count - 1, playStartFrame + Math.floor(elapsedSec * 30));
        currentFrame = target;
        renderFrame(target, false);

        if (target >= count - 1) {
          playing = false;
          playRaf = null;
          showSceneOverlayNow(ctrl.index);
          return;
        }
        playRaf = requestAnimationFrame(stepPlay);
      }

      ctrl.fb = {
        pickNextBefore,
        pickNextFrame: pickNextFallbackFrame,
        loadFrameAt: loadOne,
        hasFrame(idx) {
          return Boolean(images[idx]);
        },
        isLoading(idx) {
          return loading.has(idx);
        },
        seekZero() {
          playing = false;
          if (playRaf !== null) {
            cancelAnimationFrame(playRaf);
            playRaf = null;
          }
          currentFrame = 0;
          renderFrame(0, false);
        },
        playOnce() {
          if (currentFrame >= count - 1) {
            showSceneOverlayNow(ctrl.index);
            return;
          }
          playing = true;
          playStartFrame = currentFrame;
          playStartTime = performance.now();
          if (playRaf === null) {
            playRaf = requestAnimationFrame(stepPlay);
          }
        },
        pause() {
          playing = false;
          if (playRaf !== null) {
            cancelAnimationFrame(playRaf);
            playRaf = null;
          }
        },
        redraw() {
          renderFrame(currentFrame, true);
        },
      };

      kickGlobalFrameLoader();
    }

    function startMediaLoad(clipMap) {
      if (clipMap && Object.prototype.hasOwnProperty.call(clipMap, scene.id)) {
        const availableSrc = clipMap[scene.id];
        if (!availableSrc) {
          initFallbackPlayer();
          return;
        }
        video.src = availableSrc;
        video.load();
        return;
      }

      const candidates = [scene.src, scene.altSrc];
      let candidateIdx = 0;

      function tryNextVideo() {
        if (candidateIdx >= candidates.length) {
          initFallbackPlayer();
          return;
        }
        video.src = candidates[candidateIdx++];
        video.load();
      }

      video.addEventListener('error', tryNextVideo);
      tryNextVideo();
    }

    video.addEventListener('canplaythrough', notifyReady, { once: true });
    video.addEventListener('canplay', () => {
      setTimeout(notifyReady, 120);
    }, { once: true });
    video.addEventListener('ended', () => {
      video.pause();
      showSceneOverlayNow(ctrl.index);
    });

    ctrl.startMediaLoad = startMediaLoad;
    return ctrl;
  });

  function waitUntilReady(ctrl) {
    if (ctrl.ready) return Promise.resolve();
    return new Promise((resolve) => {
      ctrl.readyCallbacks.push(resolve);
    });
  }

  function seekToZeroAndWait(ctrl) {
    if (ctrl.mode === 'frames' && ctrl.fb) {
      ctrl.fb.seekZero();
      return Promise.resolve();
    }
    const v = ctrl.video;
    v.pause();
    if (Math.abs(v.currentTime) < 0.02 && v.readyState >= 2) return Promise.resolve();
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        v.removeEventListener('seeked', finish);
        resolve();
      };
      v.addEventListener('seeked', finish, { once: true });
      try {
        v.currentTime = 0;
      } catch {
        finish();
      }
      setTimeout(finish, 350);
    });
  }

  function pauseScene(ctrl) {
    if (ctrl.mode === 'frames' && ctrl.fb) {
      ctrl.fb.pause();
      return;
    }
    ctrl.video.pause();
  }

  function playSceneOnce(ctrl) {
    if (ctrl.mode === 'frames' && ctrl.fb) {
      ctrl.fb.playOnce();
      return;
    }
    const p = ctrl.video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        autoplayBlocked = true;
      });
    }
  }

  window.addEventListener('pointerdown', () => {
    if (!autoplayBlocked) return;
    autoplayBlocked = false;
    playSceneOnce(sceneControllers[currentIndex]);
  }, { passive: true });

  // ---------------------------------------------------------------------------
  // Canvas FX overlay (36 petals + ribbon swoosh)
  // ---------------------------------------------------------------------------
  function resizeFxCanvas() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
    fxCtx.setTransform(1, 0, 0, 1, 0, 0);
  }

  function drawRibbonSwoosh(ctx, w, h, progress, direction, color) {
    const ease = progress < 0.5
      ? 8 * progress * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 4) / 2;
    const head = direction === 1 ? 1.38 - ease * 1.92 : -0.38 + ease * 1.92;
    const tail = head + (direction === 1 ? 0.88 : -0.88);
    const alpha = Math.sin(progress * Math.PI) * 0.88;
    if (alpha <= 0.01) return;

    const x0 = tail * w;
    const x1 = head * w;
    const cx = (x0 + x1) * 0.5;
    const yTop = h * 0.2;
    const yBot = h * 0.8;
    const thick = Math.max(36, h * 0.11) * Math.sin(progress * Math.PI);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;

    ctx.beginPath();
    ctx.moveTo(x0, yTop);
    ctx.bezierCurveTo(cx - w * 0.14, yTop - h * 0.2, cx + w * 0.12, yBot + h * 0.16, x1, h * 0.52);
    ctx.bezierCurveTo(
      cx + w * 0.08,
      yBot + h * 0.16 + thick,
      cx - w * 0.1,
      yTop - h * 0.2 + thick * 0.4,
      x0,
      yTop + thick * 0.25
    );
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = alpha * 0.55;
    ctx.strokeStyle = 'rgba(255, 252, 246, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, yTop + thick * 0.1);
    ctx.bezierCurveTo(
      cx - w * 0.12,
      yTop - h * 0.2 + thick * 0.12,
      cx + w * 0.1,
      yBot + h * 0.16 + thick * 0.3,
      x1,
      h * 0.52 + thick * 0.18
    );
    ctx.stroke();
    ctx.restore();
  }

  function renderFxFrame(now) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    fxCtx.clearRect(0, 0, w, h);

    if (!fxState) {
      fxRafId = null;
      return;
    }

    const elapsed = now - fxState.startTime;
    const t = Math.min(1, elapsed / fxState.duration);
    const { outIdx, inIdx, direction } = fxState;

    drawRibbonSwoosh(fxCtx, w, h, t, direction, SCENES[inIdx].ribbon);

    const outBank = petalSpriteBank[outIdx];
    const inBank = petalSpriteBank[inIdx];

    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      const local = (t - p.delay) / p.span;
      if (local <= 0 || local >= 1) continue;

      const ease = local < 0.5
        ? 4 * local * local * local
        : 1 - Math.pow(-2 * local + 2, 3) / 2;
      const xStart = direction === 1 ? (p.tier === 'curtain' ? 1.05 : 1.2) : (p.tier === 'curtain' ? -0.05 : -0.2);
      const xEnd = direction === 1 ? -0.24 : 1.24;
      const ctrlX = (xStart + xEnd) * 0.5;
      const ctrlY = (p.yStart + p.yEnd) * 0.5 + p.arcLift;

      const inv = 1 - ease;
      const nx = inv * inv * xStart + 2 * inv * ease * ctrlX + ease * ease * xEnd;
      const ny = inv * inv * p.yStart + 2 * inv * ease * ctrlY + ease * ease * p.yEnd;

      const envelope = Math.sin(local * Math.PI);
      const scale = p.baseScale * (0.68 + 0.45 * envelope);
      const alpha = Math.min(1, envelope * 1.75);

      const bank = (p.tier === 'curtain' ? t < 0.4 : t < 0.55) ? outBank : inBank;
      const sprite = bank[p.colorOffset % bank.length][p.variant];

      fxCtx.save();
      fxCtx.globalAlpha = alpha;
      fxCtx.translate(nx * w, ny * h);
      fxCtx.rotate(p.rotStart + p.rotSpeed * ease * direction);
      fxCtx.scale(scale, scale);
      fxCtx.drawImage(sprite, -SPRITE_W * 0.5, -SPRITE_H * 0.5);
      fxCtx.restore();
    }

    if (t < 1) {
      fxRafId = requestAnimationFrame(renderFxFrame);
    } else {
      fxCtx.clearRect(0, 0, w, h);
      fxState = null;
      fxRafId = null;
    }
  }

  function startFxBurst(outIdx, inIdx, direction, duration) {
    fxState = { outIdx, inIdx, direction, duration, startTime: performance.now() };
    if (fxRafId === null) {
      fxRafId = requestAnimationFrame(renderFxFrame);
    }
  }

  // ---------------------------------------------------------------------------
  // Scene transitions (preserved right-side slide + fade overlay out in 220ms)
  // ---------------------------------------------------------------------------
  async function goToScene(nextIndex) {
    if (isTransitioning || viewMode !== 'stage') return;
    if (nextIndex < 0 || nextIndex >= SCENES.length || nextIndex === currentIndex) return;

    isTransitioning = true;
    clearTimeout(holdTimer);
    hideSceneOverlay();

    const outIdx = currentIndex;
    const inIdx = nextIndex;
    const direction = inIdx > outIdx ? 1 : -1;
    const outCtrl = sceneControllers[outIdx];
    const inCtrl = sceneControllers[inIdx];

    pauseScene(outCtrl);

    await waitUntilReady(inCtrl);
    await seekToZeroAndWait(inCtrl);

    currentIndex = inIdx;
    updateUITheme(inIdx);

    const outEl = outCtrl.layer;
    const inEl = inCtrl.layer;

    if (prefersReducedMotion) {
      outEl.style.transition = 'none';
      inEl.style.transition = 'none';
      outEl.style.zIndex = '1';
      inEl.style.zIndex = '2';
      inEl.style.opacity = '0';
      inEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
      inEl.classList.add('is-visible');
      void inEl.offsetWidth;

      outEl.style.transition = `opacity ${REDUCED_MS}ms ease`;
      inEl.style.transition = `opacity ${REDUCED_MS}ms ease`;
      outEl.style.opacity = '0';
      inEl.style.opacity = '1';

      setTimeout(() => {
        outEl.classList.remove('is-visible');
        outEl.style.transition = '';
        inEl.style.transition = '';
        isTransitioning = false;
        kickGlobalFrameLoader();
        scheduleHoldAndPlay(inCtrl);
      }, REDUCED_MS + 30);
      return;
    }

    outEl.classList.add('is-transitioning');
    inEl.classList.add('is-transitioning');

    const startX = direction === 1 ? '100%' : '-100%';
    const exitX = direction === 1 ? '-20%' : '20%';

    outEl.style.transition = 'none';
    inEl.style.transition = 'none';
    outEl.style.zIndex = '1';
    inEl.style.zIndex = '2';

    outEl.style.opacity = '1';
    outEl.style.transform = 'translate3d(0, 0, 0) scale(1)';

    inEl.style.opacity = '1';
    inEl.style.transform = `translate3d(${startX}, 0, 0) scale(1.05)`;
    inEl.classList.add('is-visible');

    void inEl.offsetWidth;

    outEl.style.transition = `transform ${TRANSITION_MS}ms ${SLIDE_EASE}, opacity 240ms ease ${TRANSITION_MS - 240}ms`;
    inEl.style.transition = `transform ${TRANSITION_MS}ms ${SLIDE_EASE}`;

    outEl.style.transform = `translate3d(${exitX}, 0, 0) scale(1.06)`;
    outEl.style.opacity = '0.4';

    inEl.style.transform = 'translate3d(0, 0, 0) scale(1)';

    startFxBurst(outIdx, inIdx, direction, TRANSITION_MS);

    setTimeout(() => {
      pauseScene(outCtrl);
      outEl.classList.remove('is-visible', 'is-transitioning');
      outEl.style.transition = '';
      outEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
      outEl.style.opacity = '0';

      inEl.classList.remove('is-transitioning');
      inEl.style.transition = '';

      isTransitioning = false;
      kickGlobalFrameLoader();
      scheduleHoldAndPlay(inCtrl);
    }, TRANSITION_MS + 20);
  }

  function scheduleHoldAndPlay(ctrl) {
    clearTimeout(holdTimer);
    hideSceneOverlay();

    holdTimer = setTimeout(() => {
      if (!isTransitioning && viewMode === 'stage' && ctrl.index === currentIndex) {
        playSceneOnce(ctrl);
        overlayTimer = setTimeout(() => {
          showSceneOverlayNow(ctrl.index);
        }, OVERLAY_DELAY_MS);
      }
    }, HOLD_FRAME0_MS);
  }

  // ---------------------------------------------------------------------------
  // Stage <-> Content Mode transitions
  // ---------------------------------------------------------------------------
  function enterContentMode(scrollTargetId = null) {
    if (viewMode === 'content' && scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (viewMode === 'content' || isModeSliding || isTransitioning) return;

    viewMode = 'content';
    isModeSliding = true;
    hideSceneOverlay();
    pauseScene(sceneControllers[currentIndex]);

    document.documentElement.style.setProperty('--scene-bg', '#11090b');
    if (siteHeaderEl) siteHeaderEl.classList.remove('is-light-nav');
    contentScrollerEl.setAttribute('aria-hidden', 'false');
    contentScrollerEl.scrollTop = 0;

    stageWrapperEl.classList.add('is-slid-up');

    if (scrollTargetId) {
      setTimeout(() => {
        const target = document.getElementById(scrollTargetId);
        if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }, 260);
    }

    setTimeout(() => {
      isModeSliding = false;
    }, STAGE_SLIDE_MS);
  }

  function exitContentMode() {
    if (viewMode === 'stage' || isModeSliding) return;
    viewMode = 'stage';
    isModeSliding = true;

    contentScrollerEl.setAttribute('aria-hidden', 'true');
    stageWrapperEl.classList.remove('is-slid-up');
    updateUITheme(currentIndex);

    setTimeout(() => {
      isModeSliding = false;
      showSceneOverlayNow(currentIndex);
    }, STAGE_SLIDE_MS);
  }

  // ---------------------------------------------------------------------------
  // Content Sections: Collections, Builder, Reveal Observer, Newsletter
  // ---------------------------------------------------------------------------
  function renderCollections() {
    collectionsGridEl.innerHTML = SCENES.map(
      (scene, index) => `
        <article class="bouquet-card">
          <div class="bouquet-thumb">
            <img src="${scene.thumb}" alt="${scene.name}" loading="lazy" />
          </div>
          <div class="bouquet-body">
            <div class="bouquet-head">
              <h3>${scene.name}</h3>
              <span class="bouquet-price">${formatINR(scene.price)}</span>
            </div>
            <p class="bouquet-desc">${scene.desc}</p>
            <button type="button" class="primary-btn full-btn magnetic-btn" data-quick-add-scene="${index}">Add to bag</button>
          </div>
        </article>
      `
    ).join('');
  }

  function computeBuilderTotal() {
    let flowerSum = 0;
    builderState.flowers.forEach((fid) => {
      const f = FLOWERS.find((x) => x.id === fid);
      if (f) flowerSum += f.price;
    });
    const wrapObj = WRAPS.find((w) => w.id === builderState.wrap) || WRAPS[0];
    const mult = SIZE_MULTIPLIERS[builderState.size] || 1;
    return Math.round((flowerSum * 2 + wrapObj.price) * mult);
  }

  function renderBuilder() {
    flowerChipsEl.innerHTML = FLOWERS.map(
      (f) => `
        <button type="button" class="chip-btn ${builderState.flowers.has(f.id) ? 'is-active' : ''}" data-builder-flower="${f.id}">
          ${f.label} · ${formatINR(f.price)}
        </button>
      `
    ).join('');

    wrapChipsEl.innerHTML = WRAPS.map(
      (w) => `
        <button type="button" class="chip-btn ${builderState.wrap === w.id ? 'is-active' : ''}" data-builder-wrap="${w.id}">
          ${w.label}
        </button>
      `
    ).join('');

    builderSizeChipsEl.querySelectorAll('[data-builder-size]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.builderSize === builderState.size);
    });

    const chosenNames = FLOWERS.filter((f) => builderState.flowers.has(f.id)).map((f) => f.label);
    const wrapObj = WRAPS.find((w) => w.id === builderState.wrap) || WRAPS[0];
    builderBreakdownEl.textContent = `${chosenNames.join(', ')} · ${wrapObj.label} · Size ${builderState.size}`;
    builderTotalEl.textContent = formatINR(computeBuilderTotal());
  }

  function initRevealObserver() {
    const els = document.querySelectorAll('.reveal-on-view');
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { root: contentScrollerEl, threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  // ---------------------------------------------------------------------------
  // Product Card Drawer, Bag Drawer, Search Modal & Toast
  // ---------------------------------------------------------------------------
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2300);
  }

  function addBagItem(item) {
    const existing = bag.find((b) => b.id === item.id);
    if (existing) existing.qty += item.qty;
    else bag.push({ ...item });
    renderBag();
    showToast(`Added ${item.name} to bag`);
  }

  function renderBag() {
    const totalCount = bag.reduce((s, item) => s + item.qty, 0);
    if (headerBagCountEl) headerBagCountEl.textContent = String(totalCount);

    if (bag.length === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your bag is empty. Explore the scenes or collections to add a bouquet.</p>';
      bagSubtotalEl.textContent = '₹0';
      return;
    }

    let total = 0;
    bagItemsEl.innerHTML = bag
      .map((item, idx) => {
        total += item.unitPrice * item.qty;
        return `
          <div class="bag-item">
            <img src="${item.thumb}" alt="${item.name}" />
            <div>
              <h4>${item.name}</h4>
              <p class="bag-item-meta">${item.meta} · ${formatINR(item.unitPrice)}</p>
              <div class="qty-controls">
                <button type="button" data-bag-dec="${idx}" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button type="button" data-bag-inc="${idx}" aria-label="Increase">+</button>
              </div>
            </div>
            <button type="button" class="bag-remove" data-bag-remove="${idx}">Remove</button>
          </div>
        `;
      })
      .join('');

    bagSubtotalEl.textContent = formatINR(total);
  }

  function updateProductCardUI() {
    const sc = SCENES[activeProductIdx];
    const unitPrice = Math.round(sc.price * (SIZE_MULTIPLIERS[activeProductSize] || 1));
    prodLabelEl.textContent = sc.label;
    prodThumbEl.src = sc.thumb;
    prodThumbEl.alt = sc.name;
    prodNameEl.textContent = sc.name;
    prodDescEl.textContent = sc.desc;
    prodPriceEl.textContent = formatINR(unitPrice * activeProductQty);
    prodQtyValEl.textContent = String(activeProductQty);

    document.querySelectorAll('[data-prod-size]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.prodSize === activeProductSize);
    });
  }

  function openProductDrawer(sceneIndex) {
    closeDrawers();
    activeProductIdx = sceneIndex;
    activeProductSize = 'M';
    activeProductQty = 1;
    updateProductCardUI();
    activeDrawer = 'product';
    drawerBackdropEl.hidden = false;
    productDrawerEl.hidden = false;
    requestAnimationFrame(() => productDrawerEl.classList.add('is-open'));
  }

  function openBagDrawer() {
    closeDrawers();
    renderBag();
    checkoutStatusEl.hidden = true;
    activeDrawer = 'bag';
    drawerBackdropEl.hidden = false;
    bagDrawerEl.hidden = false;
    requestAnimationFrame(() => bagDrawerEl.classList.add('is-open'));
  }

  function openSearchDrawer() {
    closeDrawers();
    renderSearch(searchInputEl.value);
    activeDrawer = 'search';
    drawerBackdropEl.hidden = false;
    searchDrawerEl.hidden = false;
    setTimeout(() => searchInputEl.focus(), 40);
  }

  function closeDrawers() {
    activeDrawer = null;
    drawerBackdropEl.hidden = true;
    productDrawerEl.classList.remove('is-open');
    bagDrawerEl.classList.remove('is-open');
    productDrawerEl.hidden = true;
    bagDrawerEl.hidden = true;
    searchDrawerEl.hidden = true;
  }

  function renderSearch(query = '') {
    const q = query.trim().toLowerCase();
    const matches = SCENES.map((s, index) => ({ s, index })).filter(
      ({ s }) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.label.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      searchResultsEl.innerHTML = '<p class="bag-empty">No matching arrangements found.</p>';
      return;
    }

    searchResultsEl.innerHTML = matches
      .map(
        ({ s, index }) => `
          <div class="search-row">
            <div class="search-row-left">
              <img src="${s.thumb}" alt="${s.name}" />
              <div>
                <h4>${s.name}</h4>
                <p>${formatINR(s.price)} · ${s.label}</p>
              </div>
            </div>
            <button type="button" class="ghost-btn" data-jump-scene="${index}">View Scene</button>
          </div>
        `
      )
      .join('');
  }

  // ---------------------------------------------------------------------------
  // Event Wiring: Nav, Overlay Shop CTA, Builder, Bag, Search, Newsletter
  // ---------------------------------------------------------------------------
  if (navBrandBtn) {
    navBrandBtn.addEventListener('click', () => {
      closeDrawers();
      if (mobileMenuEl) mobileMenuEl.hidden = true;
      if (viewMode === 'content') {
        exitContentMode();
      } else if (currentIndex !== 0) {
        goToScene(0);
      }
    });
  }

  if (mobileMenuBtn && mobileMenuEl) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileMenuEl.hidden;
      mobileMenuEl.hidden = !open;
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  ovShopBtn.addEventListener('click', () => {
    openProductDrawer(currentIndex);
  });

  const openBagBtn = document.getElementById('openBagBtn');
  const openSearchBtn = document.getElementById('openSearchBtn');
  if (openBagBtn) openBagBtn.addEventListener('click', openBagDrawer);
  if (openSearchBtn) openSearchBtn.addEventListener('click', openSearchDrawer);

  document.getElementById('prodQtyDec').addEventListener('click', () => {
    if (activeProductQty > 1) {
      activeProductQty--;
      updateProductCardUI();
    }
  });

  document.getElementById('prodQtyInc').addEventListener('click', () => {
    activeProductQty++;
    updateProductCardUI();
  });

  prodAddBtn.addEventListener('click', () => {
    const sc = SCENES[activeProductIdx];
    const unitPrice = Math.round(sc.price * (SIZE_MULTIPLIERS[activeProductSize] || 1));
    addBagItem({
      id: `scene-${sc.id}-${activeProductSize}`,
      name: sc.name,
      thumb: sc.thumb,
      meta: `Size ${activeProductSize}`,
      unitPrice,
      qty: activeProductQty,
    });
    closeDrawers();
  });

  builderAddBtn.addEventListener('click', () => {
    const chosen = FLOWERS.filter((f) => builderState.flowers.has(f.id)).map((f) => f.label);
    const wrapObj = WRAPS.find((w) => w.id === builderState.wrap) || WRAPS[0];
    const price = computeBuilderTotal();
    addBagItem({
      id: `custom-${chosen.join('-')}-${builderState.wrap}-${builderState.size}`,
      name: 'Custom Atelier Bouquet',
      thumb: SCENES[4].thumb,
      meta: `${chosen.join(' + ')} · ${wrapObj.label} · ${builderState.size}`,
      unitPrice: price,
      qty: 1,
    });
  });

  checkoutBtn.addEventListener('click', () => {
    if (bag.length === 0) {
      showToast('Add a bouquet first');
      return;
    }
    bag.length = 0;
    renderBag();
    checkoutStatusEl.textContent = 'Demo checkout complete — your atelier order is noted.';
    checkoutStatusEl.hidden = false;
  });

  newsletterFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = newsletterEmailEl.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      newsletterStatusEl.textContent = 'Please enter a valid email address.';
      newsletterStatusEl.hidden = false;
      return;
    }
    newsletterStatusEl.textContent = 'Thank you for joining the bloom. seasonal dispatch.';
    newsletterStatusEl.hidden = false;
    newsletterFormEl.reset();
  });

  searchInputEl.addEventListener('input', () => renderSearch(searchInputEl.value));

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-drawer]') || e.target === drawerBackdropEl) {
      closeDrawers();
      return;
    }

    const secBtn = e.target.closest('[data-section]');
    if (secBtn) {
      e.preventDefault();
      if (mobileMenuEl) mobileMenuEl.hidden = true;
      closeDrawers();
      enterContentMode(secBtn.dataset.section);
      return;
    }

    const prodSizeBtn = e.target.closest('[data-prod-size]');
    if (prodSizeBtn) {
      activeProductSize = prodSizeBtn.dataset.prodSize;
      updateProductCardUI();
      return;
    }

    const quickAdd = e.target.closest('[data-quick-add-scene]');
    if (quickAdd) {
      const idx = Number(quickAdd.dataset.quickAddScene);
      const sc = SCENES[idx];
      addBagItem({
        id: `scene-${sc.id}-M`,
        name: sc.name,
        thumb: sc.thumb,
        meta: 'Size M',
        unitPrice: sc.price,
        qty: 1,
      });
      return;
    }

    const flowerChip = e.target.closest('[data-builder-flower]');
    if (flowerChip) {
      const fid = flowerChip.dataset.builderFlower;
      if (builderState.flowers.has(fid)) {
        if (builderState.flowers.size > 1) builderState.flowers.delete(fid);
      } else {
        builderState.flowers.add(fid);
      }
      renderBuilder();
      return;
    }

    const wrapChip = e.target.closest('[data-builder-wrap]');
    if (wrapChip) {
      builderState.wrap = wrapChip.dataset.builderWrap;
      renderBuilder();
      return;
    }

    const sizeChip = e.target.closest('[data-builder-size]');
    if (sizeChip) {
      builderState.size = sizeChip.dataset.builderSize;
      renderBuilder();
      return;
    }

    const dec = e.target.closest('[data-bag-dec]');
    if (dec) {
      const i = Number(dec.dataset.bagDec);
      if (bag[i].qty > 1) bag[i].qty -= 1;
      else bag.splice(i, 1);
      renderBag();
      return;
    }

    const inc = e.target.closest('[data-bag-inc]');
    if (inc) {
      bag[Number(inc.dataset.bagInc)].qty += 1;
      renderBag();
      return;
    }

    const rem = e.target.closest('[data-bag-remove]');
    if (rem) {
      bag.splice(Number(rem.dataset.bagRemove), 1);
      renderBag();
      return;
    }

    const jumpBtn = e.target.closest('[data-jump-scene]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.jumpScene);
      closeDrawers();
      if (viewMode === 'content') {
        currentIndex = idx;
        updateUITheme(idx);
        seekToZeroAndWait(sceneControllers[idx]);
        exitContentMode();
      } else if (idx !== currentIndex) {
        goToScene(idx);
      }
    }
  });

  // ---------------------------------------------------------------------------
  // Optional Ambient Sound (OFF by default, Web Audio pad on user toggle)
  // ---------------------------------------------------------------------------
  let audioCtx = null;
  let audioGain = null;
  let soundOn = false;

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      soundToggleBtn.setAttribute('aria-pressed', String(soundOn));
      if (soundWave1) soundWave1.style.display = soundOn ? '' : 'none';
      if (soundWave2) soundWave2.style.display = soundOn ? '' : 'none';
      if (soundMuteX) soundMuteX.style.display = soundOn ? 'none' : '';

      if (soundOn) {
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          audioCtx = new Ctx();
          audioGain = audioCtx.createGain();
          audioGain.gain.value = 0.035;
          audioGain.connect(audioCtx.destination);
          [220, 277.18, 329.63].forEach((freq) => {
            const osc = audioCtx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = freq;
            osc.connect(audioGain);
            osc.start();
          });
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        if (audioGain) audioGain.gain.setTargetAtTime(0.035, audioCtx.currentTime, 0.15);
      } else if (audioGain && audioCtx) {
        audioGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.15);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Custom Round Cursor, Magnetic Hover & Light Petal Trail (max 12 petals, idle-stop)
  // ---------------------------------------------------------------------------
  function initPointerPolish() {
    if (!isFinePointer || prefersReducedMotion) return;

    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const trailCanvas = document.getElementById('trailCanvas');
    const tCtx = trailCanvas.getContext('2d');

    function resizeTrail() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      trailCanvas.width = Math.round(window.innerWidth * dpr);
      trailCanvas.height = Math.round(window.innerHeight * dpr);
      tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeTrail();
    window.addEventListener('resize', resizeTrail, { passive: true });

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let hoveringInteractive = false;
    let lastMoveTime = 0;
    let trailRaf = null;
    const trailPetals = [];

    function spawnTrailPetal(x, y) {
      if (trailPetals.length >= 12) trailPetals.shift();
      const palette = SCENES[currentIndex].petals;
      trailPetals.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 0.4 + Math.random() * 0.8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        life: 1,
        color: palette[Math.floor(Math.random() * palette.length)],
        scale: 0.22 + Math.random() * 0.14,
      });
    }

    function stepPolish(now) {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;

      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${hoveringInteractive ? 1.55 : 1})`;

      tCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = trailPetals.length - 1; i >= 0; i--) {
        const p = trailPetals[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.life -= 0.032;
        if (p.life <= 0) {
          trailPetals.splice(i, 1);
          continue;
        }
        tCtx.save();
        tCtx.globalAlpha = p.life * 0.7;
        tCtx.translate(p.x, p.y);
        tCtx.rotate(p.rot);
        tCtx.fillStyle = p.color;
        tCtx.beginPath();
        tCtx.ellipse(0, 0, 5 * p.scale * 3, 8 * p.scale * 3, 0, 0, Math.PI * 2);
        tCtx.fill();
        tCtx.restore();
      }

      const settled =
        Math.abs(mx - rx) < 0.4 &&
        Math.abs(my - ry) < 0.4 &&
        trailPetals.length === 0 &&
        now - lastMoveTime > 120;

      if (settled) {
        trailRaf = null;
      } else {
        trailRaf = requestAnimationFrame(stepPolish);
      }
    }

    function wakePolish() {
      if (trailRaf === null) {
        trailRaf = requestAnimationFrame(stepPolish);
      }
    }

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      lastMoveTime = performance.now();

      const dist = Math.hypot(mx - lastSpawnX, my - lastSpawnY);
      if (dist > 26 && !isTransitioning) {
        spawnTrailPetal(mx, my);
        lastSpawnX = mx;
        lastSpawnY = my;
      }

      const target = e.target.closest('button, a, input');
      hoveringInteractive = Boolean(target);
      ring.classList.toggle('is-hover', hoveringInteractive);
      wakePolish();
    }, { passive: true });

    // Magnetic pull on .magnetic-btn
    document.addEventListener('pointermove', (e) => {
      const btn = e.target.closest('.magnetic-btn');
      document.querySelectorAll('.magnetic-btn[data-mag]').forEach((el) => {
        if (el !== btn) {
          el.style.transform = '';
          el.removeAttribute('data-mag');
        }
      });
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dx = ((e.clientX - (r.left + r.width * 0.5)) / r.width) * 10;
      const dy = ((e.clientY - (r.top + r.height * 0.5)) / r.height) * 8;
      btn.setAttribute('data-mag', '1');
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
  }

  // ---------------------------------------------------------------------------
  // Discrete input handlers (preserved wheel state machine + Scene 5 -> Content)
  // ---------------------------------------------------------------------------
  function step(delta) {
    if (viewMode === 'stage') {
      if (delta > 0 && currentIndex === SCENES.length - 1) {
        enterContentMode();
        return;
      }
      const target = currentIndex + delta;
      if (target < 0 || target >= SCENES.length) return;
      goToScene(target);
    }
  }

  window.addEventListener('wheel', (e) => {
    if (activeDrawer) return;

    if (viewMode === 'content') {
      if (contentScrollerEl.scrollTop <= 1 && e.deltaY < -6 && !isModeSliding) {
        e.preventDefault();
        exitContentMode();
      }
      return;
    }

    e.preventDefault();

    clearTimeout(wheelQuietTimer);
    wheelQuietTimer = setTimeout(() => {
      wheelLockedUntilQuiet = false;
    }, WHEEL_QUIET_MS);

    if (isTransitioning || isModeSliding || wheelLockedUntilQuiet) return;
    if (Math.abs(e.deltaY) < 4) return;

    wheelLockedUntilQuiet = true;
    step(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  let touchStartY = null;
  window.addEventListener('touchstart', (e) => {
    if (activeDrawer) return;
    if (e.touches && e.touches.length === 1) {
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    if (activeDrawer || touchStartY === null || isTransitioning || isModeSliding) return;
    const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : touchStartY;
    const dy = touchStartY - endY;
    touchStartY = null;
    if (Math.abs(dy) < 36) return;

    if (viewMode === 'content') {
      if (dy < -36 && contentScrollerEl.scrollTop <= 1) exitContentMode();
      return;
    }
    step(dy > 0 ? 1 : -1);
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeDrawer) {
      closeDrawers();
      return;
    }
    if (activeDrawer) return;

    if (viewMode === 'content') {
      if ((e.key === 'ArrowUp' || e.key === 'PageUp') && contentScrollerEl.scrollTop <= 1) {
        e.preventDefault();
        exitContentMode();
      }
      return;
    }

    if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      if (!isTransitioning && !isModeSliding) step(1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      if (!isTransitioning && !isModeSliding) step(-1);
    }
  });

  dotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (activeDrawer) closeDrawers();
      if (viewMode === 'content') exitContentMode();
      const idx = Number(btn.dataset.index);
      if (!Number.isNaN(idx) && !isTransitioning && idx !== currentIndex) {
        goToScene(idx);
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Resize & Startup
  // ---------------------------------------------------------------------------
  function onResize() {
    positionChrome();
    resizeFxCanvas();
    sceneControllers.forEach((ctrl) => {
      if (ctrl.mode === 'frames' && ctrl.fb) {
        ctrl.fb.redraw();
      }
    });
  }

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('orientationchange', onResize, { passive: true });

  function dismissLoaderAndStart() {
    if (loaderDismissed) return;
    loaderDismissed = true;
    loaderEl.classList.add('is-hidden');

    const first = sceneControllers[0];
    first.layer.classList.add('is-visible');
    first.layer.style.opacity = '1';
    seekToZeroAndWait(first).then(() => {
      scheduleHoldAndPlay(first);
    });
  }

  async function init() {
    positionChrome();
    resizeFxCanvas();
    updateUITheme(0);
    renderCollections();
    renderBuilder();
    renderBag();
    initRevealObserver();
    initPointerPolish();

    let clipMap = null;
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch('/api/clips', { cache: 'no-store' });
        if (res.ok) clipMap = await res.json();
      } catch {}
    }
    sceneControllers.forEach((ctrl) => ctrl.startMediaLoad(clipMap));

    const first = sceneControllers[0];
    waitUntilReady(first).then(dismissLoaderAndStart);
    setTimeout(dismissLoaderAndStart, LOADER_MAX_MS);
  }

  init();
})();
