// tmk.y — data.js の中身をページに並べるだけの小さなスクリプト
(function () {
  "use strict";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ---- キャラクター：アイコンの壁 ---- */
  var wall = document.getElementById("icon-wall");
  if (wall && typeof CHARACTERS !== "undefined") {
    CHARACTERS.forEach(function (pc) {
      var tile = el("a", "icon-tile");
      tile.href = pc.page || ("character.html?id=" + pc.id);
      tile.title = pc.name + "（" + pc.reading + "）";

      var icon = el("span", "icon", pc.initial);
      icon.style.background =
        "linear-gradient(160deg, " + pc.color + ", " + pc.color + "cc)";
      if (pc.image) {
        var img = document.createElement("img");
        img.src = pc.image;
        img.alt = pc.name;
        img.loading = "lazy";
        img.onerror = function () { img.remove(); };
        icon.textContent = "";
        icon.appendChild(img);
      }
      tile.appendChild(icon);
      tile.appendChild(el("span", "name", pc.name));
      tile.appendChild(el("span", "sys", pc.system + " / " + pc.era));
      wall.appendChild(tile);
    });
  }

  /* ---- 通過シナリオ一覧 ---- */
  var list = document.getElementById("scenario-list");
  if (list && typeof SCENARIOS !== "undefined") {
    SCENARIOS.forEach(function (sc) {
      var row = el(sc.url ? "a" : "div", "scenario-row" + (sc.url ? "" : " no-link"));
      if (sc.url) {
        row.href = sc.url;
        row.target = "_blank";
        row.rel = "noopener";
      }
      row.appendChild(el("span", "sys-chip", sc.system));
      row.appendChild(el("span", "title", sc.title));
      row.appendChild(el("span", "pc", sc.pc));
      var status = el("span", "status" + (sc.status === "継続中" ? " is-live" : ""), sc.status);
      row.appendChild(status);
      list.appendChild(row);
    });
  }

  /* ---- プレイマップ ---- */
  var pm = document.getElementById("playmap");
  if (pm && typeof PLAYMAP !== "undefined") {
    PLAYMAP.forEach(function (item) {
      var row = el("div", "pm-row");
      row.appendChild(el("span", "pm-label", item.label));
      for (var i = 0; i < 5; i++) {
        row.appendChild(el("span", "cell" + (i < item.value ? " on" : "")));
      }
      row.appendChild(el("span", "pm-num", item.value + "/5"));
      pm.appendChild(row);
    });
  }

  /* ---- リンク集 ---- */
  var groups = document.getElementById("link-groups");
  if (groups && typeof LINK_GROUPS !== "undefined") {
    LINK_GROUPS.forEach(function (group) {
      var box = el("div", "link-group");
      box.appendChild(el("div", "band", group.title));
      var ul = el("ul");
      group.links.forEach(function (link) {
        var li = el("li");
        var a = el("a", null, link.name);
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener";
        li.appendChild(a);
        ul.appendChild(li);
      });
      box.appendChild(ul);
      groups.appendChild(box);
    });
  }
  /* ---- イラストギャラリー ---- */
  var gallery = document.getElementById("gallery");
  if (gallery && typeof GALLERY !== "undefined") {
    var empty = document.getElementById("gallery-empty");
    if (GALLERY.length && empty) empty.hidden = true;
    GALLERY.forEach(function (art) {
      var fig = el("figure", "gallery-item");
      var img = document.createElement("img");
      img.src = art.src;
      img.alt = art.title || "";
      img.loading = "lazy";
      img.onerror = function () { fig.remove(); };
      fig.appendChild(img);
      if (art.title) fig.appendChild(el("figcaption", "", art.title));
      fig.addEventListener("click", function () { openLightbox(art); });
      gallery.appendChild(fig);
    });
  }

  var lightbox = document.getElementById("lightbox");
  function openLightbox(art) {
    if (!lightbox) return;
    var img = document.getElementById("lightbox-img");
    img.src = art.src;
    img.alt = art.title || "";
    document.getElementById("lightbox-caption").textContent = art.title || "";
    lightbox.hidden = false;
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.id === "lightbox-close") lightbox.hidden = true;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") lightbox.hidden = true;
    });
  }

  /* ---- 欠片（FRAGMENTS） ---- */
  var fragList = document.getElementById("frag-list");
  if (fragList && typeof FRAGMENTS !== "undefined") {
    var fragEmpty = document.getElementById("frag-empty");
    if (FRAGMENTS.length && fragEmpty) fragEmpty.hidden = true;

    var scenarios = [];
    FRAGMENTS.forEach(function (f) {
      if (f.scenario && scenarios.indexOf(f.scenario) < 0) scenarios.push(f.scenario);
    });

    var filterBox = document.getElementById("frag-filter");
    var active = null;

    function flagMark(ok) { return ok ? "⭕" : "❌"; }

    function renderFrags() {
      fragList.innerHTML = "";
      FRAGMENTS.forEach(function (f) {
        if (active && f.scenario !== active) return;
        var card = el("article", "frag-card");
        var head = el("div", "frag-head");
        head.appendChild(el("span", "frag-scenario", f.scenario || ""));
        if (f.kind) head.appendChild(el("span", "frag-kind", f.kind));
        card.appendChild(head);
        if (f.title) card.appendChild(el("h3", "frag-title", f.title));
        var fl = f.flags || {};
        card.appendChild(el("p", "frag-flags",
          "現行" + flagMark(fl.current) + " / 未通過" + flagMark(fl.unplayed) + " / 自陣・相方" + flagMark(fl.party)));
        if (f.body) {
          var body = el("p", "frag-body");
          body.textContent = f.body;
          card.appendChild(body);
        }
        if (f.url) {
          var linkP = el("p", "frag-link");
          var a = document.createElement("a");
          a.href = f.url;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = "全文は伏せったーで →";
          linkP.appendChild(a);
          card.appendChild(linkP);
        }
        if (f.date) card.appendChild(el("p", "frag-date", f.date));
        fragList.appendChild(card);
      });
    }

    if (filterBox && scenarios.length > 1) {
      var allChip = el("button", "frag-chip is-active", "全部");
      allChip.addEventListener("click", function () {
        active = null;
        filterBox.querySelectorAll(".frag-chip").forEach(function (c) { c.classList.remove("is-active"); });
        allChip.classList.add("is-active");
        renderFrags();
      });
      filterBox.appendChild(allChip);
      scenarios.forEach(function (name) {
        var chip = el("button", "frag-chip", name);
        chip.addEventListener("click", function () {
          active = name;
          filterBox.querySelectorAll(".frag-chip").forEach(function (c) { c.classList.remove("is-active"); });
          chip.classList.add("is-active");
          renderFrags();
        });
        filterBox.appendChild(chip);
      });
    }
    renderFrags();
  }

  /* ---- スクロールで左に降りてくるメニュー（Pukuri参考） ---- */
  (function () {
    var prefix = location.pathname.indexOf("/characters/") >= 0 ? "../" : "";
    var hero = document.querySelector(".hero");
    var pill = el("nav", "menu-pill");
    var logo = document.createElement("a");
    logo.className = "menu-pill-logo";
    logo.href = prefix + "index.html";
    logo.textContent = "tmk.y";
    pill.appendChild(logo);
    var menu = el("div", "hero-menu");
    [
      ["キャラクター", prefix + "index.html#characters"],
      ["イラスト", prefix + "gallery.html"],
      ["ピース", prefix + "pieces.html"],
      ["通過シナリオ", prefix + "index.html#scenarios"],
      ["プロフィール", prefix + "index.html#status"],
      ["リンク集", prefix + "index.html#links"]
    ].forEach(function (pair) {
      var a = document.createElement("a");
      a.href = pair[1];
      a.textContent = pair[0];
      menu.appendChild(a);
    });
    pill.appendChild(menu);
    document.body.appendChild(pill);

    var toggler = el("button", "menu-toggler");
    toggler.setAttribute("aria-label", "メニュー");
    document.body.appendChild(toggler);
    toggler.addEventListener("click", function () {
      pill.classList.toggle("open");
    });

    function onScroll() {
      var threshold = hero ? window.innerHeight * 0.45 : 320;
      var scrolled = window.scrollY >= threshold;
      pill.classList.toggle("scroll", scrolled);
      toggler.classList.toggle("scroll", scrolled);
      if (!scrolled) pill.classList.remove("open");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  })();

  /* ---- 権利表記 ---- */
  (function () {
    var foot = document.querySelector(".site-foot");
    if (!foot) return;
    var note = el("p", "rights-note");
    note.innerHTML = "■Do not reupload my art.<br>■Do not use my art for AI training.";
    foot.insertBefore(note, foot.firstChild);
  })();

})();

// 最近の更新
(function () {
  var ul = document.getElementById("update-log");
  if (!ul || typeof UPDATES === "undefined") return;
  UPDATES.slice(0, 5).forEach(function (u) {
    var li = document.createElement("li");
    li.innerHTML = '<span class="update-date"></span> ';
    li.querySelector(".update-date").textContent = u.date;
    li.appendChild(document.createTextNode(u.text));
    ul.appendChild(li);
  });
})();
