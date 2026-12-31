/**
 * Happy New Year 2027, Ruchi! — Final Production Script
 * Pure HTML / CSS / JavaScript — GitHub Pages Compatible
 *
 * Target Unlock: January 1, 2027, 00:00:00 IST (Asia/Kolkata, UTC+05:30)
 * Supports ?preview=true URL parameter for private creator testing.
 */

(function () {
  'use strict';

  /* ========================================================================
     1. IST MIDNIGHT CONFIGURATION & UNIVERSAL VIDEO CANDIDATES
     ======================================================================== */

  const TARGET_TIMESTAMP_ISO = '2027-01-01T00:00:00+05:30';
  const TARGET_TIMESTAMP_MS = Date.parse(TARGET_TIMESTAMP_ISO);
  const UNLOCK_STORAGE_KEY = 'ruchi_bestie_newyear_2027_unlocked';

  const VIDEO_CANDIDATES = {
    video1: [
      './VIDEO01.mp4',
      './VIDEO01.MP4',
      './VIDEO01.mov',
      './VIDEO01.MOV',
      './VIDEO01.webm',
      './VIDEO01.m4v',
      './video01.mp4',
      './video01.mov',
      './video01.webm',
      './memories/VIDEO01.mp4',
      './memories/VIDEO01.MP4',
      './memories/VIDEO01.mov',
      './memories/VIDEO01.webm',
      './memories/video01.mp4'
    ],
    video2: [
      './VIDEO02.mp4',
      './VIDEO02.MP4',
      './VIDEO02.mov',
      './VIDEO02.MOV',
      './VIDEO02.webm',
      './VIDEO02.m4v',
      './video02.mp4',
      './video02.mov',
      './video02.webm',
      './memories/VIDEO02.mp4',
      './memories/VIDEO02.MP4',
      './memories/VIDEO02.mov',
      './memories/VIDEO02.webm',
      './memories/video02.mp4'
    ]
  };

  const state = {
    isUnlocked: false,
    currentScreen: null,
    countdownTimer: null,
    musicEnabled: false,
    musicDuckedForVideo: false
  };

  /* ========================================================================
     2. SAFE STORAGE & MIDNIGHT CHECK
     ======================================================================== */

  function isPreviewMode() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('preview') === 'true';
    } catch (_) {
      return false;
    }
  }

  function readUnlockFlag() {
    try {
      return window.localStorage.getItem(UNLOCK_STORAGE_KEY) === 'true';
    } catch (_) {
      return false;
    }
  }

  function persistUnlockFlag() {
    try {
      window.localStorage.setItem(UNLOCK_STORAGE_KEY, 'true');
    } catch (_) {}
  }

  function hasMidnightArrived() {
    if (isPreviewMode()) return true;
    if (Date.now() >= TARGET_TIMESTAMP_MS) {
      persistUnlockFlag();
      return true;
    }
    return readUnlockFlag();
  }

  /* ========================================================================
     3. COZY PASTEL SPARKLES & CELEBRATION CONFETTI CANVAS
     ======================================================================== */

  const ParticleField = (function () {
    const canvas = document.getElementById('ambientCanvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let width = 0;
    let height = 0;
    let motes = [];
    let confetti = [];
    let rafId = null;

    const PASTEL_COLORS = [
      '247, 215, 116',
      '143, 184, 222',
      '230, 189, 78',
      '168, 203, 232'
    ];

    function createMote(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 20,
        size: 2.2 + Math.random() * 3.8,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.16 + Math.random() * 0.32),
        alpha: 0.22 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        isStar: Math.random() < 0.35,
        color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)]
      };
    }

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 24 : 42;
      if (motes.length < targetCount) {
        while (motes.length < targetCount) motes.push(createMote(true));
      } else if (motes.length > targetCount) {
        motes = motes.slice(0, targetCount);
      }
    }

    function drawFourPointStar(x, y, r, colorStr) {
      ctx.fillStyle = colorStr;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
    }

    function triggerCelebrationConfetti() {
      const palette = ['#f7d774', '#8fb8de', '#fae190', '#5f91c2', '#f3c6a5'];
      for (let i = 0; i < 65; i += 1) {
        confetti.push({
          x: width * (0.15 + Math.random() * 0.7),
          y: -15 - Math.random() * 140,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          vx: (Math.random() - 0.5) * 2.2,
          vy: 1.8 + Math.random() * 2.6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.14,
          alpha: 0.92,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        m.phase += 0.014;
        m.x += m.vx + Math.sin(m.phase) * 0.15;
        m.y += m.vy;

        if (m.y < -20) {
          motes[i] = createMote(false);
          continue;
        }
        if (m.x < -20) m.x = width + 20;
        if (m.x > width + 20) m.x = -20;

        const pulse = 0.65 + 0.35 * Math.sin(m.phase);
        const fill = `rgba(${m.color}, ${(m.alpha * pulse).toFixed(3)})`;

        if (m.isStar) {
          drawFourPointStar(m.x, m.y, m.size * 1.35, fill);
        } else {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();
        }
      }

      if (confetti.length > 0) {
        for (let i = confetti.length - 1; i >= 0; i -= 1) {
          const c = confetti[i];
          c.x += c.vx;
          c.y += c.vy;
          c.rot += c.vrot;
          if (c.y > height * 0.78) c.alpha -= 0.015;
          if (c.alpha <= 0 || c.y > height + 30) {
            confetti.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.globalAlpha = Math.max(0, c.alpha);
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    }

    function init() {
      if (!canvas || !ctx) return;
      resize();
      window.addEventListener('resize', resize, { passive: true });
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(draw);
    }

    return { init, triggerCelebrationConfetti };
  })();

  /* ========================================================================
     4. COZY LO-FI CHIME SOUND GENERATOR (WEB AUDIO API)
     ======================================================================== */

  const AmbientAudio = (function () {
    let audioCtx = null;
    let masterGain = null;
    let chordInterval = null;
    let isPlaying = false;
    let chordIndex = 0;

    const CHORDS = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63]
    ];

    function ensureContext() {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return false;
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return true;
    }

    function playCozyChord(frequencies) {
      if (!audioCtx || !masterGain || !isPlaying) return;
      const now = audioCtx.currentTime;

      frequencies.forEach(function (freq, idx) {
        const startOffset = idx * 0.14;
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startOffset);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1100, now + startOffset);

        gain.gain.setValueAtTime(0.0001, now + startOffset);
        gain.gain.linearRampToValueAtTime(0.032, now + startOffset + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + 4.4);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        osc.start(now + startOffset);
        osc.stop(now + startOffset + 4.6);
      });
    }

    function start() {
      if (!ensureContext()) return false;
      if (isPlaying) return true;
      isPlaying = true;

      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.linearRampToValueAtTime(0.85, now + 0.9);

      playCozyChord(CHORDS[chordIndex % CHORDS.length]);
      chordIndex += 1;

      if (chordInterval) window.clearInterval(chordInterval);
      chordInterval = window.setInterval(function () {
        if (!isPlaying) return;
        playCozyChord(CHORDS[chordIndex % CHORDS.length]);
        chordIndex += 1;
      }, 4000);

      return true;
    }

    function stop() {
      if (!audioCtx || !masterGain) {
        isPlaying = false;
        return;
      }
      isPlaying = false;
      if (chordInterval) {
        window.clearInterval(chordInterval);
        chordInterval = null;
      }
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.7);
    }

    return {
      start,
      stop,
      isPlaying: function () { return isPlaying; }
    };
  })();

  /* ========================================================================
     5. SCREEN NAVIGATION (SINGLE ACTIVE SCREEN GUARANTEE)
     ======================================================================== */

  const screens = {
    lock: document.getElementById('section-lock'),
    welcome: document.getElementById('section-welcome'),
    video1: document.getElementById('section-video1'),
    video2: document.getElementById('section-video2'),
    final: document.getElementById('section-final')
  };

  let screenTransitionTimer = null;

  function showScreen(targetKey, immediate) {
    const target = screens[targetKey];
    if (!target) return;

    // Never allow navigating past lock screen before midnight IST
    if (targetKey !== 'lock' && !state.isUnlocked) return;

    if (screenTransitionTimer) {
      window.clearTimeout(screenTransitionTimer);
      screenTransitionTimer = null;
    }

    const previous = state.currentScreen ? screens[state.currentScreen] : null;
    state.currentScreen = targetKey;

    function revealTarget() {
      Object.keys(screens).forEach(function (key) {
        const el = screens[key];
        if (!el || key === targetKey) return;
        el.classList.remove('is-active');
        el.classList.add('is-hidden');
        el.setAttribute('aria-hidden', 'true');
      });

      target.classList.remove('is-hidden');
      target.setAttribute('aria-hidden', 'false');
      window.scrollTo({ top: 0, behavior: 'auto' });

      if (immediate) {
        target.classList.add('is-active');
      } else {
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            target.classList.add('is-active');
          });
        });
      }
    }

    if (previous && previous !== target && !immediate) {
      previous.classList.remove('is-active');
      previous.setAttribute('aria-hidden', 'true');
      screenTransitionTimer = window.setTimeout(revealTarget, 240);
    } else {
      revealTarget();
    }
  }

  /* ========================================================================
     6. IST COUNTDOWN ENGINE & AUTOMATIC MIDNIGHT UNLOCK
     ======================================================================== */

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const midnightVeil = document.getElementById('midnightVeil');

  function padTwo(value) {
    return String(Math.max(0, Math.floor(value))).padStart(2, '0');
  }

  function renderCountdown(remainingMs) {
    const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (cdDays) cdDays.textContent = padTwo(days);
    if (cdHours) cdHours.textContent = padTwo(hours);
    if (cdMinutes) cdMinutes.textContent = padTwo(minutes);
    if (cdSeconds) cdSeconds.textContent = padTwo(seconds);
  }

  function triggerMidnightUnlock(withCelebrationTransition) {
    if (state.isUnlocked) return;
    state.isUnlocked = true;

    if (!isPreviewMode() && Date.now() >= TARGET_TIMESTAMP_MS) {
      persistUnlockFlag();
    }

    if (state.countdownTimer) {
      window.clearInterval(state.countdownTimer);
      state.countdownTimer = null;
    }

    if (!withCelebrationTransition) {
      showScreen('welcome', true);
      ParticleField.triggerCelebrationConfetti();
      return;
    }

    renderCountdown(0);
    ParticleField.triggerCelebrationConfetti();

    if (midnightVeil) {
      midnightVeil.classList.add('is-visible');
      window.setTimeout(function () {
        showScreen('welcome', false);
      }, 1350);
      window.setTimeout(function () {
        midnightVeil.classList.remove('is-visible');
        ParticleField.triggerCelebrationConfetti();
      }, 2350);
    } else {
      showScreen('welcome', false);
    }
  }

  function startCountdown() {
    function tick() {
      const remaining = TARGET_TIMESTAMP_MS - Date.now();
      if (remaining <= 0) {
        triggerMidnightUnlock(true);
        return;
      }
      renderCountdown(remaining);
    }

    tick();
    if (state.countdownTimer) window.clearInterval(state.countdownTimer);
    state.countdownTimer = window.setInterval(tick, 250);
  }

  /* ========================================================================
     7. SMART VIDEO PLAYER CONTROLLER WITH AUTO-PATH FALLBACK
     ======================================================================== */

  const players = {};

  function pauseAllVideos(exceptId) {
    Object.keys(players).forEach(function (id) {
      if (id !== exceptId && players[id]) {
        players[id].pause();
      }
    });
  }

  function handleVideoAudioDucking(isAnyVideoPlaying) {
    if (isAnyVideoPlaying) {
      if (state.musicEnabled && AmbientAudio.isPlaying()) {
        AmbientAudio.stop();
        state.musicDuckedForVideo = true;
      }
    } else if (state.musicEnabled && state.musicDuckedForVideo) {
      AmbientAudio.start();
      state.musicDuckedForVideo = false;
    }
  }

  function createVideoPlayer(config) {
    const video = document.getElementById(config.videoId);
    const startOverlay = document.getElementById(config.startOverlayId);
    const bigPlayBtn = document.getElementById(config.bigPlayId);
    const loadingOverlay = document.getElementById(config.loadingId);
    const errorOverlay = document.getElementById(config.errorId);
    const retryBtn = document.getElementById(config.retryId);
    const skipBtn = document.getElementById(config.skipId);
    const endOverlay = config.endOverlayId ? document.getElementById(config.endOverlayId) : null;

    let candidateIndex = 0;
    let shouldPlayWhenReady = false;

    function setLoading(isLoading) {
      if (loadingOverlay) loadingOverlay.classList.toggle('is-hidden', !isLoading);
    }

    function setError(hasError) {
      if (errorOverlay) errorOverlay.classList.toggle('is-hidden', !hasError);
      if (hasError) {
        setLoading(false);
        if (startOverlay) startOverlay.classList.add('is-hidden');
      }
    }

    function loadCandidate(index) {
      if (!state.isUnlocked) return;
      candidateIndex = index;
      const src = config.candidates[candidateIndex];
      if (!src) {
        setError(true);
        return;
      }
      video.setAttribute('src', src);
      video.load();
    }

    function play() {
      if (!state.isUnlocked) return Promise.resolve();
      pauseAllVideos(config.videoId);
      setError(false);
      if (endOverlay) endOverlay.classList.add('is-hidden');
      if (startOverlay) startOverlay.classList.add('is-hidden');

      shouldPlayWhenReady = true;
      if (!video.getAttribute('src')) {
        setLoading(true);
        loadCandidate(0);
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise.catch(function () {
          if (!video.error && startOverlay && video.readyState >= 2) {
            startOverlay.classList.remove('is-hidden');
          }
        });
      }
      return Promise.resolve();
    }

    function pause() {
      shouldPlayWhenReady = false;
      if (video && !video.paused) video.pause();
    }

    function reset(showStartButton) {
      pause();
      try {
        video.currentTime = 0;
      } catch (_) {}
      setError(false);
      setLoading(false);
      if (endOverlay) endOverlay.classList.add('is-hidden');
      if (startOverlay) startOverlay.classList.toggle('is-hidden', !showStartButton);
      if (state.isUnlocked && !video.getAttribute('src')) {
        loadCandidate(0);
      }
    }

    video.addEventListener('waiting', function () {
      if (!video.paused) setLoading(true);
    });

    video.addEventListener('canplay', function () {
      setLoading(false);
      setError(false);
      if (shouldPlayWhenReady && video.paused && !video.ended) {
        const p = video.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            if (startOverlay) startOverlay.classList.remove('is-hidden');
          });
        }
      }
    });

    video.addEventListener('playing', function () {
      pauseAllVideos(config.videoId);
      shouldPlayWhenReady = false;
      setLoading(false);
      setError(false);
      if (startOverlay) startOverlay.classList.add('is-hidden');
      if (endOverlay) endOverlay.classList.add('is-hidden');
      handleVideoAudioDucking(true);
    });

    video.addEventListener('error', function () {
      if (!video.getAttribute('src')) return;
      if (candidateIndex + 1 < config.candidates.length) {
        loadCandidate(candidateIndex + 1);
      } else {
        shouldPlayWhenReady = false;
        setError(true);
      }
    });

    video.addEventListener('ended', function () {
      shouldPlayWhenReady = false;
      if (typeof config.onEnded === 'function') config.onEnded();
    });

    if (bigPlayBtn) bigPlayBtn.addEventListener('click', play);

    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        setError(false);
        setLoading(true);
        shouldPlayWhenReady = true;
        loadCandidate(0);
      });
    }

    if (skipBtn && typeof config.onSkip === 'function') {
      skipBtn.addEventListener('click', function () {
        pause();
        config.onSkip();
      });
    }

    return { play, pause, reset, video };
  }

  /* ========================================================================
     8. STORY FLOW & EVENT WIRING
     ======================================================================== */

  function openVideo1() {
    if (!state.isUnlocked) return;
    pauseAllVideos();
    players.video1.reset(true);
    showScreen('video1', false);
  }

  function showVideo1Ending() {
    const endOverlay = document.getElementById('v1-end-overlay');
    if (endOverlay) endOverlay.classList.remove('is-hidden');
  }

  function openVideo2() {
    if (!state.isUnlocked) return;
    pauseAllVideos();
    players.video2.reset(true);
    showScreen('video2', false);
  }

  function openFinalMessage() {
    if (!state.isUnlocked) return;
    pauseAllVideos();
    handleVideoAudioDucking(false);
    showScreen('final', false);
    ParticleField.triggerCelebrationConfetti();
  }

  function initPlayers() {
    players.video1 = createVideoPlayer({
      videoId: 'video1',
      candidates: VIDEO_CANDIDATES.video1,
      startOverlayId: 'v1-start-overlay',
      bigPlayId: 'v1-big-play',
      loadingId: 'v1-loading',
      errorId: 'v1-error',
      retryId: 'v1-retry',
      skipId: 'v1-skip',
      endOverlayId: 'v1-end-overlay',
      onEnded: showVideo1Ending,
      onSkip: showVideo1Ending
    });

    players.video2 = createVideoPlayer({
      videoId: 'video2',
      candidates: VIDEO_CANDIDATES.video2,
      startOverlayId: 'v2-start-overlay',
      bigPlayId: 'v2-big-play',
      loadingId: 'v2-loading',
      errorId: 'v2-error',
      retryId: 'v2-retry',
      skipId: 'v2-skip',
      endOverlayId: null,
      onEnded: function () {
        window.setTimeout(openFinalMessage, 750);
      },
      onSkip: openFinalMessage
    });
  }

  function initControls() {
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle) {
      musicToggle.addEventListener('click', function () {
        state.musicEnabled = !state.musicEnabled;
        state.musicDuckedForVideo = false;

        if (state.musicEnabled) {
          const started = AmbientAudio.start();
          if (!started) {
            state.musicEnabled = false;
            return;
          }
        } else {
          AmbientAudio.stop();
        }

        musicToggle.classList.toggle('is-active', state.musicEnabled);
        musicToggle.setAttribute('aria-pressed', String(state.musicEnabled));
      });
    }

    const openFirstBtn = document.getElementById('openFirstSurpriseBtn');
    if (openFirstBtn) openFirstBtn.addEventListener('click', openVideo1);

    const openSecondBtn = document.getElementById('openSecondSurpriseBtn');
    if (openSecondBtn) openSecondBtn.addEventListener('click', openVideo2);

    const v1NextQuiet = document.getElementById('v1-next-quiet');
    if (v1NextQuiet) v1NextQuiet.addEventListener('click', openVideo2);

    const v2NextQuiet = document.getElementById('v2-next-quiet');
    if (v2NextQuiet) v2NextQuiet.addEventListener('click', openFinalMessage);

    const v1ReplayBtn = document.getElementById('v1-replay');
    if (v1ReplayBtn) {
      v1ReplayBtn.addEventListener('click', function () {
        players.video1.reset(false);
        players.video1.play();
      });
    }

    const replayVideo1Btn = document.getElementById('replayVideo1Btn');
    if (replayVideo1Btn) replayVideo1Btn.addEventListener('click', openVideo1);

    const replayVideo2Btn = document.getElementById('replayVideo2Btn');
    if (replayVideo2Btn) replayVideo2Btn.addEventListener('click', openVideo2);

    const backToWelcomeBtn = document.getElementById('backToWelcomeBtn');
    if (backToWelcomeBtn) {
      backToWelcomeBtn.addEventListener('click', function () {
        pauseAllVideos();
        handleVideoAudioDucking(false);
        showScreen('welcome', false);
        ParticleField.triggerCelebrationConfetti();
      });
    }
  }

  /* ========================================================================
     9. BOOTSTRAP
     ======================================================================== */

  function boot() {
    ParticleField.init();
    initPlayers();
    initControls();

    if (hasMidnightArrived()) {
      triggerMidnightUnlock(false);
    } else {
      showScreen('lock', true);
      startCountdown();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
