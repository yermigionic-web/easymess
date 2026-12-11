/* 전역 오디오는 이 파일의 <audio id="engine"> 하나뿐이다.
   play() 는 반드시 사용자 제스처 턴 안에서 호출한다.
   BGM(인트로 곡) 기본 음량은 0.3. 트랙을 고르면 재생 중이던 것을 즉시 멈추고 그 곡만 튼다.
   iOS 는 audio.volume 이 무시되므로, 그럴 때만 GainNode 로 같은 음량을 맞춘다.
   둘을 동시에 깎으면 0.09 가 되므로 한쪽에만 적용한다. */
(function () {
  const audio = document.getElementById("engine");
  const H = window.HIPREST;
  const bgmTrack = H.tracks.find(function (t) { return t.id === H.bgmId; });

  let ctx = null;
  let gain = null;
  let mode = null;
  let trackId = null;
  let queue = [];
  let baseQueue = [];
  let repeat = "off";
  let repeatArtistId = null;
  let contextArtist = null;
  let bgmVolume = H.bgmVolume;
  let bgmTime = 0;
  const listeners = new Set();

  function assetUrl(path) {
    return path.split("/").map(encodeURIComponent).join("/");
  }

  function clamp(n, a, b) {
    return Math.min(b, Math.max(a, n));
  }

  function emit() {
    const snap = getState();
    listeners.forEach(function (fn) { fn(snap); });
  }

  function getTrack(id) {
    return H.tracks.find(function (t) { return t.id === id; });
  }

  function currentSrcTail() {
    try {
      return decodeURIComponent(audio.currentSrc || audio.src || "");
    } catch (e) {
      return audio.currentSrc || audio.src || "";
    }
  }

  function srcIs(path) {
    const tail = currentSrcTail();
    return tail.indexOf(path) !== -1;
  }

  function userActivate() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!ctx && AC) {
      ctx = new AC();
      const source = ctx.createMediaElementSource(audio);
      gain = ctx.createGain();
      gain.gain.value = 1;
      source.connect(gain);
      gain.connect(ctx.destination);
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume();
    }
  }

  function applyLevel(level) {
    level = clamp(level, 0, 1);
    audio.volume = level;
    const elementWorks = Math.abs(audio.volume - level) < 0.02;
    if (gain) {
      if (elementWorks) {
        gain.gain.value = 1;
      } else {
        audio.volume = 1;
        gain.gain.value = level;
      }
    }
  }

  function safePlay() {
    const pending = audio.play();
    if (pending && typeof pending.catch === "function") {
      pending.catch(function () { emit(); });
    }
    return pending;
  }

  function rememberBgm() {
    if (mode === "bgm" && isFinite(audio.currentTime)) {
      bgmTime = audio.currentTime;
    }
  }

  function playBgm() {
    userActivate();
    if (mode === "bgm" && !audio.paused) {
      rememberBgm();
      audio.pause();
      emit();
      return;
    }
    if (mode === "bgm" && audio.paused && srcIs(bgmTrack.src)) {
      applyLevel(bgmVolume);
      audio.loop = true;
      safePlay();
      emit();
      return;
    }
    rememberBgm();
    audio.pause();
    audio.loop = true;
    const resumeAt = bgmTime;
    if (!srcIs(bgmTrack.src)) {
      audio.src = assetUrl(bgmTrack.src);
      audio.addEventListener("loadedmetadata", function onMeta() {
        audio.removeEventListener("loadedmetadata", onMeta);
        if (resumeAt > 0.2 && isFinite(audio.duration) && resumeAt < audio.duration - 0.3) {
          try { audio.currentTime = resumeAt; } catch (e) { /* 메타데이터 전 seek 는 무시 */ }
        }
      });
    }
    applyLevel(bgmVolume);
    mode = "bgm";
    trackId = bgmTrack.id;
    safePlay();
    emit();
  }

  function artistIds(id) {
    return H.tracks.filter(function (t) { return t.members.indexOf(id) !== -1; }).map(function (t) { return t.id; });
  }

  function pickArtist(track) {
    if (contextArtist && track.members.indexOf(contextArtist) !== -1) return contextArtist;
    if (repeatArtistId && track.members.indexOf(repeatArtistId) !== -1) return repeatArtistId;
    return track.members[0];
  }

  function lockArtistQueue(track) {
    if (!track) return;
    repeatArtistId = pickArtist(track);
    const ids = artistIds(repeatArtistId);
    if (ids.length) queue = ids;
  }

  function applyRepeatLoop() {
    if (mode === "track") audio.loop = repeat === "one";
  }

  function playTrack(id, nextQueue, keepBase) {
    userActivate();
    const track = getTrack(id);
    if (!track) return;
    if (!keepBase && nextQueue && nextQueue.length) baseQueue = nextQueue.slice();
    if (!baseQueue.length) baseQueue = H.tracks.map(function (t) { return t.id; });
    if (mode === "track" && trackId === id) {
      queue = baseQueue.slice();
      if (repeat === "artist") lockArtistQueue(track);
      applyRepeatLoop();
      if (audio.paused) {
        applyLevel(1);
        safePlay();
      } else {
        audio.pause();
      }
      emit();
      return;
    }
    rememberBgm();
    audio.pause();
    audio.loop = false;
    queue = baseQueue.slice();
    trackId = id;
    mode = "track";
    if (repeat === "artist") lockArtistQueue(track);
    applyRepeatLoop();
    audio.src = assetUrl(track.src);
    applyLevel(1);
    safePlay();
    emit();
  }

  function setRepeat(next) {
    repeat = repeat === next ? "off" : next;
    if (repeat !== "artist") repeatArtistId = null;
    if (mode === "track") {
      const track = getTrack(trackId);
      if (repeat === "artist" && track) lockArtistQueue(track);
      else if (baseQueue.length) queue = baseQueue.slice();
      applyRepeatLoop();
    }
    emit();
  }

  function setContextArtist(id) {
    contextArtist = id || null;
    if (repeat === "artist" && mode === "track") {
      const track = getTrack(trackId);
      if (track && contextArtist && track.members.indexOf(contextArtist) !== -1) {
        lockArtistQueue(track);
        emit();
      }
    }
  }

  function toggleTrack() {
    if (mode !== "track") return;
    userActivate();
    if (audio.paused) safePlay();
    else audio.pause();
    emit();
  }

  function pauseAll() {
    rememberBgm();
    audio.pause();
    emit();
  }

  function step(dir) {
    if (mode !== "track" || !queue.length) return;
    const i = Math.max(0, queue.indexOf(trackId));
    let n = i + dir;
    if (repeat === "artist") n = (n + queue.length) % queue.length;
    else if (n < 0 || n >= queue.length) return;
    playTrack(queue[n], null, true);
  }

  function seek(seconds) {
    if (!isFinite(audio.duration) || audio.duration <= 0) return;
    const t = clamp(seconds, 0, Math.max(0, audio.duration - 0.05));
    try { audio.currentTime = t; } catch (e) { /* 아직 시크 불가 */ }
    if (mode === "bgm") bgmTime = t;
    emit();
  }

  function setBgmVolume(unit) {
    bgmVolume = clamp(unit, 0, 1);
    if (mode === "bgm") applyLevel(bgmVolume);
    emit();
  }

  function onEnded() {
    if (mode !== "track") return;
    if (repeat === "one") {
      try { audio.currentTime = 0; } catch (e) { /* 아직 시크 불가 */ }
      safePlay();
      emit();
      return;
    }
    if (repeat === "artist" && queue.length) {
      const i = queue.indexOf(trackId);
      const n = i < 0 || i >= queue.length - 1 ? 0 : i + 1;
      playTrack(queue[n], null, true);
      return;
    }
    const i = queue.indexOf(trackId);
    if (i >= 0 && i < queue.length - 1) {
      playTrack(queue[i + 1], queue);
      return;
    }
    emit();
  }

  audio.addEventListener("play", emit);
  audio.addEventListener("pause", emit);
  audio.addEventListener("ended", onEnded);
  audio.addEventListener("timeupdate", function () {
    if (mode === "bgm") bgmTime = audio.currentTime || 0;
  });
  audio.addEventListener("error", emit);

  function getState() {
    const track = trackId ? getTrack(trackId) : null;
    const duration = isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : (track ? track.duration : 0);
    return {
      mode: mode,
      trackId: trackId,
      track: track,
      queue: queue.slice(),
      repeat: repeat,
      paused: audio.paused,
      currentTime: audio.currentTime || 0,
      duration: duration || 0,
      bgmVolume: bgmVolume,
      bgmTime: mode === "bgm" ? (audio.currentTime || 0) : bgmTime,
      bgmDuration: mode === "bgm" && isFinite(audio.duration) ? audio.duration : bgmTrack.duration,
      error: !!audio.error,
    };
  }

  window.Bus = {
    playBgm: playBgm,
    playTrack: playTrack,
    toggleTrack: toggleTrack,
    pauseAll: pauseAll,
    next: function () { step(1); },
    prev: function () { step(-1); },
    setRepeat: setRepeat,
    setContextArtist: setContextArtist,
    seek: seek,
    setBgmVolume: setBgmVolume,
    getState: getState,
    on: function (fn) { listeners.add(fn); return function () { listeners.delete(fn); }; },
    assetUrl: assetUrl,
    audio: audio,
  };
})();
