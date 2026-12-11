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
      var tile = el(pc.page ? "a" : "div", "icon-tile" + (pc.page ? "" : " is-soon"));
      if (pc.page) tile.href = pc.page;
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
      if (!pc.page) tile.appendChild(el("span", "soon", "file 準備中"));
      wall.appendChild(tile);
    });
  }

  /* ---- 通過シナリオ一覧 ---- */
  var list = document.getElementById("scenario-list");
  if (list && typeof SCENARIOS !== "undefined") {
    SCENARIOS.forEach(function (sc) {
      var row = el("a", "scenario-row");
      row.href = TAKUHOKO_URL;
      row.target = "_blank";
      row.rel = "noopener";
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

})();
