(function () {
  "use strict";

  var cfg = window.PAWN_CONFIG || {};

  /* 1. Wire central config values across all pages */
  function applyConfig() {
    var map = {
      pawnai_apk: cfg.pawnai && cfg.pawnai.apkUrl,
      pawn3d_apk: cfg.pawn3d && cfg.pawn3d.apkUrl,
      github_url: cfg.github && cfg.github.url,
      releases_url: cfg.github && cfg.github.releasesUrl,
      pawnai_version: cfg.pawnai && "v" + cfg.pawnai.version,
      pawn3d_version: cfg.pawn3d && "v" + cfg.pawn3d.version,
      pawnai_size: cfg.pawnai && cfg.pawnai.size,
      pawn3d_size: cfg.pawn3d && cfg.pawn3d.size,
      mcp_endpoint: cfg.mcpEndpoint
    };

    document.querySelectorAll("[data-cfg]").forEach(function (el) {
      var val = map[el.getAttribute("data-cfg")];
      if (!val) return;
      if (el.tagName === "A") {
        el.setAttribute("href", val);
      } else {
        el.textContent = val;
      }
    });
  }

  /* 2. Mobile navigation toggle */
  function initNav() {
    var btn = document.getElementById("nav-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* 3. Copy-to-clipboard buttons for code blocks */
  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-copy");
        var el = document.getElementById(targetId);
        var text = el ? el.textContent : btn.getAttribute("data-copy-text") || "";
        if (!text) return;
        var done = function () {
          var prev = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(function () {
            btn.textContent = prev;
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
        function fallbackCopy() {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
      });
    });
  }

  /* 4. Tabbed panels (PawnAI interactive phone preview) */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var btns = group.querySelectorAll("[data-tab]");
      var panels = group.querySelectorAll("[data-panel]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-tab");
          btns.forEach(function (b) {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-selected", b === btn ? "true" : "false");
          });
          panels.forEach(function (p) {
            p.classList.toggle("active", p.getAttribute("data-panel") === key);
          });
        });
      });
    });
  }

  /* 5. Screenshot lightbox (Pawn 3D real captures) */
  function initLightbox() {
    var lb = document.getElementById("lightbox");
    var img = document.getElementById("lightbox-img");
    var cap = document.getElementById("lightbox-cap");
    var closeBtn = document.getElementById("lightbox-close");
    if (!lb || !img) return;

    function open(src, caption) {
      img.src = src;
      img.alt = caption || "";
      if (cap) cap.textContent = caption || "";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-lightbox]").forEach(function (el) {
      el.addEventListener("click", function () {
        var src = el.getAttribute("data-lightbox");
        var caption = el.getAttribute("data-caption") || "";
        open(src, caption);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    lb.addEventListener("click", function (e) {
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lb.classList.contains("open")) close();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyConfig();
    initNav();
    initCopyButtons();
    initTabs();
    initLightbox();
  });
})();
