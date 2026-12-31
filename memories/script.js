/**
 * Happy New Year 2027, Ruchi! — Best-Friend Scrapbook Surprise
 * Pure HTML / CSS / JavaScript — GitHub Pages Compatible
 *
 * Target Unlock: January 1, 2027, 00:00:00 IST (Asia/Kolkata, UTC+05:30)
 */

(function () {
  'use strict';

  /* ========================================================================
     1. CONFIGURATION & IST MIDNIGHT LOCK
     ======================================================================== */

  // Exact target timestamp: January 1, 2027 00:00:00 IST (+05:30)
  const TARGET_TIMESTAMP_ISO = '2026-01-01T00:00:00+05:30';
  const TARGET_TIMESTAMP_MS = Date.parse(TARGET_TIMESTAMP_ISO);

  // Exact required video filenames placed in the project root directory
  const VIDEO_SOURCES = {
    video1: './VIDEO01.mp4',
    video2: './VIDEO02.mp4'
  };

  const UNLOCK_STORAGE_KEY = 'ruchi_bestie_newyear_2027_unlocked';

  const state = {
    isUnlocked: false,
    videosAttached: false,
    currentScreen: null,
    countdownTimer: null,
    musicEnabled: false,
    musicDuckedForVideo: false
  };

  /* ========================================================================
     2. SAFE STORAGE HELPERS
     ======================================================================== */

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
    } catch (_) {
      // Storage may be unavailable in private browsing; timestamp check still governs unlock.
    }
  }

  function isPreviewMode() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('preview') === 'true';
    } catch (_) {
      return false;
    }
  }

  function hasMidnightArrived() {
    if (isPreviewMode()) {
      return true;
    }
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
      '247, 215, 116', // pastel butter yellow
      '143, 184, 222', // soft sky blue
      '230, 189, 78',  // warm honey
      '168, 203, 232'  // mist blue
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
          if (c.y > height * 0.78) {
            c.alpha -= 0.015;
          }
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
     4. COZY LO-FI CHIME & WARM PAD SOUND GENERATOR (WEB AUDIO API)
     No external audio files or paid services required.
     ======================================================================== */

  const AmbientAudio = (function () {
    let audioCtx = null;
    let masterGain = null;
    let chordInterval = null;
    let isPlaying = false;
    let chordIndex = 0;

    // Bright, cozy nostalgic major-7th progression (Cmaj7 -> Am7 -> Fmaj7 -> G6)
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
     5. SCREEN NAVIGATION & TRANSITIONS
     ======================================================================== */

  const screens = {
    lock: document.getElementById('section-lock'),
    unlock: document.getElementById('section-unlock'),
    video1: document.getElementById('section-video1'),
    video2: document.getElementById('section-video2'),
    final: document.getElementById('section-final')
  };

  let screenTransitionTimer = null;

  function showScreen(targetKey, immediate) {
    const target = screens[targetKey];
    if (!target) return;

    // Never allow navigating past lock screen before midnight IST
    if (targetKey !== 'lock' && !state.isUnlocked) {
      return;
    }

    if (screenTransitionTimer) {
      window.clearTimeout(screenTransitionTimer);
      screenTransitionTimer = null;
    }

    const previousKey = state.currentScreen;
    const previous = previousKey ? screens[previousKey] : null;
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
      screenTransitionTimer = window.setTimeout(revealTarget, 260);
    } else {
      revealTarget();
    }
  }

  /* ========================================================================
     6. COUNTDOWN ENGINE & AUTOMATIC MIDNIGHT UNLOCK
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

  function attachVideoSources() {
    if (state.videosAttached || !state.isUnlocked) return;
    const v1 = document.getElementById('video1');
    const v2 = document.getElementById('video2');

    if (v1 && !v1.getAttribute('src')) {
      v1.setAttribute('src', VIDEO_SOURCES.video1);
      v1.load();
    }
    if (v2 && !v2.getAttribute('src')) {
      v2.setAttribute('src', VIDEO_SOURCES.video2);
      v2.load();
    }
    state.videosAttached = true;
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

    attachVideoSources();

    if (!withCelebrationTransition) {
      showScreen('unlock', true);
      ParticleField.triggerCelebrationConfetti();
      return;
    }

    renderCountdown(0);
    ParticleField.triggerCelebrationConfetti();

    if (midnightVeil) {
      midnightVeil.classList.add('is-visible');
      window.setTimeout(function () {
        showScreen('unlock', false);
      }, 1350);
      window.setTimeout(function () {
        midnightVeil.classList.remove('is-visible');
        ParticleField.triggerCelebrationConfetti();
      }, 2350);
    } else {
      showScreen('unlock', false);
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
     7. VIDEO PLAYER CONTROLLER
     Prevents simultaneous playback, manages loading/error states,
     and supports Chrome, Safari, and mobile browsers.
     ======================================================================== */

  const players = {};

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ':' + String(secs).padStart(2, '0');
  }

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
    const stage = document.getElementById(config.stageId);
    const header = document.getElementById(config.headerId);
    const startOverlay = document.getElementById(config.startOverlayId);
    const bigPlayBtn = document.getElementById(config.bigPlayId);
    const loadingOverlay = document.getElementById(config.loadingId);
    const errorOverlay = document.getElementById(config.errorId);
    const retryBtn = document.getElementById(config.retryId);
    const skipBtn = document.getElementById(config.skipId);
    const endOverlay = config.endOverlayId ? document.getElementById(config.endOverlayId) : null;

    const playBtn = document.getElementById(config.playBtnId);
    const muteBtn = document.getElementById(config.muteBtnId);
    const fsBtn = document.getElementById(config.fsBtnId);
    const timeEl = document.getElementById(config.timeId);
    const track = document.getElementById(config.trackId);
    const fill = document.getElementById(config.fillId);
    const buffered = document.getElementById(config.bufferedId);

    const iconPlay = playBtn ? playBtn.querySelector('.icon-play') : null;
    const iconPause = playBtn ? playBtn.querySelector('.icon-pause') : null;
    const iconVol = muteBtn ? muteBtn.querySelector('.icon-vol') : null;
    const iconMuted = muteBtn ? muteBtn.querySelector('.icon-muted') : null;

    let hideControlsTimer = null;

    function updatePlayIcons() {
      const playing = !video.paused && !video.ended;
      if (iconPlay) iconPlay.classList.toggle('is-hidden', playing);
      if (iconPause) iconPause.classList.toggle('is-hidden', !playing);
      if (header) header.classList.toggle('is-dimmed', playing);
    }

    function updateMuteIcons() {
      const muted = video.muted || video.volume === 0;
      if (iconVol) iconVol.classList.toggle('is-hidden', muted);
      if (iconMuted) iconMuted.classList.toggle('is-hidden', !muted);
    }

    function showControlsTemporarily() {
      if (!stage) return;
      stage.classList.remove('controls-hidden');
      if (hideControlsTimer) window.clearTimeout(hideControlsTimer);
      if (!video.paused && !video.ended) {
        hideControlsTimer = window.setTimeout(function () {
          stage.classList.add('controls-hidden');
        }, 2800);
      }
    }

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

    function play() {
      if (!state.isUnlocked) return Promise.resolve();
      attachVideoSources();
      pauseAllVideos(config.videoId);
      setError(false);
      if (endOverlay) endOverlay.classList.add('is-hidden');
      if (startOverlay) startOverlay.classList.add('is-hidden');

      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise.catch(function () {
          if (!video.error && startOverlay) {
            startOverlay.classList.remove('is-hidden');
          }
        });
      }
      return Promise.resolve();
    }

    function pause() {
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
      if (fill) fill.style.width = '0%';
      if (timeEl) timeEl.textContent = '0:00 / ' + formatTime(video.duration || 0);
      updatePlayIcons();
      if (stage) stage.classList.remove('controls-hidden');
    }

    function togglePlay() {
      if (video.paused || video.ended) {
        play();
      } else {
        pause();
      }
    }

    function toggleFullscreen() {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
        return;
      }

      if (stage && stage.requestFullscreen) {
        stage.requestFullscreen().catch(function () {
          if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
        });
      } else if (stage && stage.webkitRequestFullscreen) {
        stage.webkitRequestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    }

    function seekFromEvent(event) {
      if (!track || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const rect = track.getBoundingClientRect();
      const clientX = event.touches ? event.touches[0].clientX : event.clientX;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      video.currentTime = ratio * video.duration;
      showControlsTemporarily();
    }

    video.addEventListener('loadstart', function () {
      if (video.getAttribute('src') && !video.paused) setLoading(true);
    });

    video.addEventListener('waiting', function () {
      if (!video.paused) setLoading(true);
    });

    video.addEventListener('canplay', function () {
      setLoading(false);
      setError(false);
      if (timeEl) {
        timeEl.textContent = formatTime(video.currentTime) + ' / ' + formatTime(video.duration);
      }
    });

    video.addEventListener('playing', function () {
      pauseAllVideos(config.videoId);
      setLoading(false);
      setError(false);
      if (startOverlay) startOverlay.classList.add('is-hidden');
      if (endOverlay) endOverlay.classList.add('is-hidden');
      updatePlayIcons();
      handleVideoAudioDucking(true);
      showControlsTemporarily();
    });

    video.addEventListener('pause', function () {
      updatePlayIcons();
      if (stage) stage.classList.remove('controls-hidden');
      if (hideControlsTimer) window.clearTimeout(hideControlsTimer);
    });

    video.addEventListener('timeupdate', function () {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const pct = (video.currentTime / video.duration) * 100;
      if (fill) fill.style.width = pct + '%';
      if (track) track.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (timeEl) {
        timeEl.textContent = formatTime(video.currentTime) + ' / ' + formatTime(video.duration);
      }
    });

    video.addEventListener('progress', function () {
      if (!buffered || !Number.isFinite(video.duration) || video.duration <= 0) return;
      if (video.buffered.length > 0) {
        const end = video.buffered.end(video.buffered.length - 1);
        buffered.style.width = Math.min(100, (end / video.duration) * 100) + '%';
      }
    });

    video.addEventListener('volumechange', updateMuteIcons);

    video.addEventListener('error', function () {
      if (!video.getAttribute('src')) return;
      setError(true);
      updatePlayIcons();
    });

    video.addEventListener('ended', function () {
      updatePlayIcons();
      if (stage) stage.classList.remove('controls-hidden');
      if (typeof config.onEnded === 'function') config.onEnded();
    });

    if (bigPlayBtn) bigPlayBtn.addEventListener('click', play);
    if (playBtn) playBtn.addEventListener('click', togglePlay);

    video.addEventListener('click', function () {
      if (startOverlay && !startOverlay.classList.contains('is-hidden')) return;
      togglePlay();
      showControlsTemporarily();
    });

    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        video.muted = !video.muted;
        updateMuteIcons();
        showControlsTemporarily();
      });
    }

    if (fsBtn) fsBtn.addEventListener('click', toggleFullscreen);

    if (track) {
      track.addEventListener('click', seekFromEvent);
      track.addEventListener('keydown', function (e) {
        if (!Number.isFinite(video.duration)) return;
        if (e.key === 'ArrowRight') {
          video.currentTime = Math.min(video.duration, video.currentTime + 5);
        } else if (e.key === 'ArrowLeft') {
          video.currentTime = Math.max(0, video.currentTime - 5);
        }
      });
    }

    if (stage) {
      stage.addEventListener('mousemove', showControlsTemporarily, { passive: true });
      stage.addEventListener('touchstart', showControlsTemporarily, { passive: true });
    }

    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        setError(false);
        setLoading(true);
        video.setAttribute('src', config.src);
        video.load();
        play();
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
    attachVideoSources();
    // No autoplay with sound for VIDEO01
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
    attachVideoSources();
    players.video2.reset(false);
    showScreen('video2', false);

    window.setTimeout(function () {
      players.video2.play();
    }, 300);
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
      src: VIDEO_SOURCES.video1,
      stageId: 'v1-stage',
      headerId: 'v1-header',
      startOverlayId: 'v1-start-overlay',
      bigPlayId: 'v1-big-play',
      loadingId: 'v1-loading',
      errorId: 'v1-error',
      retryId: 'v1-retry',
      skipId: 'v1-skip',
      endOverlayId: 'v1-end-overlay',
      playBtnId: 'v1-play-btn',
      muteBtnId: 'v1-mute-btn',
      fsBtnId: 'v1-fs-btn',
      timeId: 'v1-time',
      trackId: 'v1-progress-track',
      fillId: 'v1-progress-fill',
      bufferedId: 'v1-buffered',
      onEnded: showVideo1Ending,
      onSkip: showVideo1Ending
    });

    players.video2 = createVideoPlayer({
      videoId: 'video2',
      src: VIDEO_SOURCES.video2,
      stageId: 'v2-stage',
      headerId: 'v2-header',
      startOverlayId: 'v2-start-overlay',
      bigPlayId: 'v2-big-play',
      loadingId: 'v2-loading',
      errorId: 'v2-error',
      retryId: 'v2-retry',
      skipId: 'v2-skip',
      endOverlayId: null,
      playBtnId: 'v2-play-btn',
      muteBtnId: 'v2-mute-btn',
      fsBtnId: 'v2-fs-btn',
      timeId: 'v2-time',
      trackId: 'v2-progress-track',
      fillId: 'v2-progress-fill',
      bufferedId: 'v2-buffered',
      onEnded: function () {
        window.setTimeout(openFinalMessage, 800);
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

    const backToUnlockBtn = document.getElementById('backToUnlockBtn');
    if (backToUnlockBtn) {
      backToUnlockBtn.addEventListener('click', function () {
        pauseAllVideos();
        handleVideoAudioDucking(false);
        showScreen('unlock', false);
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

    const pageLoader = document.getElementById('pageLoader');
    if (pageLoader) {
      window.requestAnimationFrame(function () {
        pageLoader.classList.add('is-done');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
