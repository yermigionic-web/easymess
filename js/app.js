(function () {
  const H = window.HIPREST;
  const Bus = window.Bus;
  const LINE = "저희 크루 구하고 있는데 같이 해 주실래요?";

  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  const intro = $("#screen-intro");
  const gate = $("#screen-gate");
  const blog = $("#screen-blog");
  const artist = $("#screen-artist");
  const composer = $("#composer");
  const nameMirror = $("#name-mirror");
  const nameInput = $("#cmt-name");
  const bodyMirror = $("#body-mirror");
  const bodyInput = $("#cmt-body");
  const submitBtn = $("#cmt-submit");
  const dim = $("#dim");
  const blackout = $("#blackout");
  const player = $("#player");
  const lyrics = $("#lyrics");
  const dock = $("#intro-dock");

  const state = {
    blogScroll: 0,
    blogBuilt: false,
    artistId: null,
    likes: {},
    fans: {},
    fanned: {},
    pinned: false,
    ritualToken: 0,
    tab: "diary",
  };

  function member(id) {
    return H.members.find(function (m) { return m.id === id; });
  }

  function track(id) {
    return H.tracks.find(function (t) { return t.id === id; });
  }

  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function totalDuration() {
    return H.tracks.reduce(function (sum, t) { return sum + t.duration; }, 0);
  }

  function entered() {
    return sessionStorage.getItem("hiprestEntered") === "1";
  }

  function markEntered() {
    sessionStorage.setItem("hiprestEntered", "1");
  }

  function iconPlay() {
    return '<polygon points="8,5 20,12 8,19" fill="#fff"/>';
  }

  function iconPause() {
    return '<rect x="7" y="5" width="3.4" height="14" fill="#fff"/><rect x="13.6" y="5" width="3.4" height="14" fill="#fff"/>';
  }

  function setIcon(svg, playing) {
    svg.innerHTML = playing ? iconPause() : iconPlay();
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function memberLink(id, label) {
    const m = member(id);
    const a = document.createElement("a");
    a.className = "mem";
    a.href = "#/a/" + id;
    a.textContent = label || (m ? m.name : id);
    return a;
  }

  function stampOf(date) {
    const match = /^(\d{4})\.(\d{2})\.(\d{2})/.exec(date || "");
    if (!match) return "'12 01 01";
    return "'" + match[1].slice(2) + " " + match[2] + " " + match[3];
  }

  function viewfinder(stamp) {
    const vf = el("div", "vf");
    vf.setAttribute("aria-hidden", "true");
    const rec = el("span", "vf-rec");
    rec.append(el("i"), document.createTextNode("REC"));
    vf.append(rec, el("span", "vf-date", stamp));
    return vf;
  }

  function cassette() {
    const box = el("div", "cassette");
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = [
      '<svg viewBox="0 0 108 64">',
      '<rect x="1" y="1" width="106" height="62" fill="#f4f4f6" stroke="#222"/>',
      '<rect x="8" y="10" width="92" height="28" fill="#1c1c1c"/>',
      '<circle cx="32" cy="24" r="9" fill="none" stroke="#d8d8d8" stroke-width="2"/>',
      '<circle cx="76" cy="24" r="9" fill="none" stroke="#d8d8d8" stroke-width="2"/>',
      '<circle cx="32" cy="24" r="2" fill="#d8d8d8"/>',
      '<circle cx="76" cy="24" r="2" fill="#d8d8d8"/>',
      '<path d="M41 24 H67" stroke="#888" stroke-width="2"/>',
      '<rect x="24" y="44" width="60" height="10" fill="#fff" stroke="#222"/>',
      '<text x="54" y="52" text-anchor="middle" font-family="Courier New, monospace" font-size="7" fill="#222">EASY MESS</text>',
      "</svg>",
    ].join("");
    const note = el("span", null, "MIXTAPE '12");
    box.append(note);
    return box;
  }

  function maskingTape() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "mask-tape");
    svg.setAttribute("viewBox", "0 0 96 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = [
      '<path d="M4 7c10-3 18 2 28-1s18-2 28 1 16 2 28-1l1 12c-10 2-18-2-28 1s-18 2-28-1-18-1-28 1z" fill="rgba(236,214,150,0.62)" stroke="rgba(168,138,70,0.32)"/>',
      '<path d="M12 10h70M14 14h64" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>',
    ].join("");
    return svg;
  }

  function emSticker() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "em-sticker");
    svg.setAttribute("viewBox", "0 0 64 58");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = [
      '<path d="M32 50C14 37 6 27 9 17c3-9 14-10 23-1 9-9 20-8 23 1 3 10-5 20-23 33z" fill="#f7c2d0" stroke="#e07a93" stroke-width="1.6" stroke-linejoin="round"/>',
      '<path d="M32 24.2l1.6 4.1 4.4.3-3.4 2.8 1.1 4.3L32 33.2l-3.7 2.5 1.1-4.3-3.4-2.8 4.4-.3z" fill="#fff8f6" stroke="#e07a93" stroke-width="0.9" stroke-linejoin="round"/>',
    ].join("");
    return svg;
  }

  function doodle(kind) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "doodle");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("aria-hidden", "true");
    const marks = {
      star: '<path d="M16 3.5l2.4 6.6 7.1.4-5.5 4.4 1.8 6.8L16 18.4l-5.8 3.3 1.8-6.8-5.5-4.4 7.1-.4z" fill="none" stroke="#e07a93" stroke-width="1.4" stroke-linejoin="round"/>',
      spark: '<path d="M16 3v7M16 22v7M3 16h7M22 16h7M7 7l4.5 4.5M20.5 20.5 25 25M25 7l-4.5 4.5M11.5 20.5 7 25" fill="none" stroke="#d4a017" stroke-width="1.4" stroke-linecap="round"/>',
      note: '<path d="M13 24.5a3.2 3.2 0 1 1-1.6-2.8V7.5l13-3v13.2" fill="none" stroke="#5d6d8a" stroke-width="1.5" stroke-linejoin="round"/><circle cx="24.4" cy="17.6" r="3.2" fill="none" stroke="#5d6d8a" stroke-width="1.5"/>',
      mini: '<rect x="3" y="9" width="26" height="15" rx="1.5" fill="none" stroke="#6a6a6a" stroke-width="1.3"/><circle cx="11" cy="16.5" r="3" fill="none" stroke="#6a6a6a" stroke-width="1.2"/><circle cx="21" cy="16.5" r="3" fill="none" stroke="#6a6a6a" stroke-width="1.2"/><path d="M14 16.5h4" stroke="#6a6a6a" stroke-width="1.2"/>',
    };
    svg.innerHTML = marks[kind] || marks.star;
    return svg;
  }

  function photoIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 64 64");
    svg.setAttribute("class", "ph-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = [
      '<rect x="8" y="14" width="48" height="36" fill="none" stroke="#6a6a6a" stroke-width="1.5"/>',
      '<circle cx="22" cy="26" r="4" fill="none" stroke="#6a6a6a" stroke-width="1.5"/>',
      '<path d="M8 44 L22 32 L30 40 L40 26 L56 44" fill="none" stroke="#6a6a6a" stroke-width="1.5"/>',
    ].join("");
    return svg;
  }

  function silhouette() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 200 240");
    svg.setAttribute("class", "silhouette");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<rect width="200" height="240" fill="#161616"/><circle cx="100" cy="78" r="36" fill="rgba(255,255,255,.2)"/><path d="M36 220c6-52 28-78 64-78s58 26 64 78" fill="rgba(255,255,255,.16)"/>';
    return svg;
  }

  function mountImage(slot) {
    const src = slot.getAttribute("data-image");
    if (!src) return;
    const img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.onload = function () {
      slot.classList.add("has-image");
      slot.appendChild(img);
    };
    img.src = Bus.assetUrl(src);
  }

  function showScreen(name) {
    if (document.body.classList.contains("mode-blog")) {
      state.blogScroll = window.scrollY;
    }
    ["intro", "gate", "blog", "artist"].forEach(function (key) {
      document.body.classList.toggle("mode-" + key, key === name);
    });
    document.body.classList.remove("skin-melon", "skin-bugs");
    if (name === "artist" && state.artistId) {
      const skinMember = member(state.artistId);
      if (skinMember) document.body.classList.add("skin-" + skinMember.skin);
    }
    intro.classList.toggle("on", name === "intro");
    gate.classList.toggle("on", name === "gate");
    blog.classList.toggle("on", name === "blog");
    artist.classList.toggle("on", name === "artist");
    const titles = {
      intro: "자유녹음게시판",
      gate: "ENTER",
      blog: "Prodigy Products — 작업일지",
    };
    if (name !== "artist") document.title = titles[name] || "HIPREST";
    if (name !== "blog") window.scrollTo(0, 0);
    syncChrome();
  }

  function parseHash() {
    const hash = location.hash || "#/intro";
    const artistMatch = hash.match(/^#\/a\/([a-z0-9-]+)/i);
    if (artistMatch) return { screen: "artist", id: artistMatch[1] };
    if (hash.indexOf("#/blog") === 0) return { screen: "blog" };
    if (hash.indexOf("#/enter") === 0) return { screen: "gate" };
    return { screen: "intro" };
  }

  function go(hash) {
    if (location.hash === hash) applyRoute();
    else location.hash = hash;
  }

  function applyRoute() {
    const route = parseHash();
    if (!entered() && (route.screen === "blog" || route.screen === "artist")) {
      if (location.hash !== "#/intro") location.hash = "#/intro";
      else showScreen("intro");
      return;
    }
    if (route.screen === "intro") {
      showScreen("intro");
      Bus.setContextArtist(null);
      return;
    }
    if (route.screen === "gate") {
      showScreen("gate");
      Bus.setContextArtist(null);
      return;
    }
    if (route.screen === "blog") {
      ensureBlog();
      showScreen("blog");
      Bus.setContextArtist(null);
      requestAnimationFrame(function () { window.scrollTo(0, state.blogScroll); });
      return;
    }
    if (!member(route.id)) {
      location.hash = "#/blog";
      return;
    }
    renderArtist(route.id);
    showScreen("artist");
    Bus.setContextArtist(route.id);
  }

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function placeholderBody() {
    bodyMirror.classList.add("idle");
    bodyMirror.replaceChildren();
    const caret = el("i", "caret");
    const ph = el("span", "ph", "댓글을 입력하려면 터치하세요...");
    bodyMirror.append(caret, ph);
    bodyInput.value = "";
  }

  function placeholderName() {
    nameMirror.replaceChildren();
    nameMirror.append(el("span", "ph", "이름"));
    nameInput.value = "";
  }

  function writeMirror(mirror, input, text) {
    mirror.classList.remove("idle");
    mirror.replaceChildren();
    mirror.append(el("span", "val", text), el("i", "caret"));
    input.value = text;
  }

  async function typeInto(mirror, input, text, speed) {
    const token = state.ritualToken;
    for (let i = 1; i <= text.length; i += 1) {
      if (token !== state.ritualToken) return false;
      writeMirror(mirror, input, text.slice(0, i));
      await wait(speed);
    }
    return token === state.ritualToken;
  }

  function resetComposer() {
    composer.classList.remove("is-zoomed");
    composer.style.position = "";
    composer.style.top = "";
    composer.style.left = "";
    composer.style.width = "";
    composer.style.margin = "";
    composer.style.zIndex = "";
    submitBtn.classList.remove("is-down");
    document.body.classList.remove("ritual");
    placeholderName();
    placeholderBody();
  }

  function pinComment() {
    if (state.pinned) return;
    state.pinned = true;
    const article = el("article", "cmt just-posted");
    const av = el("div", "cmt-av");
    av.innerHTML = '<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#f3e7a8"/><circle cx="18" cy="13" r="6" fill="#c4a24a"/><path d="M6 32c1-8 6-12 12-12s11 4 12 12" fill="#c4a24a"/></svg>';
    const body = el("div");
    const head = el("div");
    head.append(el("span", "cmt-id", "Lil Kelly"));
    head.append(el("span", "cmt-when", "2011.04.14 23:58"));
    head.append(document.createTextNode(" "));
    head.append(el("span", "cmt-ip", "121.167.***.***"));
    body.append(head);
    body.append(el("p", null, LINE));
    article.append(av, body);
    $("#cmt-list").appendChild(article);
    $("#cmt-count").textContent = "6";
  }

  async function startRitual() {
    if (document.body.classList.contains("ritual")) return;
    const token = ++state.ritualToken;
    document.body.classList.add("ritual");
    const rect = composer.getBoundingClientRect();
    composer.style.position = "fixed";
    composer.style.top = rect.top + "px";
    composer.style.left = rect.left + "px";
    composer.style.width = rect.width + "px";
    composer.style.margin = "0";
    composer.style.zIndex = "40";
    await wait(40);
    if (token !== state.ritualToken) return;
    composer.classList.add("is-zoomed");
    composer.style.top = "";
    composer.style.left = "";
    composer.style.width = "";
    await wait(820);
    if (token !== state.ritualToken) return;
    const named = await typeInto(nameMirror, nameInput, "Lil Kelly", 78);
    if (!named) return;
    await wait(280);
    if (token !== state.ritualToken) return;
    const typed = await typeInto(bodyMirror, bodyInput, LINE, 92);
    if (!typed) return;
    await wait(460);
    if (token !== state.ritualToken) return;
    submitBtn.classList.add("is-down");
    await wait(260);
    if (token !== state.ritualToken) return;
    pinComment();
    blackout.classList.add("on");
    await wait(700);
    if (token !== state.ritualToken) {
      blackout.classList.remove("on");
      return;
    }
    resetComposer();
    location.hash = "#/enter";
    await wait(40);
    blackout.classList.remove("on");
  }

  function abortToBlog() {
    state.ritualToken += 1;
    blackout.classList.remove("on");
    resetComposer();
    markEntered();
    go("#/blog");
  }

  function artistQueue(id) {
    return H.tracks.filter(function (t) { return t.members.indexOf(id) !== -1; }).map(function (t) { return t.id; });
  }

  function fullQueue() {
    return H.tracks.map(function (t) { return t.id; });
  }

  function fieldText(value) {
    return value ? value : "—";
  }

  function buildRow(t, index, queueName) {
    const row = el("div", "row");
    row.setAttribute("data-track", t.id);
    row.setAttribute("data-queue", queueName);
    const no = el("div", "row-no");
    no.append(el("span", "num", String(index + 1).padStart(2, "0")));
    const eq = el("span", "eq");
    eq.append(el("i"), el("i"), el("i"));
    no.append(eq);
    const main = el("div", "row-main");
    main.append(el("div", "row-title", t.title));
    const who = el("div", "row-who");
    t.members.forEach(function (id, i) {
      if (i) who.append(document.createTextNode(", "));
      who.append(memberLink(id));
    });
    const meta = el("div", "row-meta");
    const album = el("span");
    album.append(document.createTextNode("앨범 "));
    const albumB = el("b", t.album ? null : "empty", fieldText(t.album));
    album.append(albumB);
    const year = el("span");
    year.append(document.createTextNode("년도 "));
    year.append(el("b", t.year ? null : "empty", fieldText(t.year)));
    meta.append(album, year);
    main.append(who, meta);
    row.append(no, main, el("div", "row-time", fmt(t.duration)));
    return row;
  }

  function ensureBlog() {
    if (state.blogBuilt) return;
    state.blogBuilt = true;

    const bar = el("div", "pp-bar");
    const logo = document.createElement("img");
    logo.src = "logo/prodigy-products-logo.png";
    logo.alt = "Prodigy Products";
    bar.append(logo);

    const idRow = el("div", "blog-id");
    const plate = el("div", "em-plate");
    const em = document.createElement("img");
    em.src = "logo/easy-mess-logo.png";
    em.alt = "EASY MESS";
    plate.append(em, emSticker());
    const idText = el("div");
    idText.append(el("p", "blog-kicker", "Prodigy Products"));
    idText.append(el("h1", null, "작업일지 ★"));
    idText.append(el("p", "blog-sub", "(by Lil Kelly)"));
    idRow.append(plate, idText);
    const hello = el("p", "blog-hello", "합정 반지하에서 시작하는 우리 이쥐메스 애기들의 리얼 스토리~!! 다들 열작 열공 하삼^^* Welcome to our crib, Sunshine! ♡");

    const tools = el("div", "blog-tools");
    const counter = el("div", "counter");
    [["TODAY", "14"], ["TOTAL", "004821"]].forEach(function (pair) {
      const cell = el("div");
      cell.append(el("b", null, pair[0]), el("span", null, pair[1]));
      counter.append(cell);
    });
    tools.append(counter);

    const bgm = el("div", "bgm");
    bgm.id = "bgm";
    bgm.append(el("div", "bgm-badge", "BGM"));
    const bgmBtn = el("button", "bgm-toggle");
    bgmBtn.type = "button";
    bgmBtn.id = "bgm-toggle";
    bgmBtn.setAttribute("aria-label", "BGM 재생");
    bgmBtn.innerHTML = '<svg viewBox="0 0 24 24" id="bgm-icon">' + iconPlay() + "</svg>";
    const meta = el("div", "bgm-meta");
    meta.append(el("div", "bgm-title", "ALL0TR0PE"));
    meta.append(el("div", "bgm-artist", "SL00Z"));
    const barLine = el("div", "bgm-bar");
    const barFill = el("i");
    barFill.id = "bgm-fill";
    barLine.append(barFill);
    meta.append(barLine);
    const vol = el("label", "vol");
    vol.append(document.createTextNode("VOL "));
    const volNum = el("b", null, "30");
    volNum.id = "vol-num";
    vol.append(volNum);
    const range = document.createElement("input");
    range.type = "range";
    range.id = "bgm-vol";
    range.min = "0";
    range.max = "100";
    range.value = String(Math.round(H.bgmVolume * 100));
    range.setAttribute("aria-label", "BGM 볼륨");
    vol.append(range);
    bgm.append(bgmBtn, meta, vol);

    const tabs = el("div", "tabs");
    tabs.setAttribute("role", "tablist");
    const tabDiary = el("button", null, "다이어리");
    const tabTape = el("button", null, "믹스테잎");
    tabDiary.type = "button";
    tabTape.type = "button";
    tabDiary.setAttribute("role", "tab");
    tabTape.setAttribute("role", "tab");
    tabDiary.dataset.tab = "diary";
    tabTape.dataset.tab = "tape";
    tabs.append(tabDiary, tabTape);

    const diary = el("div", "panel");
    diary.id = "panel-diary";
    const tape = el("div", "panel");
    tape.id = "panel-tape";
    tape.append(cassette());

    const doodleKinds = ["star", "note", "spark", "mini"];
    H.posts.forEach(function (post, postIndex) {
      const card = el("article", "post-card");
      card.append(doodle(doodleKinds[postIndex % doodleKinds.length]));
      card.append(el("p", "post-date", post.date));
      card.append(el("h2", null, post.title));
      const print = el("div", "print");
      print.append(maskingTape());
      const photo = el("div", "post-photo");
      // images/posts/*.jpg : 기울어진 폴라로이드 칸. 파일을 올리면 이 프레임 위에 깔린다.
      photo.setAttribute("data-image", post.image);
      photo.append(photoIcon(), viewfinder(stampOf(post.date)));
      print.append(photo, el("p", "polaroid-cap", post.date.slice(0, 10)));
      card.append(print);
      const copy = el("div", "post-copy");
      post.lines.forEach(function (line, index) {
        if (index) copy.append(document.createElement("br"));
        if (!line.length) return;
        line.forEach(function (part) {
          if (part.m) copy.append(memberLink(part.m, "@" + member(part.m).name));
          else copy.append(document.createTextNode(part.t));
        });
      });
      card.append(copy);
      const tags = el("div", "tagline");
      post.tags.forEach(function (tag) {
        if (tag.m) {
          const a = memberLink(tag.m, "#" + member(tag.m).name);
          a.classList.add("tag");
          tags.append(a);
        } else {
          tags.append(el("span", "tag", "#" + tag.t));
        }
      });
      card.append(tags);
      const foot = el("div", "post-foot");
      const like = el("button", "btn-skeu like");
      like.type = "button";
      like.dataset.like = post.id;
      state.likes[post.id] = post.likes;
      like.textContent = "공감 " + post.likes;
      foot.append(like);
      card.append(foot);
      if (post.replies && post.replies.length) {
        const thread = el("div", "replies");
        post.replies.forEach(function (reply) {
          const row = el("p", "reply");
          row.append(memberLink(reply.m), document.createTextNode("  " + reply.t));
          thread.append(row);
        });
        card.append(thread);
      }
      diary.append(card);
      mountImage(photo);
    });

    const more = el("button", "btn-skeu diary-more", "믹스테잎 열네 곡 바로 듣기");
    more.type = "button";
    more.id = "open-tape";
    diary.append(more);

    const head = el("div", "tape-head");
    head.append(el("p", "kicker", "PRODIGY PRODUCTS"));
    head.append(el("h2", null, "EASY MESS — 2012 COMPILATION"));
    head.append(el("p", null, "합정 반지하 · 14 TRACKS · " + fmt(totalDuration())));
    tape.append(head);
    const cols = el("div", "cols");
    cols.append(el("span", null, "#"), el("span", null, "곡 · 아티스트 · 앨범 · 년도"), el("span", null, "시간"));
    tape.append(cols);
    H.tracks.forEach(function (t, i) { tape.append(buildRow(t, i, "mixtape")); });

    const foot = el("footer", "blog-foot");
    foot.append(document.createTextNode("© 2012 Prodigy Products. 합정 반지하."));
    foot.append(document.createElement("br"));
    foot.append(document.createTextNode("무단복제 금지. 스피커 볼륨 주의."));

    blog.append(bar, idRow, hello, tools, bgm, tabs, diary, tape, foot);
    setTab(state.tab);

    tabs.addEventListener("click", function (event) {
      const btn = event.target.closest("button");
      if (!btn) return;
      setTab(btn.dataset.tab);
      window.scrollTo(0, 0);
    });
    more.addEventListener("click", function () {
      setTab("tape");
      window.scrollTo(0, 0);
    });
    bgmBtn.addEventListener("click", function () { Bus.playBgm(); });
    range.addEventListener("input", function () {
      volNum.textContent = range.value;
      Bus.setBgmVolume(Number(range.value) / 100);
    });
    blog.addEventListener("click", function (event) {
      const like = event.target.closest("[data-like]");
      if (like) {
        const id = like.dataset.like;
        state.likes[id] += 1;
        like.textContent = "공감 " + state.likes[id];
        like.classList.add("is-down");
        setTimeout(function () { like.classList.remove("is-down"); }, 140);
        return;
      }
      const row = event.target.closest("[data-track]");
      if (!row || event.target.closest("a")) return;
      Bus.playTrack(row.dataset.track, fullQueue());
    });
  }

  function setTab(name) {
    state.tab = name === "tape" ? "tape" : "diary";
    $$("#screen-blog .tabs button").forEach(function (btn) {
      btn.setAttribute("aria-selected", btn.dataset.tab === state.tab ? "true" : "false");
    });
    const diary = $("#panel-diary");
    const tape = $("#panel-tape");
    if (diary) diary.classList.toggle("on", state.tab === "diary");
    if (tape) tape.classList.toggle("on", state.tab === "tape");
  }

  function loadFans() {
    try {
      state.fans = JSON.parse(sessionStorage.getItem("hiprestFans") || "{}");
      state.fanned = JSON.parse(sessionStorage.getItem("hiprestFanned") || "{}");
    } catch (e) {
      state.fans = {};
      state.fanned = {};
    }
  }

  function saveFans() {
    sessionStorage.setItem("hiprestFans", JSON.stringify(state.fans));
    sessionStorage.setItem("hiprestFanned", JSON.stringify(state.fanned));
  }

  function fanCount(id) {
    const base = member(id).fans;
    return base + (state.fans[id] || 0);
  }

  function renderArtist(id) {
    const m = member(id);
    state.artistId = id;
    document.title = m.name + " — Karugs!";
    artist.className = "screen on skin-" + m.skin;
    artist.replaceChildren();

    const bar = el("header", "topbar");
    const back = el("button", "nav-back");
    back.type = "button";
    back.id = "nav-back";
    back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15,5 8,12 15,19" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="square"/></svg><span>뒤로</span>';
    const brand = el("div", "brand");
    brand.innerHTML = '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="none" stroke="#fff" stroke-width="1.4"/><polygon points="7,5 13,9 7,13" fill="#fff"/></svg>';
    brand.append(el("span", "brand-name", "Karugs!"));
    bar.append(back, brand);

    const hero = el("div", "hero");
    const photo = el("div", "hero-photo");
    photo.setAttribute("data-image", m.profile);
    photo.append(silhouette());
    const shade = el("div", "hero-shade");
    const copy = el("div", "hero-copy");
    copy.append(el("p", "hero-kr", m.kr));
    copy.append(el("h1", null, m.name));
    copy.append(el("p", "hero-age", m.age + "세 · 2012"));
    hero.append(photo, shade, copy);

    const rule = el("div", "hero-rule");
    const profile = el("div", "profile");
    profile.append(el("p", "oneliner", m.line));
    const fanRow = el("div", "fan-row");
    const fanBtn = el("button", "btn-skeu fan-btn");
    fanBtn.type = "button";
    fanBtn.id = "fan-btn";
    fanBtn.innerHTML = '<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 20s-7-4.4-9.2-8.2C1 9.2 2.2 6 5.4 6c1.8 0 3 1 3.8 2.2C10 7 11.2 6 13 6c3.2 0 4.4 3.2 2.6 5.8C19 15.6 12 20 12 20z"/></svg>';
    fanBtn.append(el("span", null, state.fanned[id] ? "팬" : "팬맺기"));
    if (state.fanned[id]) fanBtn.classList.add("is-in");
    const count = el("div", "fan-count");
    count.append(document.createTextNode("팬 "));
    count.append(el("b", null, fanCount(id).toLocaleString("ko-KR")));
    count.id = "fan-count";
    fanRow.append(fanBtn, count);
    profile.append(fanRow);

    const label = el("h2", "sec-label", "참여곡");
    const list = el("div", "tracklist");
    list.id = "artist-tracks";
    const mine = H.tracks.filter(function (t) { return t.members.indexOf(id) !== -1; });
    mine.forEach(function (t, index) {
      list.append(buildRow(t, index, "artist"));
    });

    artist.append(bar, hero, rule, profile, label, list);
    mountImage(photo);
    markPlaying();

    back.addEventListener("click", function () {
      if (!lyrics.hidden) {
        closeLyrics();
        return;
      }
      if (history.length > 1) history.back();
      else go("#/blog");
    });
    fanBtn.addEventListener("click", function () {
      state.fans[id] = (state.fans[id] || 0) + 1;
      state.fanned[id] = true;
      saveFans();
      fanBtn.classList.add("is-down", "is-in");
      fanBtn.querySelector("span").textContent = "팬";
      $("#fan-count b").textContent = fanCount(id).toLocaleString("ko-KR");
      const plus = el("span", "plus", "+1");
      fanRow.append(plus);
      setTimeout(function () {
        fanBtn.classList.remove("is-down");
        plus.remove();
      }, 700);
    });
    list.addEventListener("click", function (event) {
      const row = event.target.closest("[data-track]");
      if (!row || event.target.closest("a")) return;
      Bus.playTrack(row.dataset.track, artistQueue(id));
    });
  }

  let lyricsFor = null;

  function openLyrics() {
    const snap = Bus.getState();
    if (!snap.track) return;
    lyricsFor = snap.track.id;
    const lines = (window.LYRICS && window.LYRICS[snap.track.id]) || [];
    $("#lyrics-song").textContent = snap.track.title + " — " + snap.track.members.map(function (id) {
      return member(id).name;
    }).join(", ");
    const body = $("#lyrics-body");
    body.replaceChildren();
    if (!lines.length) {
      body.append(el("p", "lyrics-empty", "이 곡의 가사는 등록되지 않았습니다."));
    } else {
      lines.forEach(function (line) {
        if (line === "") {
          body.append(el("span", "blank"));
          return;
        }
        const section = /^\[(.+)\]$/.exec(line);
        if (section) {
          body.append(el("span", "sec", section[1]));
          return;
        }
        body.append(document.createTextNode(line));
        body.append(document.createElement("br"));
      });
    }
    lyrics.hidden = false;
    document.body.classList.add("lyrics-open");
    body.scrollTop = 0;
  }

  function closeLyrics() {
    lyrics.hidden = true;
    lyricsFor = null;
    document.body.classList.remove("lyrics-open");
  }

  function markPlaying() {
    const snap = Bus.getState();
    const playing = snap.mode === "track" && !snap.paused;
    $$("[data-track]").forEach(function (row) {
      const on = snap.mode === "track" && row.dataset.track === snap.trackId;
      row.classList.toggle("is-current", on);
      row.classList.toggle("is-playing", on && playing);
    });
  }

  function syncChrome() {
    const snap = Bus.getState();
    const onIntro = document.body.classList.contains("mode-intro");
    const onGate = document.body.classList.contains("mode-gate");
    const trackMode = snap.mode === "track";
    dock.hidden = !(onIntro && !trackMode);
    player.hidden = !trackMode || onGate;
    document.body.classList.toggle("has-player", trackMode && !onGate);
    document.body.classList.toggle("has-bgm", onArtistBgm(snap));
    const strip = $("#bgm-strip");
    if (strip) {
      const showStrip = onArtistBgm(snap) && !onGate;
      strip.hidden = !showStrip;
      strip.textContent = (snap.paused ? "▶" : "❚❚") + "  BGM  ALL0TR0PE";
    }
    if ((onGate || !trackMode) && !lyrics.hidden) closeLyrics();
    else if (trackMode && snap.track && !lyrics.hidden && lyricsFor !== snap.track.id) openLyrics();

    const bgmOn = snap.mode === "bgm" && !snap.paused;
    const dockIcon = $("#dock-icon");
    const playIcon = $("#intro-play svg");
    if (dockIcon) setIcon(dockIcon, bgmOn);
    if (playIcon) setIcon(playIcon, bgmOn);
    $("#intro-play").setAttribute("aria-label", bgmOn ? "일시정지" : "ALL0TR0PE 재생");
    $("#dock-toggle").setAttribute("aria-label", bgmOn ? "일시정지" : "재생");

    const bgmDur = snap.bgmDuration || track("allotrope").duration;
    const bgmNow = snap.mode === "bgm" ? snap.currentTime : snap.bgmTime;
    const dockFill = $("#dock-fill");
    if (dockFill) dockFill.style.width = (bgmDur ? (bgmNow / bgmDur) * 100 : 0) + "%";
    const dockTime = $("#dock-time");
    if (dockTime) dockTime.textContent = fmt(bgmNow) + " / " + fmt(bgmDur);
    markPlaying();

    const bgm = $("#bgm");
    if (bgm) {
      bgm.classList.toggle("is-on", bgmOn);
      const bgmIcon = $("#bgm-icon");
      if (bgmIcon) setIcon(bgmIcon, bgmOn);
      const fill = $("#bgm-fill");
      if (fill) fill.style.width = (bgmDur ? (bgmNow / bgmDur) * 100 : 0) + "%";
      $("#bgm-toggle").setAttribute("aria-label", bgmOn ? "BGM 일시정지" : "BGM 재생");
    }

    if (!trackMode || !snap.track) return;
    const skin = document.body.classList.contains("mode-artist")
      ? (document.body.classList.contains("skin-bugs") ? "bugs" : "melon")
      : "";
    player.classList.toggle("skin-melon", skin === "melon");
    player.classList.toggle("skin-bugs", skin === "bugs");
    $("#p-title").textContent = snap.track.title;
    $("#p-artist").textContent = snap.track.members.map(function (id) { return member(id).name; }).join(", ");
    setIcon($("#p-icon"), !snap.paused);
    $("#p-toggle").setAttribute("aria-label", snap.paused ? "재생" : "일시정지");
    const ratio = snap.duration ? snap.currentTime / snap.duration : 0;
    $("#p-fill").style.width = (ratio * 100) + "%";
    $("#p-cur").textContent = fmt(snap.currentTime);
    $("#p-dur").textContent = fmt(snap.duration);
    const q = snap.queue;
    const index = q.indexOf(snap.trackId);
    const wrap = snap.repeat === "artist" && q.length > 0;
    $("#p-prev").disabled = !wrap && index <= 0;
    $("#p-next").disabled = !wrap && (index < 0 || index >= q.length - 1);
    ["one", "artist"].forEach(function (mode) {
      const btn = $("#p-repeat-" + mode);
      const on = snap.repeat === mode;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function onArtistBgm(snap) {
    return document.body.classList.contains("mode-artist") && snap.mode === "bgm";
  }

  function bindSeek(node, allow, readDuration) {
    function at(event) {
      if (!allow()) return;
      const rect = node.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const ratio = Math.min(1, Math.max(0, x / rect.width));
      const dur = readDuration();
      if (dur) Bus.seek(ratio * dur);
    }
    node.addEventListener("pointerdown", function (event) {
      if (!allow()) return;
      node.setPointerCapture(event.pointerId);
      at(event);
    });
    node.addEventListener("pointermove", function (event) {
      if (!node.hasPointerCapture(event.pointerId)) return;
      at(event);
    });
  }

  $("#bgm-strip").addEventListener("click", function () { Bus.playBgm(); });
  $("#intro-still").addEventListener("click", function () { Bus.playBgm(); });
  $("#dock-toggle").addEventListener("click", function () { Bus.playBgm(); });
  $("#btn-skip").addEventListener("click", abortToBlog);
  $("#btn-enter").addEventListener("click", function () {
    markEntered();
    go("#/blog");
  });

  $("#btn-up").addEventListener("click", function () {
    const btn = $("#btn-up");
    if (btn.dataset.done) return;
    btn.dataset.done = "1";
    btn.classList.add("is-down");
    $("#up-count").textContent = "38";
    $("#up-cell").textContent = "38";
  });

  composer.addEventListener("pointerdown", function (event) {
    if (event.target.closest("button")) return;
    event.preventDefault();
  });
  composer.addEventListener("pointerup", function (event) {
    if (event.target.closest("#cmt-submit") || event.target.closest(".field") || event.target.closest(".lbl")) {
      startRitual();
    }
  });

  $("#p-toggle").addEventListener("click", function () { Bus.toggleTrack(); });
  $("#p-prev").addEventListener("click", function () { Bus.prev(); });
  $("#p-next").addEventListener("click", function () { Bus.next(); });
  $("#p-repeat-one").addEventListener("click", function () { Bus.setRepeat("one"); });
  $("#p-repeat-artist").addEventListener("click", function () { Bus.setRepeat("artist"); });
  $("#p-lyric").addEventListener("click", openLyrics);
  $("#p-open").addEventListener("click", openLyrics);
  $("#lyrics-close").addEventListener("click", closeLyrics);

  bindSeek($("#dock-seek"), function () {
    const snap = Bus.getState();
    return snap.mode === "bgm";
  }, function () {
    return Bus.getState().bgmDuration;
  });
  bindSeek($("#p-seek"), function () {
    return Bus.getState().mode === "track";
  }, function () {
    return Bus.getState().duration;
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lyrics.hidden) closeLyrics();
  });

  const still = $("#intro-still");
  const shot = new Image();
  shot.alt = "";
  shot.onload = function () {
    still.classList.add("has-image");
    still.insertBefore(shot, still.firstChild);
  };
  /* images/slooz_janok.png */
  shot.src = "images/slooz_janok.png";

  Bus.on(function () { syncChrome(); });

  let raf = 0;
  function tick() {
    syncChrome();
    if (!Bus.audio.paused) raf = requestAnimationFrame(tick);
  }
  Bus.audio.addEventListener("play", function () {
    cancelAnimationFrame(raf);
    tick();
  });
  Bus.audio.addEventListener("pause", syncChrome);
  Bus.audio.addEventListener("ended", syncChrome);

  loadFans();
  placeholderName();
  placeholderBody();
  window.addEventListener("hashchange", applyRoute);
  if (!location.hash) history.replaceState(null, "", "#/intro");
  applyRoute();
  syncChrome();
})();
