(function () {
  "use strict";

  var STORAGE_KEY = "remdefence_lang";
  var html = document.documentElement;
  var currentLang = "en";

  var STAGES = {
    N1: {
      bpm: 72,
      pulseScale: 0.51,
      dust: "1.0x",
      hp: "1.00x",
      lv2: "8%",
      enName: "N1 Falling Asleep",
      trName: "N1 Uykuya Dalış",
      enDesc: "Calm baseline rhythm. Ideal for establishing Lullaby Bells, unlocking pads, and reading enemy lanes before pressure rises.",
      trDesc: "Sakin başlangıç ritmi. Nabız baskısı artmadan Ninni Çanlarını kurmak ve şeritleri okumak için ideal evre."
    },
    N2: {
      bpm: 94,
      pulseScale: 0.67,
      dust: "1.5x",
      hp: "1.18x",
      lv2: "20%",
      enName: "N2 Light Sleep",
      trName: "N2 Hafif Uyku",
      enDesc: "More nightmare spawns and stronger waves. Higher Dust income rewards carrying and merging towers mid-wave.",
      trDesc: "Daha yoğun kabus dalgaları. Artan Rüya Tozu çarpanı, dalga ortasında kule taşıyıp birleştirmeyi ödüllendirir."
    },
    N3: {
      bpm: 118,
      pulseScale: 0.84,
      dust: "2.1x",
      hp: "1.40x",
      lv2: "35%",
      enName: "N3 Deep Sleep",
      trName: "N3 Derin Uyku",
      enDesc: "Heavy armored threats test your synergies. Pair Obsidian Monoliths with Shield Lanterns to hold your pulse steady.",
      trDesc: "Zırhlı kabuslar sinerjini sınar. Nabzı dengede tutmak için Obsidyen Monolit ve Kalkan Fenerini eşleştir."
    },
    REM: {
      bpm: 136,
      pulseScale: 0.97,
      dust: "2.9x",
      hp: "1.65x",
      lv2: "52%",
      enName: "Lucid REM",
      trName: "Lüsid REM",
      enDesc: "Maximum risk and Dust payout with peak Lv2 summon odds. Push into Endless Lucid Mode to deploy the 5 exclusive Lucid towers.",
      trDesc: "Maksimum risk, Rüya Tozu kazancı ve en yüksek Sv2 çağırma şansı. 5 özel Lüsid kuleyi ise Sonsuz Lüsid Modda açarsın."
    }
  };

  var CODEX = {
    "astral-spire": {
      group: "towers",
      img: "/assets/img/portraits/astral-spire.png",
      enTag: "Lucid Mythic · Silent",
      trTag: "Lüsid Efsane · Sessiz",
      enName: "Astral Spire",
      trName: "Astral Kule",
      enDesc: "Twin precision beams strike nightmares while soothing nearby towers and lowering heartbeat pressure.",
      trDesc: "Çift hassas ışını kabusları vururken çevredeki kuleleri onarır ve nabız baskısını düşürür.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "34" },
        { en: "Range", tr: "Menzil", v: "4.50" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "-1.40" }
      ]
    },
    "lullaby-bell": {
      group: "towers",
      img: "/assets/img/portraits/lullaby-bell.png",
      enTag: "Control · Silent",
      trTag: "Kontrol · Sessiz",
      enName: "Lullaby Bell",
      trName: "Ninni Çanı",
      enDesc: "Calming harmonic pulses slow incoming nightmares and gently lower heart rate each shot.",
      trDesc: "Sakinleştirici titreşimleri gelen kabusları yavaşlatır ve her atışta nabzı düşürür.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "9.5" },
        { en: "Range", tr: "Menzil", v: "3.25" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "-1.10" }
      ]
    },
    "hourglass": {
      group: "towers",
      img: "/assets/img/portraits/hourglass.png",
      enTag: "Tempo · Silent",
      trTag: "Zaman · Sessiz",
      enName: "Hourglass",
      trName: "Kum Saati",
      enDesc: "Warps advancing enemies back along the stone path, buying crucial time to finish merges.",
      trDesc: "İlerleyen düşmanları taş yolda zamanında geri sararak birleştirmeler için kritik süre kazandırır.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "15" },
        { en: "Range", tr: "Menzil", v: "3.45" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "-0.78" }
      ]
    },
    "dream-mist": {
      group: "towers",
      img: "/assets/img/portraits/dream-mist.png",
      enTag: "Shred · Silent",
      trTag: "Zırh Kırıcı · Sessiz",
      enName: "Dream Mist",
      trName: "Rüya Sisi",
      enDesc: "Releases lingering area clouds that erode heavy nightmare armor across clustered waves.",
      trDesc: "Kalabalık dalgaların zırhını eriten geniş alan bulutları yayar.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "7.5" },
        { en: "Range", tr: "Menzil", v: "2.95" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "-0.62" }
      ]
    },
    "frost-prism": {
      group: "towers",
      img: "/assets/img/portraits/frost-prism.png",
      enTag: "Multi-Beam · Silent",
      trTag: "Çoklu Işın · Sessiz",
      enName: "Frost Prism",
      trName: "Ayaz Prizması",
      enDesc: "Splits into triple frost beams that chill and heavily slow frontline threats.",
      trDesc: "Üçlü buz ışınına bölünerek ön saftaki tehditleri ağır biçimde yavaşlatır.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "26" },
        { en: "Range", tr: "Menzil", v: "4.35" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "-0.85" }
      ]
    },
    "shield-lantern": {
      group: "towers",
      img: "/assets/img/portraits/shield-lantern.png",
      enTag: "Support · Silent",
      trTag: "Destek · Sessiz",
      enName: "Shield Lantern",
      trName: "Kalkan Feneri",
      enDesc: "Projects a passive armor and repair aura around adjacent towers to survive boss shocks.",
      trDesc: "Patron şoklarına dayanmak için komşu kulelere pasif zırh ve onarım aurası sağlar.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "11" },
        { en: "Range", tr: "Menzil", v: "3.55" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "-1.25" }
      ]
    },
    "obsidian-monolith": {
      group: "towers",
      img: "/assets/img/portraits/obsidian-monolith.png",
      enTag: "Artillery · Loud",
      trTag: "Ağır Hasar · Gürültülü",
      enName: "Obsidian Monolith",
      trName: "Obsidyen Monolit",
      enDesc: "Delivers crushing void blasts that break armor at the cost of raising heartbeat pressure.",
      trDesc: "Nabız yükselmesi pahasına zırh kıran yıkıcı boşluk dalgaları gönderir.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "48" },
        { en: "Range", tr: "Menzil", v: "4.45" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "+1.15" }
      ]
    },
    "dawn-monument": {
      group: "towers",
      img: "/assets/img/portraits/dawn-monument.png",
      enTag: "Boss Killer · Silent",
      trTag: "Patron Avcısı · Sessiz",
      enName: "Dawn Monument",
      trName: "Şafak Anıtı",
      enDesc: "Radiates a golden dawn nova tuned to deal 1.40x bonus damage against nightmare bosses.",
      trDesc: "Kabus patronlarına karşı 1.40x ek hasar veren altın şafak novası yayar.",
      stats: [
        { en: "Damage", tr: "Hasar", v: "38" },
        { en: "Range", tr: "Menzil", v: "4.95" },
        { en: "BPM / Shot", tr: "Nabız / Atış", v: "-1.25" }
      ]
    },
    "frost-queen": {
      group: "bosses",
      img: "/assets/img/portraits/frost-queen.png",
      enTag: "Realm Boss",
      trTag: "Diyar Patronu",
      enName: "Frost Queen",
      trName: "Ayaz Kraliçesi",
      enDesc: "Marches through glacial sanctuaries with freezing pulse waves that punish unshielded lanes.",
      trDesc: "Kalkansız şeritleri zorlayan dondurucu nabız dalgalarıyla buzul sığınağında ilerler.",
      stats: [
        { en: "Base HP", tr: "Temel Can", v: "2,020" },
        { en: "Pulse", tr: "Nabız Dalgası", v: "+5.2" },
        { en: "Dust", tr: "Toz Ödülü", v: "220" }
      ]
    },
    "obsidian-architect": {
      group: "bosses",
      img: "/assets/img/portraits/obsidian-architect.png",
      enTag: "Realm Boss",
      trTag: "Diyar Patronu",
      enName: "Obsidian Architect",
      trName: "Obsidyen Mimar",
      enDesc: "Heavy stone juggernaut that triggers rhythmic shockwaves every 3.8 seconds on the path.",
      trDesc: "Yolda her 3.8 saniyede bir ritmik şok dalgaları yayan ağır taş devi.",
      stats: [
        { en: "Base HP", tr: "Temel Can", v: "1,760" },
        { en: "Pulse", tr: "Nabız Dalgası", v: "+5.0" },
        { en: "Dust", tr: "Toz Ödülü", v: "195" }
      ]
    },
    "eclipse-titan": {
      group: "bosses",
      img: "/assets/img/portraits/eclipse-titan.png",
      enTag: "Realm Boss",
      trTag: "Diyar Patronu",
      enName: "Eclipse Titan",
      trName: "Tutulma Devi",
      enDesc: "Endgame colossus built to test multi-socket alchemy stone builds and active Keeper relocation.",
      trDesc: "Çok yuvalı kule taşı dizilimlerini ve aktif Bekçi hareketini sınayan dev patron.",
      stats: [
        { en: "Base HP", tr: "Temel Can", v: "2,340" },
        { en: "Pulse", tr: "Nabız Dalgası", v: "+5.5" },
        { en: "Dust", tr: "Toz Ödülü", v: "245" }
      ]
    },
    "eternal-waking": {
      group: "bosses",
      img: "/assets/img/portraits/eternal-waking.png",
      enTag: "Realm 10 Boss",
      trTag: "10. Diyar Patronu",
      enName: "Eternal Waking",
      trName: "Ebedi Uyanış",
      enDesc: "A towering nightmare guarding the 100th night with devastating core heartbeat impact.",
      trDesc: "100. geceyi koruyan ve çekirdek nabzını sarsan dev kâbus patronu.",
      stats: [
        { en: "Base HP", tr: "Temel Can", v: "2,850" },
        { en: "Pulse", tr: "Nabız Dalgası", v: "+6.0" },
        { en: "Dust", tr: "Toz Ödülü", v: "300" }
      ]
    }
  };

  var REALMS = {
    sanctuary: {
      img: "/assets/img/hero-night.jpg",
      alt: "Night Sanctuary realm in REM Defence featuring the winged Unicorn Dream Keeper, aura ring, and moonlit terraces"
    },
    library: {
      img: "/assets/img/realm-library.jpg",
      alt: "Crystal Library realm in REM Defence with glowing amethyst pillars and boss battle"
    },
    frost: {
      img: "/assets/img/realm-frost.jpg",
      alt: "Frost Waterfall realm in REM Defence with glacial spires and the Frost Queen boss"
    },
    workshop: {
      img: "/assets/img/workshop.jpg",
      alt: "REM Defence Workshop Keeper screen displaying 3-slot Keeper Equipment, craftable cloaks, and 5 Unicorn Keeper looks"
    },
    alchemy: {
      img: "/assets/img/alchemy-altar.jpg",
      alt: "REM Defence Alchemy Altar screen fusing three alchemy stones into a higher rarity"
    },
    weekly: {
      img: "/assets/img/weekly-challenge.jpg",
      alt: "REM Defence Weekly Challenge card with rotating mutators and Moonstone rewards"
    },
    dawn: {
      img: "/assets/img/realm-dawn.jpg",
      alt: "Eternal Waking daylight marble temple realm in REM Defence"
    },
    mirage: {
      img: "/assets/img/realm-mirage.jpg",
      alt: "Mirror Mirage Realm 11 in REM Defence with twin bridges, three v1.1 towers, and the Unicorn Dream Keeper"
    }
  };

  var activeStage = "N1";
  var activeCodexGroup = "towers";
  var activeCodexId = "astral-spire";

  function renderStage() {
    var bpmEl = document.getElementById("sim-bpm");
    if (!bpmEl) return;
    var s = STAGES[activeStage] || STAGES.N1;
    var tr = currentLang === "tr";
    bpmEl.textContent = String(s.bpm);
    document.getElementById("sim-name").textContent = tr ? s.trName : s.enName;
    document.getElementById("sim-desc").textContent = tr ? s.trDesc : s.enDesc;
    document.getElementById("sim-dust").textContent = s.dust;
    document.getElementById("sim-hp").textContent = s.hp;
    document.getElementById("sim-lv2").textContent = s.lv2;
    var bar = document.getElementById("sim-bar");
    if (bar) {
      bar.style.width = "100%";
      bar.style.transform = "scaleX(" + s.pulseScale + ")";
    }
    var btns = document.querySelectorAll("[data-stage]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute(
        "aria-selected",
        btns[i].getAttribute("data-stage") === activeStage ? "true" : "false"
      );
    }
  }

  function renderCodex(animate) {
    var imgEl = document.getElementById("codex-img");
    if (!imgEl) return;
    var item = CODEX[activeCodexId] || CODEX["astral-spire"];
    var tr = currentLang === "tr";
    var stageEl = imgEl.parentElement;

    function swap() {
      imgEl.src = item.img;
      imgEl.alt = tr ? item.trName : item.enName;
      document.getElementById("codex-tag").textContent = tr ? item.trTag : item.enTag;
      document.getElementById("codex-name").textContent = tr ? item.trName : item.enName;
      document.getElementById("codex-desc").textContent = tr ? item.trDesc : item.enDesc;
      var statsRoot = document.getElementById("codex-stats");
      statsRoot.innerHTML = "";
      for (var i = 0; i < item.stats.length; i++) {
        var st = item.stats[i];
        var box = document.createElement("div");
        box.className = "specimen-stat";
        var lbl = document.createElement("span");
        lbl.textContent = tr ? st.tr : st.en;
        var val = document.createElement("strong");
        val.className = "tabular";
        val.textContent = st.v;
        box.appendChild(lbl);
        box.appendChild(val);
        statsRoot.appendChild(box);
      }
      stageEl.classList.remove("is-switching");
    }

    if (animate) {
      stageEl.classList.add("is-switching");
      window.setTimeout(swap, 160);
    } else {
      swap();
    }

    var groupBtns = document.querySelectorAll("[data-codex-group]");
    for (var g = 0; g < groupBtns.length; g++) {
      groupBtns[g].setAttribute(
        "aria-selected",
        groupBtns[g].getAttribute("data-codex-group") === activeCodexGroup ? "true" : "false"
      );
    }

    var tiles = document.querySelectorAll("[data-codex-id]");
    for (var t = 0; t < tiles.length; t++) {
      var id = tiles[t].getAttribute("data-codex-id");
      var entry = CODEX[id];
      if (!entry) continue;
      tiles[t].classList.toggle("is-hidden", entry.group !== activeCodexGroup);
      tiles[t].setAttribute("aria-selected", id === activeCodexId ? "true" : "false");
    }
  }

  function applyLang(lang) {
    currentLang = lang === "tr" ? "tr" : "en";
    html.setAttribute("data-lang", currentLang);
    html.setAttribute("lang", currentLang);
    var btns = document.querySelectorAll("[data-lang-toggle]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].textContent = currentLang === "en" ? "TR" : "EN";
      btns[i].setAttribute(
        "aria-label",
        currentLang === "en" ? "Switch language to Turkish" : "Dili İngilizceye çevir"
      );
    }
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (err) {
      // Storage may be unavailable in strict private browsing modes.
    }
    renderStage();
    renderCodex(false);
    var vBtns = document.querySelectorAll("[data-video-toggle]");
    for (var vi = 0; vi < vBtns.length; vi++) {
      var vEl = document.getElementById(vBtns[vi].getAttribute("data-video-toggle"));
      if (vEl) syncToggleBtn(vEl, vEl.paused);
    }
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = (params.get("lang") || "").toLowerCase();
      if (qLang === "tr" || qLang === "en") return qLang;
    } catch (err) {
      // Ignore URL parsing errors.
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "tr" || saved === "en") return saved;
    } catch (err) {
      // Storage may be unavailable.
    }
    var navLang = ((navigator.language || navigator.userLanguage || "") + "").toLowerCase();
    return navLang.indexOf("tr") === 0 ? "tr" : "en";
  }

  applyLang(detectInitialLang());

  var langBtns = document.querySelectorAll("[data-lang-toggle]");
  for (var lb = 0; lb < langBtns.length; lb++) {
    langBtns[lb].addEventListener("click", function () {
      applyLang(currentLang === "en" ? "tr" : "en");
    });
  }

  // Mobile Fluid Island drawer
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var drawer = document.getElementById("mobile-drawer");
  var closeBtn = document.querySelector("[data-menu-close]");

  function setDrawerOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      setDrawerOpen(!drawer.classList.contains("is-open"));
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    }
    var drawerLinks = drawer.querySelectorAll("a");
    for (var dl = 0; dl < drawerLinks.length; dl++) {
      drawerLinks[dl].addEventListener("click", function () {
        setDrawerOpen(false);
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  // Sleep-stage simulator bindings
  var stageBtns = document.querySelectorAll("[data-stage]");
  for (var sb = 0; sb < stageBtns.length; sb++) {
    stageBtns[sb].addEventListener("click", function () {
      activeStage = this.getAttribute("data-stage");
      renderStage();
    });
  }

  // Codex filter & tile bindings
  var groupBtns = document.querySelectorAll("[data-codex-group]");
  for (var gb = 0; gb < groupBtns.length; gb++) {
    groupBtns[gb].addEventListener("click", function () {
      activeCodexGroup = this.getAttribute("data-codex-group");
      activeCodexId = activeCodexGroup === "towers" ? "astral-spire" : "frost-queen";
      renderCodex(true);
    });
  }

  var codexTiles = document.querySelectorAll("[data-codex-id]");
  for (var ct = 0; ct < codexTiles.length; ct++) {
    codexTiles[ct].addEventListener("click", function () {
      var id = this.getAttribute("data-codex-id");
      if (id === activeCodexId) return;
      activeCodexId = id;
      renderCodex(true);
    });
  }

  // Realm showcase bindings
  var realmBtns = document.querySelectorAll("[data-realm]");
  var realmImg = document.getElementById("realm-img");
  var realmFrame = realmImg ? realmImg.parentElement : null;

  for (var rb = 0; rb < realmBtns.length; rb++) {
    realmBtns[rb].addEventListener("click", function () {
      var key = this.getAttribute("data-realm");
      var realm = REALMS[key];
      if (!realm || !realmImg) return;
      for (var j = 0; j < realmBtns.length; j++) {
        realmBtns[j].setAttribute(
          "aria-selected",
          realmBtns[j].getAttribute("data-realm") === key ? "true" : "false"
        );
      }
      if (realmFrame) realmFrame.classList.add("is-switching");
      window.setTimeout(function () {
        realmImg.src = realm.img;
        realmImg.alt = realm.alt;
        if (realmFrame) realmFrame.classList.remove("is-switching");
      }, 150);
    });
  }

  // Subtle pointer spotlight on fine pointers
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer =
    window.matchMedia &&
    window.matchMedia("(pointer: fine)").matches;

  if (!reduceMotion && finePointer) {
    var spots = document.querySelectorAll(".spotlight-card");
    for (var sp = 0; sp < spots.length; sp++) {
      spots[sp].addEventListener("pointermove", function (ev) {
        var rect = this.getBoundingClientRect();
        this.style.setProperty("--mx", (ev.clientX - rect.left) + "px");
        this.style.setProperty("--my", (ev.clientY - rect.top) + "px");
      });
    }
  }

  // Progressive scroll reveal (100% visible if JS is disabled)
  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window && reveals.length > 0) {
    html.classList.add("js-reveal");
    var observer = new IntersectionObserver(
      function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            entries[e].target.classList.add("is-visible");
            observer.unobserve(entries[e].target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    for (var k = 0; k < reveals.length; k++) {
      observer.observe(reveals[k]);
    }
  }

  // Gameplay reel autoplay observer & accessible play/pause toggles
  var reels = document.querySelectorAll(".js-auto-reel");
  var toggleBtns = document.querySelectorAll("[data-video-toggle]");

  function syncToggleBtn(videoEl, paused) {
    if (!videoEl || !videoEl.id) return;
    var btn = document.querySelector('[data-video-toggle="' + videoEl.id + '"]');
    if (!btn) return;
    btn.classList.toggle("is-paused", paused);
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      currentLang === "tr"
        ? (paused ? "Videoyu oynat" : "Videoyu duraklat")
        : (paused ? "Play video" : "Pause video")
    );
  }

  for (var tb = 0; tb < toggleBtns.length; tb++) {
    toggleBtns[tb].addEventListener("click", function () {
      var targetId = this.getAttribute("data-video-toggle");
      var video = document.getElementById(targetId);
      if (!video) return;
      if (video.paused) {
        video.setAttribute("data-user-paused", "false");
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
        syncToggleBtn(video, false);
      } else {
        video.setAttribute("data-user-paused", "true");
        video.pause();
        syncToggleBtn(video, true);
      }
    });
  }

  if (reduceMotion) {
    for (var rm = 0; rm < reels.length; rm++) {
      reels[rm].removeAttribute("autoplay");
      reels[rm].pause();
      syncToggleBtn(reels[rm], true);
    }
  } else if ("IntersectionObserver" in window && reels.length > 0) {
    var videoObserver = new IntersectionObserver(
      function (entries) {
        for (var vi = 0; vi < entries.length; vi++) {
          var v = entries[vi].target;
          if (entries[vi].isIntersecting) {
            if (v.getAttribute("data-user-paused") !== "true") {
              var pr = v.play();
              if (pr && pr.catch) pr.catch(function () {});
              syncToggleBtn(v, false);
            }
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.35 }
    );
    for (var rv = 0; rv < reels.length; rv++) {
      videoObserver.observe(reels[rv]);
    }
  }
})();
