(function () {
  var groups = window.GROUPS;
  var all = [];
  var tabs = document.getElementById("tabs");
  var main = document.getElementById("sections");

  groups.forEach(function (g) {
    var t = document.createElement("a");
    t.href = "#" + g.id;
    t.dataset.id = g.id;
    t.innerHTML = g.name + ' <span class="n">' + g.screens.length + "</span>";
    tabs.appendChild(t);

    var sec = document.createElement("section");
    sec.className = "group";
    sec.id = g.id;
    sec.innerHTML =
      '<div class="ghead"><h2><i style="background:' + g.color + '"></i>' + g.name + "</h2><span>" + g.screens.length + " ekran</span></div>" +
      '<p class="who">' + g.who + "</p>";
    var phones = g.screens.filter(function (s) { return s.w < 600; });
    var wides = g.screens.filter(function (s) { return s.w >= 600; });
    [wides, phones].forEach(function (list) {
      if (!list.length) return;
      var grid = document.createElement("div");
      grid.className = "grid " + (list[0].w < 600 ? "phone" : "wide");
      if (list === phones && wides.length) grid.style.marginTop = "22px";
      list.forEach(function (s) {
        var idx = all.length;
        var num = g.screens.indexOf(s) + 1;
        all.push({ s: s, g: g, num: num });
        var c = document.createElement("button");
        c.className = "card";
        c.setAttribute("aria-label", g.name + ", " + num + ": " + s.name);
        var ratio = s.w < 600 ? s.h / s.w : Math.min(s.h, 900) / s.w;
        c.innerHTML =
          '<div class="thumb" style="aspect-ratio:1/' + ratio.toFixed(4) + '">' +
          '<iframe loading="lazy" tabindex="-1" aria-hidden="true" src="screens/' + s.file + '.html" width="' + s.w + '" height="' + s.h + '"></iframe></div>' +
          '<div class="meta"><b><em>' + num + "</em>" + s.name + "</b><p>" + s.desc + "</p></div>";
        c.addEventListener("click", function () { open(idx); });
        grid.appendChild(c);
      });
      sec.appendChild(grid);
    });
    main.appendChild(sec);
  });

  function fitThumbs() {
    document.querySelectorAll(".thumb").forEach(function (t) {
      var f = t.firstChild;
      f.style.transform = "scale(" + t.clientWidth / f.width + ")";
    });
  }
  window.addEventListener("resize", fitThumbs);
  fitThumbs();

  // Hansı hissədəyik: üst menyuda işarələ
  var links = tabs.querySelectorAll("a");
  function markTab() {
    var cur = groups[0].id;
    groups.forEach(function (g) {
      if (document.getElementById(g.id).getBoundingClientRect().top < 140) cur = g.id;
    });
    links.forEach(function (a) { a.classList.toggle("on", a.dataset.id === cur); });
  }
  window.addEventListener("scroll", markTab, { passive: true });
  markTab();

  // Böyük baxış
  var viewer = document.getElementById("viewer");
  var body = document.getElementById("vbody");
  var frame = document.getElementById("vframe");
  var ifr = document.getElementById("viframe");
  var cur = 0;
  var lastFocus = null;

  function layout() {
    var s = all[cur].s;
    var availW = body.clientWidth - 40;
    var availH = body.clientHeight - 40;
    var scale = s.w < 600 ? Math.min(1, availH / s.h, availW / s.w) : Math.min(1, availW / s.w);
    ifr.width = s.w; ifr.height = s.h;
    ifr.style.transform = "scale(" + scale + ")";
    frame.style.width = s.w * scale + "px";
    frame.style.height = s.h * scale + "px";
  }
  function show(i) {
    cur = (i + all.length) % all.length;
    var it = all[cur];
    document.getElementById("vgroup").textContent = it.g.name + " · " + it.num;
    document.getElementById("vname").textContent = it.s.name;
    document.getElementById("vdesc").textContent = it.s.desc;
    document.getElementById("vcount").textContent = (cur + 1) + " / " + all.length;
    document.getElementById("vopen").href = "screens/" + it.s.file + ".html";
    ifr.title = it.s.name;
    ifr.src = "screens/" + it.s.file + ".html";
    body.scrollTop = 0;
    layout();
    history.replaceState(null, "", "#ekran-" + it.s.file.replace("/", "-"));
  }
  function open(i) {
    lastFocus = document.activeElement;
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    show(i);
    document.getElementById("vclose").focus();
  }
  function close() {
    viewer.hidden = true;
    document.body.style.overflow = "";
    ifr.src = "about:blank";
    history.replaceState(null, "", "#" + all[cur].g.id);
    if (lastFocus) lastFocus.focus();
  }
  document.getElementById("vprev").onclick = function () { show(cur - 1); };
  document.getElementById("vnext").onclick = function () { show(cur + 1); };
  document.getElementById("vclose").onclick = close;
  document.addEventListener("keydown", function (e) {
    if (viewer.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") show(cur + 1);
    else if (e.key === "ArrowLeft") show(cur - 1);
  });
  window.addEventListener("resize", function () { if (!viewer.hidden) layout(); });

  // Birbaşa ekrana keçid: #ekran-customer-Slot
  var m = location.hash.match(/^#ekran-(.+)$/);
  if (m) {
    var i = all.findIndex(function (x) { return x.s.file.replace("/", "-") === m[1]; });
    if (i >= 0) open(i);
  }
})();
